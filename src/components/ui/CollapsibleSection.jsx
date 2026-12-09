import { useId, useState } from 'react';

/**
 * Khối đóng/mở có khả năng truy cập cao (accessible accordion/disclosure).
 * Hỗ trợ cả controlled (`open` + `onToggle`) và uncontrolled (`defaultOpen`).
 *
 * @param {object} props
 * @param {string} props.title
 * @param {string} [props.subtitle]
 * @param {string} [props.indexLabel]       VD: "01", "Câu 3"
 * @param {import('react').ReactNode} [props.badge]  VD: <ScorePill ... />
 * @param {boolean} [props.defaultOpen=false]
 * @param {boolean} [props.open]
 * @param {(nextOpen: boolean) => void} [props.onToggle]
 * @param {import('react').ReactNode} props.children
 * @param {string} [props.className]
 */
export default function CollapsibleSection({
  title,
  subtitle,
  indexLabel,
  badge,
  defaultOpen = false,
  open,
  onToggle,
  children,
  className = '',
}) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const panelId = useId();
  const isControlled = typeof open === 'boolean';
  const isOpen = isControlled ? open : internalOpen;

  const handleToggle = () => {
    const next = !isOpen;
    if (!isControlled) {
      setInternalOpen(next);
    }
    onToggle?.(next);
  };

  return (
    <div
      className={['collapsible', className].filter(Boolean).join(' ')}
      data-open={isOpen ? 'true' : 'false'}
    >
      <button
        type="button"
        className="collapsible-trigger"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={handleToggle}
      >
        <span className="collapsible-head-left">
          {indexLabel && <span className="collapsible-index">{indexLabel}</span>}
          <span className="collapsible-titles">
            <span className="collapsible-title">{title}</span>
            {subtitle && <span className="collapsible-subtitle">{subtitle}</span>}
          </span>
        </span>
        <span className="collapsible-head-right">
          {badge}
          <svg
            className="collapsible-chevron"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M5.5 7.75L10 12.25L14.5 7.75" />
          </svg>
        </span>
      </button>

      {isOpen && (
        <div id={panelId} className="collapsible-panel">
          {children}
        </div>
      )}
    </div>
  );
}
