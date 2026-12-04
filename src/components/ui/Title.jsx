function Title({ title, style, as: Tag = 'div' }) {
  return <Tag className={`${style} font-semibold text-ink`}>{title}</Tag>;
}

export default Title;
