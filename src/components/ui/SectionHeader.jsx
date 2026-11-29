/** Section title over a rule, with an optional mono number and an action at the end. size: md | sm */
function SectionHeader({ title, number, action, size = 'md', as: Heading = 'h2' }) {
  return (
    <div className="flex items-end justify-between gap-4 border-b border-ink pb-3.5">
      <div>
        {number && <span className="font-mono text-mono-label text-text-muted">{number}</span>}
        <Heading
          className={`text-[22px] leading-h2 font-semibold tracking-h2 ${size === 'sm' ? 'xl:text-h2-sm' : 'xl:text-h2'}`}
        >
          {title}
        </Heading>
      </div>
      {action}
    </div>
  );
}

export default SectionHeader;
