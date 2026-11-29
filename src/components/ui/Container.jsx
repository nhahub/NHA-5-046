// Max width of each column: default 1280, checkout and Finder 1180, Order success 1080.
const WIDTHS = {
  default: 'max-w-page',
  narrow: 'max-w-narrow',
  slim: 'max-w-slim',
};

/** Centred page column with the side gutters. width: default (1280) | narrow (1180) | slim (1080) */
function Container({ as: Tag = 'div', width = 'default', className, children, ...rest }) {
  const classes = ['mx-auto w-full px-4 md:px-8', WIDTHS[width], className]
    .filter(Boolean)
    .join(' ');

  return (
    <Tag className={classes} {...rest}>
      {children}
    </Tag>
  );
}

export default Container;
