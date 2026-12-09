import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  exams,
  lessons,
  vietnameseTopics,
} from '../../data/index.js';
import {
  GENRE_META,
  LEVEL_META,
  normalizeVietnamese,
  VIETNAMESE_TOPIC_LABELS,
} from '../../utils/vietnameseText.js';
import ScorePill from '../ui/ScorePill.jsx';

const SCOPE_TABS = [
  { id: 'all', label: 'Tất cả' },
  { id: 'lesson', label: '20 Dạng' },
  { id: 'topic', label: '4 Tiếng Việt' },
  { id: 'exam', label: '9 Đề mẫu' },
];

const QUICK_SUGGESTIONS = [
  'noi mia',
  'nghich ngu',
  'loi logic',
  'cau mo ho',
  'bptt',
  'ngoi ke',
  'cau 5',
];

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
      titleNorm: normalizeVietnamese(`${topic.title} ${topic.shortTitle} ${topic.id}`),
      searchText: normalizeVietnamese(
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
      titleNorm: normalizeVietnamese(
        `dang ${lesson.number} dang ${String(lesson.number).padStart(2, '0')} ${lesson.title}`,
      ),
      searchText: normalizeVietnamese(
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
      snippet: `${exam.subGenre} • ${exam.wordCount} chữ • ${exam.questions.length} câu (5,0đ)`,
      badge: '5,0đ',
      tone: 'vermilion',
      to: `/de-mau/${exam.id}`,
      titleNorm: normalizeVietnamese(`${exam.id} ${exam.title} ${exam.subGenre}`),
      searchText: normalizeVietnamese(
        `${exam.id} ${exam.title} ${exam.subGenre} ${exam.group} ${exam.sourceNote} ${embeddedTopics} ${promptsText}`,
      ),
    });
  }

  return items;
}

function scoreMatch(item, normalizedQuery, terms) {
  if (!normalizedQuery) return 0;
  let score = 1;
  if (item.titleNorm.includes(normalizedQuery)) score += 20;
  if (terms.every((term) => item.titleNorm.includes(term))) score += 10;
  if (item.kind === 'topic' && item.titleNorm.includes(normalizedQuery)) score += 6;
  return score;
}

export default function SearchModal({ open, onClose }) {
  const [query, setQuery] = useState('');
  const [scope, setScope] = useState('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);
  const resultsRef = useRef(null);
  const navigate = useNavigate();

  const allItems = useMemo(() => buildSearchIndex(), []);

  const filtered = useMemo(() => {
    const scoped =
      scope === 'all' ? allItems : allItems.filter((item) => item.kind === scope);
    const q = normalizeVietnamese(query);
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
    if (!open) return;
    setQuery('');
    setScope('all');
    setActiveIndex(0);
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 20);
    return () => window.clearTimeout(timer);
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

  const handleSelect = (item) => {
    navigate(item.to);
    onClose();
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
        aria-label="Tìm kiếm nhanh 20 dạng, 4 chuyên đề Tiếng Việt và 9 đề mẫu"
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
            placeholder="Tìm không dấu hoặc có dấu: noi mia, dang 11, loi logic, ngoi ke, truyen ki..."
            autoComplete="off"
          />
          {query && (
            <button
              type="button"
              className="lesson-search-clear"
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

          {!query && (
            <div className="search-suggestions" aria-label="Gợi ý tìm nhanh">
              <span className="search-suggestions-label">Gợi ý:</span>
              {QUICK_SUGGESTIONS.map((term) => (
                <button
                  key={term}
                  type="button"
                  className="search-suggestion-chip"
                  onClick={() => {
                    setQuery(term);
                    setActiveIndex(0);
                    inputRef.current?.focus();
                  }}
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
              Không tìm thấy mục nào khớp với “<strong>{query}</strong>”. Hãy thử từ
              khóa ngắn hơn như <em>noi mia</em>, <em>bptt</em>, <em>loi logic</em> hoặc{' '}
              <em>cau 5</em>.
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
                      <span className="search-item-title">{item.title}</span>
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
            <span className="search-footer-hint">Hỗ trợ tiếng Việt không dấu</span>
          </div>
          <span className="font-mono">{filtered.length} kết quả</span>
        </div>
      </div>
    </div>
  );
}
