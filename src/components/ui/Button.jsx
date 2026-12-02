import { Link } from 'react-router-dom';

const BASE =
  'inline-flex items-center justify-center gap-2 rounded-md border font-semibold leading-none whitespace-nowrap no-underline cursor-pointer transition-[background-color,border-color,color,filter] duration-150';

const SIZES = {
  sm: 'h-10 px-3.5 text-small',
  md: 'h-11 px-4 text-ui',
  lg: 'h-12 px-5.5 text-body',
  xl: 'h-13 px-6 text-[16px]',
};

// Grey when disabled, the same for every variant except outline and quiet.
const DISABLED =
  'disabled:cursor-not-allowed disabled:border-transparent disabled:bg-disabled disabled:text-surface';
const ARIA_DISABLED =
  'aria-disabled:cursor-not-allowed aria-disabled:border-transparent aria-disabled:bg-disabled aria-disabled:text-surface';
const DISABLED_LIGHT =
  'disabled:cursor-not-allowed disabled:border-line disabled:bg-surface disabled:text-disabled';

// Primary is the navy gradient (Asmaa's Home button). It is a background image: it starts under
// the border (or its far edge repeats there), and the disabled grey must also remove it.
const PRIMARY = `border-transparent bg-(image:--navy-blue-gradient) bg-origin-border text-on-blue hover:brightness-120 hover:text-on-blue disabled:bg-none disabled:brightness-100 aria-disabled:bg-none aria-disabled:brightness-100 ${DISABLED}`;

// Each variant sets its own border colour: two colour classes on one element would clash.
const VARIANTS = {
  primary: PRIMARY,
  dark: `border-transparent bg-ink text-surface hover:bg-ink-hover hover:text-surface ${DISABLED}`,
  outline: `border-ink bg-surface text-ink hover:bg-surface-subtle hover:text-ink ${DISABLED_LIGHT}`,
  quiet: `border-line-strong bg-surface text-ink hover:border-ink hover:text-ink ${DISABLED_LIGHT}`,
  gold: `border-transparent bg-gold text-ink hover:bg-gold-hover hover:text-ink ${DISABLED}`,
  inverse: `border-surface bg-transparent text-surface ${DISABLED}`,
  link: `border-transparent h-auto min-h-8 p-0 bg-transparent text-small text-blue ${DISABLED}`,
  danger: `border-transparent h-auto min-h-8 p-0 bg-transparent text-small text-sale ${DISABLED}`,
};

// Text-only variants set their own height, padding and size.
const TEXT_ONLY = ['link', 'danger'];

// These have no hover colour of their own, so as links they take the store link hover.
const LINK_HOVER = ['inverse', 'link', 'danger'];

/**
 * The store's button. Pass `to` to render a router link styled as a button (navigation),
 * otherwise it is a <button> (an action).
 * variant: primary | dark | outline | quiet | gold | inverse | link | danger
 * size: sm (40) | md (44) | lg (48) | xl (52)
 */
function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  loading = false,
  to,
  type = 'button',
  disabled,
  className,
  children,
  ...rest
}) {
  const classes = [
    BASE,
    !TEXT_ONLY.includes(variant) && SIZES[size],
    // An unknown variant keeps only a transparent border.
    VARIANTS[variant] ?? 'border-transparent',
    ARIA_DISABLED,
    to && LINK_HOVER.includes(variant) && 'hover:text-blue-hover',
    fullWidth && 'w-full',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      {loading && (
        <span
          className="size-4 animate-spin rounded-full border-2 border-current border-e-transparent"
          aria-hidden="true"
        />
      )}
      {children}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {content}
    </button>
  );
}

export default Button;
