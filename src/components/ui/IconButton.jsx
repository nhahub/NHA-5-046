import Icon from './Icon';

// Pressed: gold for most toggles; the heart (wishlist) stays white and turns red instead.
const PRESSED = {
  default: 'aria-pressed:border-ink aria-pressed:bg-gold-50',
  heart: 'aria-pressed:border-line aria-pressed:bg-surface aria-pressed:text-sale',
};

/** Square icon-only button. `label` is required: it is the only name screen readers get. */
function IconButton({ icon, label, pressed, size = 'md', className, ...rest }) {
  const classes = [
    'inline-flex flex-none items-center justify-center rounded-md border border-line bg-surface text-ink cursor-pointer',
    size === 'sm' ? 'size-10' : 'size-11',
    icon === 'heart' ? PRESSED.heart : PRESSED.default,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type="button"
      className={classes}
      aria-label={label}
      aria-pressed={pressed === undefined ? undefined : pressed}
      {...rest}
    >
      <Icon name={icon} size={18} filled={icon === 'heart' && pressed} />
    </button>
  );
}

export default IconButton;
