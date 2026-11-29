const TONES = {
  ink: 'bg-ink text-surface',
  blue: 'bg-blue text-on-blue',
  value: 'bg-value text-surface',
  sale: 'bg-sale text-surface',
  drop: 'bg-sale-50 text-sale',
  success: 'bg-success-50 text-success',
  placed: 'bg-gold-50 text-gold-ink',
  neutral: 'bg-neutral-50 text-text-body',
};

/** Short status label. tone: ink | blue | value | sale | drop | success | placed | neutral */
function Badge({ tone = 'ink', className, children }) {
  const classes = [
    'inline-flex items-center rounded-xs px-1.5 py-0.75 font-mono text-mono-xs font-semibold leading-[1.3] tracking-[0.02em] uppercase whitespace-nowrap',
    TONES[tone],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return <span className={classes}>{children}</span>;
}

export default Badge;
