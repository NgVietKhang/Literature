import { useEffect, useId, useRef } from 'react';
import { createPortal } from 'react-dom';

/**
 * Ngăn kéo trượt đa dụng (Warm Editorial 2.0):
 * - Desktop (> 768px): Side Drawer trượt từ cạnh phải hoặc trái.
 * - Mobile (<= 768px): Tự động chuyển thành Bottom Sheet bo tròn phía trên.
 * Hỗ trợ phím Esc, bấm backdrop để đóng, khóa cuộn nền và khôi phục tiêu điểm.
 *
 * @param {object} props
 * @param {boolean} props.open
 * @param {() => void} props.onClose
 * @param {string} props.title
 * @param {string} [props.subtitle]
 * @param {'right'|'left'} [props.side='right']
 * @param {'sm'|'md'|'lg'} [props.size='md']
 * @param {import('react').ReactNode} [props.headerExtra]
 * @param {import('react').ReactNode} [props.footer]
 * @param {string} [props.id]
 * @param {string} [props.className]
 * @param {import('react').ReactNode} props.children
 */
export default function SlideOverDrawer({
  open,
  onClose,
  title,
  subtitle,
  side = 'right',
  size = 'md',
  headerExtra,
  footer,
  id,
  className = '',
  children,
}) {
  const titleId = useId();
  const closeBtnRef = useRef(null);
  const previousFocusRef = useRef(null);

  // Khóa cuộn nền & khôi phục focus khi mở/đóng
  useEffect(() => {
    if (!open || typeof document === 'undefined') return undefined;

    previousFocusRef.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 10);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      const prevEl = previousFocusRef.current;
      if (prevEl && typeof prevEl.focus === 'function') {
        prevEl.focus();
      }
    };
  }, [open]);

  // Đóng bằng phím Escape
  useEffect(() => {
    if (!open || typeof window === 'undefined') return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        onClose?.();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open || typeof document === 'undefined') {
    return null;
  }

  return createPortal(
    <div
      className="drawer-backdrop"
      data-side={side}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose?.();
        }
      }}
    >
      <div
        id={id}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        data-size={size}
        className={['drawer-panel', className].filter(Boolean).join(' ')}
      >
        <div className="drawer-grab-bar" aria-hidden="true" />

        <header className="drawer-header">
          <div className="drawer-header-copy">
            <h2 id={titleId} className="drawer-title">
              {title}
            </h2>
            {subtitle && <p className="drawer-subtitle">{subtitle}</p>}
          </div>

          <div className="drawer-header-actions">
            {headerExtra}
            <button
              ref={closeBtnRef}
              type="button"
              className="btn-icon"
              onClick={onClose}
              aria-label={`Đóng ${title}`}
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
        </header>

        <div className="drawer-body">{children}</div>

        {footer && <footer className="drawer-footer">{footer}</footer>}
      </div>
    </div>,
    document.body,
  );
}
