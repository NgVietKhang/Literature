import { Link, NavLink } from 'react-router-dom';
import { getDatasetStats } from '../../data/index.js';
import { useStudyProgress } from '../../hooks/useStudyProgress.js';
import { NAV_GROUPS } from './navItems.js';

function NavIcon({ name }) {
  const common = {
    className: 'sidebar-link-icon',
    viewBox: '0 0 20 20',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.65,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  };

  switch (name) {
    case 'compass':
      return (
        <svg {...common}>
          <circle cx="10" cy="10" r="7.25" />
          <polygon points="12.7 7.3 11.2 11.2 7.3 12.7 8.8 8.8 12.7 7.3" />
        </svg>
      );
    case 'book':
      return (
        <svg {...common}>
          <path d="M4 4.75A1.75 1.75 0 0 1 5.75 3H16v13.5H5.75A1.75 1.75 0 0 0 4 18V4.75Z" />
          <path d="M4 15.25A1.75 1.75 0 0 1 5.75 13.5H16" />
          <path d="M8 7h5" />
        </svg>
      );
    case 'feather':
      return (
        <svg {...common}>
          <path d="M15.8 4.2a4.3 4.3 0 0 0-6.1 0L4.5 9.4V15.5h6.1l5.2-5.2a4.3 4.3 0 0 0 0-6.1Z" />
          <path d="M4.5 15.5 12 8" />
          <path d="M8.5 11.5h3.5" />
        </svg>
      );
    case 'columns':
      return (
        <svg {...common}>
          <rect x="3" y="3.5" width="14" height="13" rx="1.75" />
          <path d="M10 3.5v13" />
          <path d="M5.5 7.5h2M5.5 10.5h2M12.5 7.5h2M12.5 10.5h2" />
        </svg>
      );
    case 'pen':
      return (
        <svg {...common}>
          <path d="M13.8 3.6 16.4 6.2 7.2 15.4 3.8 16.2 4.6 12.8 13.8 3.6Z" />
          <path d="M11.8 5.6 14.4 8.2" />
        </svg>
      );
    case 'clock':
    default:
      return (
        <svg {...common}>
          <circle cx="10" cy="10" r="7.25" />
          <path d="M10 6v4l2.75 1.75" />
        </svg>
      );
  }
}

export default function Sidebar({ mobileOpen, onCloseMobile }) {
  const stats = getDatasetStats();
  const { summary } = useStudyProgress();

  const countMap = {
    lessonsCount: stats.lessonsCount,
    vietnameseTopicsCount: stats.vietnameseTopicsCount,
    examsCount: stats.examsCount,
    practiceTotal:
      stats.quickQuizzesCount + stats.errorFixCount + stats.essayPromptsCount,
    flashcardsCount: stats.flashcardsCount,
  };

  const progressTone = summary.overallPercent >= 60 ? 'jade' : 'vermilion';

  return (
    <aside
      id="primary-sidebar"
      className="app-sidebar"
      data-mobile-open={mobileOpen ? 'true' : 'false'}
      aria-label="Điều hướng chính"
    >
      <div className="sidebar-header">
        <Link to="/" className="sidebar-brand" onClick={onCloseMobile}>
          <span className="sidebar-seal" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 64 64" fill="none">
              <circle cx="48" cy="16" r="6" fill="var(--accent-vermilion)" />
              <path
                d="M20 46L15 50L19 44L34 19L45 30L20 46Z"
                fill="var(--ink-primary)"
              />
              <path d="M34 19L40 13L51 24L45 30L34 19Z" fill="var(--accent-jade)" />
              <path
                d="M20 46L33.5 34.5"
                stroke="var(--bg-surface)"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span className="sidebar-brand-text">
            <span className="sidebar-brand-title">Đọc hiểu Văn 12</span>
            <span className="sidebar-brand-sub">Sở GD&amp;ĐT TP.HCM · 5,0đ</span>
          </span>
        </Link>

        <button
          type="button"
          className="btn-icon sidebar-close-mobile"
          onClick={onCloseMobile}
          aria-label="Đóng thanh điều hướng"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M5 5l10 10M15 5L5 15" />
          </svg>
        </button>
      </div>

      <nav className="sidebar-nav">
        {NAV_GROUPS.map((group) => (
          <div key={group.id}>
            <div className="sidebar-group-label">{group.label}</div>
            <ul className="sidebar-list">
              {group.items.map((item) => {
                const count = item.statKey ? countMap[item.statKey] : null;
                return (
                  <li key={item.path}>
                    <NavLink
                      to={item.path}
                      end={item.path === '/'}
                      onClick={onCloseMobile}
                      className={({ isActive }) =>
                        ['sidebar-link', isActive ? 'is-active' : '']
                          .filter(Boolean)
                          .join(' ')
                      }
                    >
                      <span className="sidebar-link-main">
                        <NavIcon name={item.icon} />
                        <span>{item.label}</span>
                      </span>
                      {count !== null && (
                        <span className="sidebar-link-count">{count}</span>
                      )}
                    </NavLink>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="sidebar-footer">
        <Link
          to="/on-cap-toc"
          className="sidebar-progress-card"
          onClick={onCloseMobile}
          title="Xem chi tiết tiến độ ôn tập & sao lưu"
        >
          <div className="sidebar-progress-head">
            <span className="sidebar-progress-title">Tiến độ ôn thi</span>
            <span className="sidebar-progress-percent">
              {summary.overallPercent}%
            </span>
          </div>

          <div
            className="sidebar-progress-track"
            role="progressbar"
            aria-valuenow={summary.overallPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`Tiến độ ôn tập tổng thể ${summary.overallPercent}%`}
          >
            <div
              className="sidebar-progress-fill"
              data-tone={progressTone}
              style={{ width: `${Math.min(100, Math.max(0, summary.overallPercent))}%` }}
            />
          </div>

          <span className="sidebar-progress-meta font-mono">
            {summary.masteredLessonsCount}/{summary.totalLessons} dạng ·{' '}
            {summary.viewedExamsCount}/{summary.totalExams} đề ·{' '}
            {summary.knownFlashcardsCount}/{summary.totalFlashcards} thẻ
          </span>
        </Link>
      </div>
    </aside>
  );
}
