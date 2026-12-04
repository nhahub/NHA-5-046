import { useId, useRef } from 'react';

function Tabs({ label, items, value, onChange, children, tabStyle, title = '' }) {
  const baseId = useId();
  const tabRefs = useRef({});
  const tabId = (id) => `${baseId}-tab-${id}`;
  const panelId = `${baseId}-panel`;

  const handleKeyDown = (event) => {
    const last = items.length - 1;
    const current = items.findIndex((item) => item.id === value);
    const isRtl = document.documentElement.dir === 'rtl';
    const target = {
      [isRtl ? 'ArrowLeft' : 'ArrowRight']: current === last ? 0 : current + 1,
      [isRtl ? 'ArrowRight' : 'ArrowLeft']: current === 0 ? last : current - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (target === undefined) return;

    event.preventDefault();
    const { id } = items[target];
    onChange?.(id);
    tabRefs.current[id]?.focus();
  };

  return (
    <>
      <div
        className={`${tabStyle} flex flex-col md:flex-row justify-between items-center gap-5 `}
        role="tablist"
        aria-label={label}
      >
        <div> {title ? title : ''}</div>
        <div className=" flex items-center border border-line-soft rounded-lg  w-fit">
          {items.map((item) => {
            const selected = item.id === value;
            return (
              <div key={item.id} className="flex items-center">
                <button
                  key={item.id}
                  ref={(element) => {
                    tabRefs.current[item.id] = element;
                  }}
                  id={tabId(item.id)}
                  type="button"
                  role="tab"
                  className="h-12 cursor-pointer border-0 bg-transparent rounded-lg p-4 flex items-center text-body whitespace-nowrap text-ink aria-selected:font-semibold aria-selected:bg-ink aria-selected:text-surface "
                  aria-selected={selected}
                  aria-controls={selected ? panelId : undefined}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => onChange?.(item.id)}
                  onKeyDown={handleKeyDown}
                >
                  {item.label}
                </button>
                {items.indexOf(item) < items.length - 1 && (
                  <span className=" h-12 w-px shrink-0 bg-line-soft"></span>
                )}
              </div>
            );
          })}
        </div>
      </div>
      <div id={panelId} role="tabpanel" aria-labelledby={tabId(value)}>
        {children}
      </div>
    </>
  );
}

export default Tabs;
