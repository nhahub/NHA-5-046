import { useId, useState } from 'react';

/** Questions that open their answers. items: [{ id, title, content, category? }] */
function Accordion({ items = [], allowMultiple = false, defaultOpenIds = [] }) {
  const [openIds, setOpenIds] = useState(
    allowMultiple ? defaultOpenIds : defaultOpenIds.slice(0, 1),
  );
  const baseId = useId();

  const toggle = (id) =>
    setOpenIds((current) => {
      if (current.includes(id)) return current.filter((openId) => openId !== id);
      return allowMultiple ? [...current, id] : [id];
    });

  return (
    <div>
      {items.map(({ id, title, content, category }) => {
        const isOpen = openIds.includes(id);
        const buttonId = `${baseId}-button-${id}`;
        const panelId = `${baseId}-panel-${id}`;

        return (
          <div key={id} className="border-b border-line">
            <button
              id={buttonId}
              type="button"
              className="flex min-h-16 w-full cursor-pointer items-center justify-between gap-4 border-0 bg-transparent px-0 py-4 text-start text-ink"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => toggle(id)}
            >
              <span className="flex items-baseline gap-3.5">
                {category && (
                  <span className="hidden w-21 flex-none font-mono text-mono-xs text-text-muted uppercase md:inline">
                    {category}
                  </span>
                )}
                <span className="text-lead font-semibold">{title}</span>
              </span>
              <span className="w-6 flex-none text-center font-mono text-h3" aria-hidden="true">
                {isOpen ? '−' : '+'}
              </span>
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={[
                'pb-4.5 text-body leading-[1.7] text-text-body md:pe-10 md:pb-5',
                category && 'md:ps-24.5',
              ]
                .filter(Boolean)
                .join(' ')}
              hidden={!isOpen}
            >
              {content}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default Accordion;
