/**
 * Vòng tròn tiến độ SVG tinh gọn theo ngôn ngữ Warm Editorial 2.0.
 *
 * @param {object} props
 * @param {number} props.value               Giá trị hiện tại
 * @param {number} [props.max=100]           Giá trị tối đa
 * @param {number} [props.size=56]           Đường kính SVG (px)
 * @param {number} [props.strokeWidth=4.5]   Độ dày nét vòng
 * @param {"jade"|"vermilion"|"ochre"|"ink"} [props.tone="jade"]
 * @param {string} [props.displayValue]      Chuỗi hiện ở tâm vòng (mặc định là %)
 * @param {string} [props.label]             Nhãn mô tả bên cạnh
 * @param {string} [props.sublabel]          Ghi chú nhỏ bên dưới nhãn
 * @param {string} [props.ariaLabel]
 * @param {string} [props.className]
 */
export default function ProgressRing({
  value = 0,
  max = 100,
  size = 56,
  strokeWidth = 4.5,
  tone = 'jade',
  displayValue,
  label,
  sublabel,
  ariaLabel,
  className = '',
}) {
  const safeMax = max > 0 ? max : 100;
  const clamped = Math.max(0, Math.min(value, safeMax));
  const ratio = clamped / safeMax;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - ratio);
  const centerText = displayValue ?? `${Math.round(ratio * 100)}%`;
  const fontSize = size <= 42 ? '0.68rem' : size >= 76 ? '0.9rem' : '0.76rem';

  return (
    <div
      className={['progress-ring', `progress-ring--${tone}`, className]
        .filter(Boolean)
        .join(' ')}
    >
      <div
        className="progress-ring-svg-wrap"
        style={{ width: size, height: size }}
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={safeMax}
        aria-label={ariaLabel ?? label ?? `Tiến độ ${centerText}`}
      >
        <svg
          className="progress-ring-svg"
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          aria-hidden="true"
        >
          <circle
            className="progress-ring-track"
            cx={size / 2}
            cy={size / 2}
            r={radius}
            strokeWidth={strokeWidth}
          />
          <circle
            className="progress-ring-indicator"
            cx={size / 2}
            cy={size / 2}
            r={radius}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
          />
        </svg>
        <span className="progress-ring-center" style={{ fontSize }}>
          {centerText}
        </span>
      </div>

      {(label || sublabel) && (
        <div className="progress-ring-meta">
          {label && <span className="progress-ring-label">{label}</span>}
          {sublabel && <span className="progress-ring-sublabel">{sublabel}</span>}
        </div>
      )}
    </div>
  );
}
