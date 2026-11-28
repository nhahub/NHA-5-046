function Title({ title, style }) {
  return <div className={`${style} text-(--color-ink) font-semibold`}>{title}</div>;
}

export default Title;
