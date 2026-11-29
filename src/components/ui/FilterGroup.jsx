import { useId, useState } from 'react';

import Icon from './Icon';

/** One titled, collapsible group of the catalog filters. */
function FilterGroup({ title, defaultOpen = true, children }) {
  const [open, setOpen] = useState(defaultOpen);
  const baseId = useId();
  const titleId = `${baseId}-title`;
  const panelId = `${baseId}-panel`;

  return (
    <div className="border-b border-line" role="group" aria-labelledby={titleId}>
      <button
        id={titleId}
        type="button"
        className="group flex w-full cursor-pointer items-center justify-between border-0 bg-transparent px-0 py-4.5 font-mono text-mono-label text-text-muted uppercase"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((current) => !current)}
      >
        {title}
        <span className="rotate-90 group-aria-expanded:-rotate-90">
          <Icon name="chevron" size={14} />
        </span>
      </button>
      <div
        id={panelId}
        className={open ? 'flex flex-col gap-2.5 pb-4.5' : undefined}
        hidden={!open}
      >
        {children}
      </div>
    </div>
  );
}

export default FilterGroup;
