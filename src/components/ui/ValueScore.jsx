/**
 * Value score bar. `score` is the 0–100 value from db.json; it shows out of 10 (86 → 8.6)
 * and the bar fills to the nearest 10%. `label` adds the mono "VALUE" word (product details).
 */
function ValueScore({ score, size = 'md', label, ariaLabel }) {
  const outOfTen = score / 10;
  const fill = `${Math.round(outOfTen) * 10}%`;
  const large = size === 'lg';

  return (
    <span
      className="inline-flex items-center gap-1.5"
      role="img"
      aria-label={ariaLabel ?? `${outOfTen.toFixed(1)} / 10`}
    >
      <span
        className={`block w-12 ${large ? 'h-3' : 'h-2.5'}`}
        // Blue up to the score, grey after it, cut into segments by thin white lines.
        style={{
          background: `repeating-linear-gradient(90deg, transparent 0 3px, var(--color-surface) 3px 5px), linear-gradient(90deg, var(--color-blue) 0 ${fill}, var(--color-star-off) ${fill} 100%)`,
        }}
        aria-hidden="true"
      />
      <span
        className={`font-mono font-semibold ${large ? 'text-small' : 'text-caption'}`}
        aria-hidden="true"
      >
        {outOfTen.toFixed(1)}
      </span>
      {label && (
        <span className="font-mono text-mono-xs text-text-muted" aria-hidden="true">
          {label}
        </span>
      )}
    </span>
  );
}

export default ValueScore;
