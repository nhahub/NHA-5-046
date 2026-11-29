/** Big title text. `style` takes extra Tailwind classes (size, spacing) for each place it is used. */
function Title({ title, style }) {
  return <div className={`${style} font-semibold text-ink`}>{title}</div>;
}

export default Title;
