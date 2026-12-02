/**
 * Big title text. `style` takes extra Tailwind classes (size, spacing) for each place it is used;
 * `as` picks the element: h1 for the page title, h2 for a section (default div).
 */
function Title({ title, style, as: Tag = 'div' }) {
  return <Tag className={`${style} font-semibold text-ink`}>{title}</Tag>;
}

export default Title;
