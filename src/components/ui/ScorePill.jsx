const LEVEL_LABELS = {
  'nhan-biet': 'Nhận biết',
  'thong-hieu': 'Thông hiểu',
  'van-dung': 'Vận dụng',
};

/**
 * Format điểm số theo chuẩn dấu phẩy tiếng Việt (VD: 0.25 -> "0,25đ", 1 -> "1,0đ").
 */
function formatScoreValue(points) {
  if (typeof points === 'string') return points;
  if (typeof points !== 'number' || Number.isNaN(points)) return '';
  const fixed = Number.isInteger(points)
    ? points.toFixed(1)
    : Number.isInteger(points * 10)
      ? points.toFixed(1)
      : points.toFixed(2);
  return `${fixed.replace('.', ',')}đ`;
}

/**
 * Huy hiệu điểm số / mức độ nhận thức dùng font JetBrains Mono cho số liệu.
 *
 * @param {object} props
 * @param {number|string} [props.points]   Giá trị điểm (VD: 0.25, 1.0, "2,0 điểm")
 * @param {string} [props.label]           Nhãn tùy chỉnh hiển thị kèm điểm
 * @param {"nhan-biet"|"thong-hieu"|"van-dung"|"jade"|"ochre"|"vermilion"|"neutral"} [props.tone="neutral"]
 * @param {"sm"|"md"|"lg"} [props.size="md"]
 * @param {boolean} [props.showLevelLabel] Tự động hiện nhãn mức độ nếu tone là level
 * @param {string} [props.className]
 */
export default function ScorePill({
  points,
  label,
  tone = 'neutral',
  size = 'md',
  showLevelLabel = false,
  className = '',
}) {
  const resolvedLabel =
    label ?? (showLevelLabel && LEVEL_LABELS[tone] ? LEVEL_LABELS[tone] : null);
  const formattedPoints = points !== undefined && points !== null ? formatScoreValue(points) : null;

  const classes = [
    'score-pill',
    `score-pill--${tone}`,
    size !== 'md' ? `score-pill--${size}` : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <span className={classes}>
      {resolvedLabel && <span className="score-pill-label">{resolvedLabel}</span>}
      {resolvedLabel && formattedPoints && <span aria-hidden="true">·</span>}
      {formattedPoints && <span>{formattedPoints}</span>}
    </span>
  );
}
