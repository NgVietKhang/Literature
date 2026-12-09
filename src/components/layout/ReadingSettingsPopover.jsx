import { useEffect, useId, useRef, useState } from 'react';
import { useReadingPreferences } from '../../hooks/useReadingPreferences.js';

const PAPER_OPTIONS = [
  { id: 'cream', label: 'Giấy kem' },
  { id: 'white', label: 'Giấy trắng' },
  { id: 'dark', label: 'Đọc đêm' },
];

const FONT_SCALE_OPTIONS = [
  { id: 'sm', label: 'A− Nhỏ' },
  { id: 'md', label: 'Vừa' },
  { id: 'lg', label: 'A+ Lớn' },
];

const LINE_DENSITY_OPTIONS = [
  { id: 'compact', label: 'Gọn' },
  { id: 'airy', label: 'Thoáng' },
];

/**
 * Nút `Aa` trên TopBar mở popover cài đặt đọc toàn cục:
 * 3 màu giấy (Giấy kem / Giấy trắng / Đọc đêm), 3 cỡ chữ, 2 giãn dòng và Chế độ Tập trung.
 */
export default function ReadingSettingsPopover() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);
  const triggerRef = useRef(null);
  const popoverId = useId();

  const {
    theme,
    fontScale,
    lineDensity,
    focusMode,
    isDefault,
    setTheme,
    setFontScale,
    setLineDensity,
    toggleFocusMode,
    resetPreferences,
  } = useReadingPreferences();

  useEffect(() => {
    if (!open) return undefined;

    const handlePointerDown = (event) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="reading-popover-anchor">
      <button
        ref={triggerRef}
        id="reading-settings-trigger"
        type="button"
        className="reading-settings-trigger"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-controls={popoverId}
        aria-label="Cài đặt đọc: màu giấy, cỡ chữ, giãn dòng và chế độ tập trung"
        title="Cài đặt đọc (Màu giấy, cỡ chữ, giãn dòng)"
      >
        <span className="reading-settings-aa" aria-hidden="true">
          Aa
        </span>
        <span
          className="reading-settings-dot"
          data-paper={theme}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          id={popoverId}
          role="dialog"
          aria-label="Cài đặt hiển thị và đọc"
          className="reading-popover"
        >
          <div className="reading-popover-header">
            <span className="reading-popover-title">Cài đặt đọc</span>
            <button
              type="button"
              className="reading-popover-reset"
              onClick={resetPreferences}
              disabled={isDefault}
            >
              Mặc định
            </button>
          </div>

          <div className="reading-popover-group">
            <span className="reading-popover-label">Màu giấy đọc</span>
            <div
              className="paper-theme-grid"
              role="group"
              aria-label="Chọn màu giấy đọc"
            >
              {PAPER_OPTIONS.map((option) => (
                <button
                  key={option.id}
                  id={`paper-theme-${option.id}`}
                  type="button"
                  className="paper-swatch-btn"
                  aria-pressed={theme === option.id}
                  onClick={() => setTheme(option.id)}
                >
                  <span
                    className={`paper-swatch-preview paper-swatch-preview--${option.id}`}
                    aria-hidden="true"
                  >
                    <span />
                    <span />
                  </span>
                  <span>{option.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="reading-popover-group">
            <span className="reading-popover-label">Cỡ chữ đọc</span>
            <div
              className="segmented-tabs segmented-tabs--full"
              role="group"
              aria-label="Chọn cỡ chữ đọc"
            >
              {FONT_SCALE_OPTIONS.map((option) => (
                <button
                  key={option.id}
                  id={`font-scale-${option.id}`}
                  type="button"
                  className="segmented-tab"
                  aria-pressed={fontScale === option.id}
                  onClick={() => setFontScale(option.id)}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          <div className="reading-popover-group">
            <span className="reading-popover-label">Giãn dòng</span>
            <div
              className="segmented-tabs segmented-tabs--full"
              role="group"
              aria-label="Chọn mật độ giãn dòng"
            >
              {LINE_DENSITY_OPTIONS.map((option) => (
                <button
                  key={option.id}
                  id={`line-density-${option.id}`}
                  type="button"
                  className="segmented-tab"
                  aria-pressed={lineDensity === option.id}
                  onClick={() => setLineDensity(option.id)}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          <div className="reading-switch-row">
            <div className="reading-switch-copy">
              <span className="reading-switch-title">Chế độ Tập trung</span>
              <span className="reading-switch-desc">
                Ẩn thanh điều hướng để đọc sâu
              </span>
            </div>
            <button
              id="focus-mode-switch"
              type="button"
              role="switch"
              aria-checked={focusMode}
              aria-label="Bật hoặc tắt Chế độ Tập trung"
              className="editorial-switch"
              onClick={toggleFocusMode}
            />
          </div>
        </div>
      )}
    </div>
  );
}
