import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  exams,
  flashcards,
  lessons,
  vietnameseTopics,
} from '../../data/index.js';
import ScorePill from '../ui/ScorePill.jsx';

function normalizeVietnamese(str = '') {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .trim();
}

function buildSearchIndex() {
  const items = [];

  for (const lesson of lessons) {
    items.push({
      id: `lesson-${lesson.id}`,
      group: 'Dạng câu hỏi Đọc hiểu',
      title: `Dạng ${lesson.number}: ${lesson.title}`,
      snippet: lesson.recognitionCues?.[0] ?? '',
      badge: lesson.targetScore,
      tone: lesson.level,
      to: `/dang-bai/${lesson.id}`,
      searchText: normalizeVietnamese(
        `dang ${lesson.number} ${lesson.title} ${lesson.genre} ${(lesson.recognitionCues ?? []).join(' ')}`,
      ),
    });
  }

  for (const topic of vietnameseTopics) {
    items.push({
      id: `topic-${topic.id}`,
      group: 'Chuyên đề Tiếng Việt',
      title: topic.title,
      snippet: topic.subtitle,
      badge: 'Phụ lục 6',
      tone: 'jade',
      to: '/tieng-viet',
      searchText: normalizeVietnamese(
        `${topic.title} ${topic.shortTitle} ${topic.subtitle} ${topic.definition}`,
      ),
    });
  }

  for (const exam of exams) {
    items.push({
      id: `exam-${exam.id}`,
      group: 'Đề Đọc hiểu mẫu',
      title: exam.title,
      snippet: `${exam.subGenre} • ${exam.wordCount} chữ • ${exam.questions.length} câu (5,0đ)`,
      badge: '5,0đ',
      tone: 'vermilion',
      to: `/de-mau/${exam.id}`,
      searchText: normalizeVietnamese(
        `${exam.title} ${exam.subGenre} ${exam.group} ${exam.questions.map((q) => q.prompt).join(' ')}`,
      ),
    });
  }

  for (const card of flashcards) {
    items.push({
      id: `card-${card.id}`,
      group: 'Thẻ ôn cấp tốc',
      title: card.front,
      snippet: card.tag,
      badge: 'Flashcard',
      tone: 'neutral',
      to: '/on-cap-toc',
      searchText: normalizeVietnamese(`${card.tag} ${card.front} ${card.back}`),
    });
  }

  return items;
}

export default function SearchModal({ open, onClose }) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  const allItems = useMemo(() => buildSearchIndex(), []);

  const filtered = useMemo(() => {
    const q = normalizeVietnamese(query);
    if (!q) return allItems;
    const terms = q.split(/\s+/).filter(Boolean);
    return allItems.filter((item) =>
      terms.every((term) => item.searchText.includes(term)),
    );
  }, [allItems, query]);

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
    setActiveIndex(0);
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 20);
    return () => window.clearTimeout(timer);
  }, [open]);

  const safeActiveIndex =
    filtered.length === 0 ? 0 : Math.min(activeIndex, filtered.length - 1);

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
        aria-label="Tìm kiếm nhanh kiến thức và đề mẫu"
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
            placeholder="Tìm không dấu hoặc có dấu: noi mia, dang 11, ngoi ke, ngon den..."
            autoComplete="off"
          />
          <button
            type="button"
            className="kbd"
            onClick={onClose}
            aria-label="Đóng hộp tìm kiếm"
          >
            Esc
          </button>
        </div>

        <div className="search-results" role="listbox" aria-label="Kết quả tìm kiếm">
          {filtered.length === 0 ? (
            <div className="search-empty">
              Không tìm thấy mục nào khớp với “<strong>{query}</strong>”. Hãy thử từ
              khóa ngắn hơn như <em>ngoi ke</em>, <em>bptt</em> hoặc <em>noi mia</em>.
            </div>
          ) : (
            grouped.map(([groupName, entries]) => (
              <div key={groupName} className="search-group">
                <div className="search-group-title">{groupName}</div>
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
          </div>
          <span className="font-mono">{filtered.length} kết quả</span>
        </div>
      </div>
    </div>
  );
}
