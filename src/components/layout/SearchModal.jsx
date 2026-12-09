import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  checklist,
  exams,
  flashcards,
  lessons,
  practiceBank,
  vietnameseTopics,
} from '../../data/index.js';
import {
  GENRE_META,
  LEVEL_META,
  normalizeVietnamese,
  VIETNAMESE_TOPIC_LABELS,
} from '../../utils/vietnameseText.js';
import ScorePill from '../ui/ScorePill.jsx';

const RECENT_SEARCHES_KEY = 'literature12_tphcm_recent_searches_v1';
const MAX_RECENT_SEARCHES = 4;

const SCOPE_TABS = [
  { id: 'all', label: 'Tất cả' },
  { id: 'lesson', label: '20 Dạng' },
  { id: 'topic', label: 'Tiếng Việt' },
  { id: 'exam', label: '9 Đề mẫu' },
  { id: 'flashcard', label: 'Flashcard' },
  { id: 'quiz', label: 'Trắc nghiệm' },
  { id: 'checklist', label: 'Checklist' },
];

const QUICK_SUGGESTIONS = [
  'noi mia',
  '8-12 dong',
  'ngoac kep',
  'loi logic',
  'ngoi ke',
  'cau 5',
];

const FLASHCARD_CATEGORY_META = {
  'nhan-biet': { label: 'Thẻ NB', tone: 'jade' },
  'thong-hieu': { label: 'Thẻ TH', tone: 'ochre' },
  'van-dung': { label: 'Thẻ Câu 5', tone: 'vermilion' },
  'tieng-viet': { label: 'Thẻ TV', tone: 'vermilion' },
};

/**
 * Chuẩn hóa chuỗi tìm kiếm: bỏ dấu tiếng Việt, đồng nhất gạch nối (– — − -> -)
 * để người học gõ `8-12 dong` khớp chính xác với `8–12 dòng`.
 */
function normalizeSearchText(str = '') {
  return normalizeVietnamese(
    String(str).replace(/[\u2010-\u2015\u2212]/g, '-'),
  );
}

function readRecentSearches() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(RECENT_SEARCHES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item) => typeof item === 'string' && item.trim().length > 0)
      .slice(0, MAX_RECENT_SEARCHES);
  } catch {
    return [];
  }
}

function writeRecentSearches(list) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      RECENT_SEARCHES_KEY,
      JSON.stringify(list.slice(0, MAX_RECENT_SEARCHES)),
    );
  } catch {
    // Bỏ qua nếu trình duyệt hạn chế lưu trữ
  }
}

/**
 * Tô sáng các đoạn khớp từ khóa trên tiêu đề (hỗ trợ cả có dấu & không dấu,
 * giữ nguyên hoàn toàn thanh dấu gốc của chuỗi tiếng Việt).
 */
function renderHighlightedText(text, rawQuery) {
  const normalizedQuery = normalizeSearchText(rawQuery);
  if (!normalizedQuery || !text) return text;

  const terms = Array.from(
    new Set(normalizedQuery.split(' ').filter((term) => term.length > 0)),
  );
  if (terms.length === 0) return text;

  // Ánh xạ từng ký tự đã chuẩn hóa về khoảng chỉ số [start, end) trên chuỗi gốc
  let normStr = '';
  const charMap = [];
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    const normCh = ch
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/[\u2010-\u2015\u2212]/g, '-');

    if (normCh.length === 0) {
      if (charMap.length > 0) {
        charMap[charMap.length - 1].end = i + 1;
      }
      continue;
    }

    for (let k = 0; k < normCh.length; k += 1) {
      normStr += normCh[k];
      charMap.push({ start: i, end: i + 1 });
    }
  }

  const ranges = [];
  for (const term of terms) {
    let fromIndex = 0;
    while (fromIndex < normStr.length) {
      const idx = normStr.indexOf(term, fromIndex);
      if (idx === -1) break;
      const startOrig = charMap[idx]?.start;
      const endOrig = charMap[idx + term.length - 1]?.end;
      if (startOrig !== undefined && endOrig !== undefined) {
        ranges.push([startOrig, endOrig]);
      }
      fromIndex = idx + Math.max(1, term.length);
    }
  }

  if (ranges.length === 0) return text;

  // Gộp các đoạn chồng lấp hoặc liền kề
  ranges.sort((a, b) => a[0] - b[0]);
  const merged = [ranges[0]];
  for (let i = 1; i < ranges.length; i += 1) {
    const [start, end] = ranges[i];
    const last = merged[merged.length - 1];
    if (start <= last[1]) {
      last[1] = Math.max(last[1], end);
    } else {
      merged.push([start, end]);
    }
  }

  const nodes = [];
  let cursor = 0;
  merged.forEach(([start, end], idx) => {
    if (cursor < start) {
      nodes.push(text.slice(cursor, start));
    }
    nodes.push(
      <mark key={`${start}-${end}-${idx}`} className="search-match-mark">
        {text.slice(start, end)}
      </mark>,
    );
    cursor = end;
  });
  if (cursor < text.length) {
    nodes.push(text.slice(cursor));
  }

  return nodes;
}

function buildSearchIndex() {
  const items = [];

  for (const topic of vietnameseTopics) {
    const subTypesText = (topic.subTypes ?? [])
      .map((st) => `${st.name} ${st.wrongSentence} ${st.diagnosis}`)
      .join(' ');
    const examplesText = (topic.examples ?? [])
      .map((ex) => `${ex.original} ${ex.source ?? ''}`)
      .join(' ');

    items.push({
      id: `topic-${topic.id}`,
      kind: 'topic',
      group: 'Chuyên đề Tiếng Việt (Phụ lục 6)',
      title: topic.title,
      snippet: topic.subtitle,
      badge: 'Phụ lục 6',
      tone: topic.id === 'loi-logic' || topic.id === 'cau-mo-ho' ? 'vermilion' : 'jade',
      to: `/tieng-viet/${topic.id}`,
      titleNorm: normalizeSearchText(`${topic.title} ${topic.shortTitle} ${topic.id}`),
      searchText: normalizeSearchText(
        `${topic.title} ${topic.shortTitle} ${topic.id} ${topic.subtitle} ${topic.definition} ${(topic.recognitionCues ?? []).join(' ')} ${subTypesText} ${examplesText}`,
      ),
    });
  }

  for (const lesson of lessons) {
    const levelTerms = LEVEL_META[lesson.level]?.searchTerms ?? '';
    const genreTerms = GENRE_META[lesson.genre]?.searchTerms ?? '';
    const subCasesText = (lesson.subCases ?? [])
      .map((sc) => `${sc.name} ${sc.effect}`)
      .join(' ');

    items.push({
      id: `lesson-${lesson.id}`,
      kind: 'lesson',
      group: 'Thư viện 20 Dạng câu hỏi',
      title: `Dạng ${lesson.number}: ${lesson.title}`,
      snippet: lesson.recognitionCues?.[0] ?? '',
      badge: lesson.targetScore,
      tone: lesson.level,
      to: `/dang-bai/${lesson.id}`,
      titleNorm: normalizeSearchText(
        `dang ${lesson.number} dang ${String(lesson.number).padStart(2, '0')} ${lesson.title}`,
      ),
      searchText: normalizeSearchText(
        `dang ${lesson.number} ${lesson.id} ${lesson.title} ${levelTerms} ${genreTerms} ${(lesson.recognitionCues ?? []).join(' ')} ${subCasesText} ${(lesson.pitfalls ?? []).join(' ')}`,
      ),
    });
  }

  for (const exam of exams) {
    const embeddedTopics = exam.questions
      .map((q) => VIETNAMESE_TOPIC_LABELS[q.hasVietnameseTopic] ?? '')
      .filter(Boolean)
      .join(' ');
    const promptsText = exam.questions.map((q) => q.prompt).join(' ');

    items.push({
      id: `exam-${exam.id}`,
      kind: 'exam',
      group: '9 Đề Đọc hiểu mẫu',
      title: exam.title,
      snippet: `${exam.subGenre} · ${exam.wordCount} chữ · ${exam.questions.length} câu (5,0đ)`,
      badge: '5,0đ',
      tone: 'vermilion',
      to: `/de-mau/${exam.id}`,
      titleNorm: normalizeSearchText(`${exam.id} ${exam.title} ${exam.subGenre}`),
      searchText: normalizeSearchText(
        `${exam.id} ${exam.title} ${exam.subGenre} ${exam.group} ${exam.sourceNote} ${embeddedTopics} ${promptsText}`,
      ),
    });
  }

  for (const card of flashcards) {
    const catMeta = FLASHCARD_CATEGORY_META[card.category] ?? {
      label: 'Flashcard',
      tone: 'neutral',
    };
    const compactBack = card.back.replace(/\s*\n+\s*/g, ' ');

    items.push({
      id: `flashcard-${card.id}`,
      kind: 'flashcard',
      group: '37 Thẻ Flashcard 3D',
      title: `${card.tag} — ${card.front}`,
      snippet: compactBack,
      badge: catMeta.label,
      tone: catMeta.tone,
      to: `/on-cap-toc?tool=flashcards&card=${card.id}`,
      titleNorm: normalizeSearchText(`${card.tag} ${card.front} flashcard the lat`),
      searchText: normalizeSearchText(
        `flashcard the lat ${card.id} ${card.category} ${card.tag} ${card.front} ${card.back} ${card.tip ?? ''} ${card.linkedId ?? ''}`,
      ),
    });
  }

  for (const quiz of practiceBank.quickQuizzes) {
    const topicLabel = quiz.vietnameseTopicId
      ? VIETNAMESE_TOPIC_LABELS[quiz.vietnameseTopicId] ?? quiz.vietnameseTopicId
      : '';

    items.push({
      id: `quiz-${quiz.id}`,
      kind: 'quiz',
      group: '20 Câu Trắc nghiệm phản xạ',
      title: `${quiz.subCategory}: ${quiz.question}`,
      snippet: quiz.explanation,
      badge: quiz.category === 'tieng-viet' ? 'Quiz TV' : 'Quiz NB',
      tone: quiz.category === 'tieng-viet' ? 'vermilion' : 'jade',
      to: '/luyen-tap?tab=quiz',
      titleNorm: normalizeSearchText(`${quiz.subCategory} ${quiz.question} trac nghiem quiz`),
      searchText: normalizeSearchText(
        `trac nghiem quiz ${quiz.id} ${quiz.category} ${quiz.subCategory} ${topicLabel} ${quiz.linkedLessonId ?? ''} ${quiz.context} ${quiz.question} ${quiz.options.join(' ')} ${quiz.explanation}`,
      ),
    });
  }

  for (const step of checklist) {
    items.push({
      id: `checklist-${step.id}`,
      kind: 'checklist',
      group: 'Checklist 3 phút soát bài',
      title: `Bước ${step.order}: ${step.title}`,
      snippet: step.quickCheck30s,
      badge: `Bước 0${step.order}`,
      tone: 'ochre',
      to: '/on-cap-toc?tool=checklist',
      titleNorm: normalizeSearchText(
        `checklist soat bai 3 phut buoc ${step.order} ${step.title}`,
      ),
      searchText: normalizeSearchText(
        `checklist soat bai 3 phut buoc ${step.order} ${step.id} ${step.title} ${step.riskIfSkipped} ${step.quickCheck30s} ${(step.relatedLessonIds ?? []).join(' ')}`,
      ),
    });
  }

  return items;
}

function scoreMatch(item, normalizedQuery, terms) {
  if (!normalizedQuery) return 0;
  let score = 1;
  if (item.titleNorm.includes(normalizedQuery)) score += 24;
  if (terms.every((term) => item.titleNorm.includes(term))) score += 12;
  if (item.kind === 'topic' || item.kind === 'lesson') score += 3;
  if (item.kind === 'topic' && item.titleNorm.includes(normalizedQuery)) score += 6;
  return score;
}

export default function SearchModal({ open, onClose }) {
  const [query, setQuery] = useState('');
  const [scope, setScope] = useState('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const [recentSearches, setRecentSearches] = useState(() => readRecentSearches());
  const inputRef = useRef(null);
  const resultsRef = useRef(null);
  const navigate = useNavigate();

  const allItems = useMemo(() => buildSearchIndex(), []);

  const filtered = useMemo(() => {
    const scoped =
      scope === 'all' ? allItems : allItems.filter((item) => item.kind === scope);
    const q = normalizeSearchText(query);
    if (!q) return scoped;

    const terms = q.split(' ').filter(Boolean);
    return scoped
      .filter((item) => terms.every((term) => item.searchText.includes(term)))
      .map((item) => ({ item, score: scoreMatch(item, q, terms) }))
      .sort((a, b) => b.score - a.score)
      .map(({ item }) => item);
  }, [allItems, query, scope]);

  const grouped = useMemo(() => {
    const map = new Map();
    filtered.forEach((item, flatIndex) => {
      if (!map.has(item.group)) {
        map.set(item.group, []);
      }
      map.get(item.group).push({ ...item, flatIndex });
    });
    return Array.from(map.entries());
  }, [filtered]);

  useEffect(() => {
    if (!open) return undefined;
    setQuery('');
    setScope('all');
    setActiveIndex(0);
    setRecentSearches(readRecentSearches());

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 20);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  const safeActiveIndex =
    filtered.length === 0 ? 0 : Math.min(activeIndex, filtered.length - 1);

  useEffect(() => {
    if (!open || !resultsRef.current) return;
    const activeEl = resultsRef.current.querySelector('[data-active="true"]');
    if (activeEl && typeof activeEl.scrollIntoView === 'function') {
      activeEl.scrollIntoView({ block: 'nearest' });
    }
  }, [open, safeActiveIndex, query, scope]);

  if (!open) return null;

  const saveRecentQuery = (rawTerm) => {
    const trimmed = rawTerm.trim();
    if (!trimmed) return;
    const normNew = normalizeSearchText(trimmed);
    const next = [
      trimmed,
      ...recentSearches.filter((term) => normalizeSearchText(term) !== normNew),
    ].slice(0, MAX_RECENT_SEARCHES);
    setRecentSearches(next);
    writeRecentSearches(next);
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
    writeRecentSearches([]);
  };

  const applyQuickTerm = (term) => {
    setQuery(term);
    setActiveIndex(0);
    inputRef.current?.focus();
  };

  const handleSelect = (item) => {
    if (query.trim()) {
      saveRecentQuery(query);
    }
    onClose();
    navigate(item.to);
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      onClose();
      return;
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((prev) =>
        filtered.length ? (prev + 1) % filtered.length : 0,
      );
      return;
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0,
      );
      return;
    }
    if (event.key === 'Enter' && filtered[safeActiveIndex]) {
      event.preventDefault();
      handleSelect(filtered[safeActiveIndex]);
    }
  };

  return (
    <div
      className="search-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        id="quick-search-modal"
        className="search-dialog"
        role="dialog"
        aria-modal="true"
        aria-label="Tìm kiếm toàn năng 20 dạng, Tiếng Việt, 9 đề mẫu, Flashcard, Trắc nghiệm và Checklist"
        onKeyDown={handleKeyDown}
      >
        <div className="search-input-row">
          <svg
            className="search-input-icon"
            width="18"
            height="18"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="9" cy="9" r="5.75" />
            <path d="m13.5 13.5 3.25 3.25" />
          </svg>
          <input
            ref={inputRef}
            id="quick-search-input"
            type="search"
            className="search-input"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
            }}
            placeholder="Tìm dạng bài, đề mẫu, flashcard, trắc nghiệm, checklist: noi mia, 8-12 dong, ngoac kep..."
            autoComplete="off"
          />
          {query && (
            <button
              type="button"
              className="search-clear-btn"
              onClick={() => {
                setQuery('');
                setActiveIndex(0);
                inputRef.current?.focus();
              }}
              aria-label="Xóa từ khóa"
            >
              ×
            </button>
          )}
          <button
            type="button"
            className="kbd"
            onClick={onClose}
            aria-label="Đóng hộp tìm kiếm"
          >
            Esc
          </button>
        </div>

        <div className="search-scope-bar">
          <div className="search-scope-pills" role="group" aria-label="Phạm vi tìm kiếm">
            {SCOPE_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className="search-scope-btn"
                aria-pressed={scope === tab.id}
                onClick={() => {
                  setScope(tab.id);
                  setActiveIndex(0);
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {!query && recentSearches.length > 0 && (
            <div className="search-suggestions search-recent-row" aria-label="Từ khóa tìm gần đây">
              <span className="search-suggestions-label">Gần đây:</span>
              {recentSearches.map((term) => (
                <button
                  key={term}
                  type="button"
                  className="search-recent-chip"
                  onClick={() => applyQuickTerm(term)}
                >
                  {term}
                </button>
              ))}
              <button
                type="button"
                className="search-recent-clear"
                onClick={clearRecentSearches}
              >
                Xóa lịch sử
              </button>
            </div>
          )}

          {!query && (
            <div className="search-suggestions" aria-label="Gợi ý tìm nhanh">
              <span className="search-suggestions-label">Gợi ý:</span>
              {QUICK_SUGGESTIONS.map((term) => (
                <button
                  key={term}
                  type="button"
                  className="search-suggestion-chip"
                  onClick={() => applyQuickTerm(term)}
                >
                  {term}
                </button>
              ))}
            </div>
          )}
        </div>

        <div
          ref={resultsRef}
          className="search-results"
          role="listbox"
          aria-label="Kết quả tìm kiếm"
        >
          {filtered.length === 0 ? (
            <div className="search-empty">
              Không tìm thấy mục nào khớp với “<strong>{query}</strong>”. Thử từ khóa
              ngắn hơn như <em>noi mia</em>, <em>8-12 dong</em>, <em>ngoac kep</em> hoặc{' '}
              <em>loi logic</em>.
            </div>
          ) : (
            grouped.map(([groupName, entries]) => (
              <div key={groupName} className="search-group">
                <div className="search-group-title">
                  <span>{groupName}</span>
                  <span className="font-mono">{entries.length}</span>
                </div>
                {entries.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    role="option"
                    aria-selected={item.flatIndex === safeActiveIndex}
                    data-active={item.flatIndex === safeActiveIndex ? 'true' : 'false'}
                    className="search-item"
                    onMouseEnter={() => setActiveIndex(item.flatIndex)}
                    onClick={() => handleSelect(item)}
                  >
                    <span className="search-item-body">
                      <span className="search-item-title">
                        {renderHighlightedText(item.title, query)}
                      </span>
                      {item.snippet && (
                        <span className="search-item-snippet">{item.snippet}</span>
                      )}
                    </span>
                    <ScorePill label={item.badge} tone={item.tone} size="sm" />
                  </button>
                ))}
              </div>
            ))
          )}
        </div>

        <div className="search-footer">
          <div className="search-footer-hints">
            <span className="search-footer-hint">
              <span className="kbd">↑</span>
              <span className="kbd">↓</span> chọn
            </span>
            <span className="search-footer-hint">
              <span className="kbd">Enter</span> mở nhanh
            </span>
            <span className="search-footer-hint">Gõ có dấu hoặc không dấu</span>
          </div>
          <span className="font-mono">{filtered.length} kết quả</span>
        </div>
      </div>
    </div>
  );
}
