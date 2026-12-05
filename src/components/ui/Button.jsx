import { Link } from 'react-router-dom';

const BASE =
  'inline-flex items-center justify-center gap-2 rounded-md border font-semibold leading-none whitespace-nowrap no-underline cursor-pointer transition-[background-color,border-color,color,filter] duration-150';

const SIZES = {
  sm: 'h-10 px-3.5 text-small',
  md: 'h-11 px-4 text-ui',
  lg: 'h-12 px-5.5 text-body',
  xl: 'h-13 px-6 text-[16px]',
};

const DISABLED =
  'disabled:cursor-not-allowed disabled:border-transparent disabled:bg-disabled disabled:text-surface';
const ARIA_DISABLED =
  'aria-disabled:cursor-not-allowed aria-disabled:border-transparent aria-disabled:bg-disabled aria-disabled:text-surface';
const DISABLED_LIGHT =
  'disabled:cursor-not-allowed disabled:border-line disabled:bg-surface disabled:text-disabled';

const PRIMARY = `border-transparent bg-(image:--navy-blue-gradient) bg-origin-border text-on-blue hover:brightness-120 hover:text-on-blue disabled:bg-none disabled:brightness-100 aria-disabled:bg-none aria-disabled:brightness-100 ${DISABLED}`;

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

const TEXT_ONLY = ['link', 'danger'];

const LINK_HOVER = ['inverse', 'link', 'danger'];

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
