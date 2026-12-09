import { NavLink, useLocation } from 'react-router-dom';

const PRIMARY_MOBILE_TABS = [
  { path: '/', label: 'Tổng quan', icon: 'compass', end: true },
  { path: '/dang-bai', label: '20 Dạng', icon: 'book', end: false },
  { path: '/de-mau', label: '9 Đề mẫu', icon: 'columns', end: false },
  { path: '/luyen-tap', label: 'Luyện tập', icon: 'pen', end: false },
];

function BottomNavIcon({ name }) {
  const common = {
    className: 'mobile-bottom-icon',
    viewBox: '0 0 20 20',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.7,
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
    case 'more':
    default:
      return (
        <svg {...common}>
          <path d="M4 6h12M4 10h12M4 14h8" />
        </svg>
      );
  }
}

/**
 * Thanh điều hướng đáy cố định cho màn hình Mobile & Tablet (<= 1023px):
 * Tổng quan • 20 Dạng • 9 Đề mẫu • Luyện tập • Thêm (mở ngăn kéo Sidebar).
 */
export default function MobileBottomNav({ mobileMenuOpen, onOpenMore }) {
  const { pathname } = useLocation();
  const isMoreRouteActive =
    pathname.startsWith('/tieng-viet') || pathname.startsWith('/on-cap-toc');

  return (
    <nav
      id="mobile-bottom-nav"
      className="mobile-bottom-nav"
      aria-label="Điều hướng nhanh"
    >
      {PRIMARY_MOBILE_TABS.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          end={item.end}
          className={({ isActive }) =>
            ['mobile-bottom-item', isActive ? 'is-active' : '']
              .filter(Boolean)
              .join(' ')
          }
        >
          <BottomNavIcon name={item.icon} />
          <span>{item.label}</span>
        </NavLink>
      ))}

      <button
        id="mobile-bottom-more-btn"
        type="button"
        className={[
          'mobile-bottom-item',
          mobileMenuOpen || isMoreRouteActive ? 'is-active' : '',
        ]
          .filter(Boolean)
          .join(' ')}
        onClick={onOpenMore}
        aria-expanded={mobileMenuOpen}
        aria-controls="primary-sidebar"
        aria-label="Mở thêm chuyên đề Tiếng Việt, Ôn cấp tốc và tiến độ"
      >
        <BottomNavIcon name="more" />
        <span>Thêm</span>
      </button>
    </nav>
  );
}
