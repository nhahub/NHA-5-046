import { useId, useRef } from 'react';

// underline (Policies, Figma): text tabs on a rule, the chosen one underlined; scrolls on phones.
const UNDERLINE_LIST = 'flex gap-7 overflow-x-auto border-b border-ink';
const UNDERLINE_TAB =
  'h-12 flex-none cursor-pointer border-0 bg-transparent p-0 text-card-title whitespace-nowrap text-ink shadow-[inset_0_-3px_0_transparent] aria-selected:font-semibold aria-selected:shadow-[inset_0_-3px_0_var(--color-ink)]';
const SEGMENT_TAB =
  'h-12 cursor-pointer border-0 bg-transparent rounded-lg p-4 flex items-center text-body whitespace-nowrap text-ink aria-selected:font-semibold aria-selected:bg-ink aria-selected:text-surface ';

/** Tabs with arrow keys. variant: segmented (boxed, with an optional title) | underline */
function Tabs({
  label,
  items,
  value,
  onChange,
  children,
  tabStyle,
  title = '',
  variant = 'segmented',
}) {
  const baseId = useId();
  const tabRefs = useRef({});
  const tabId = (id) => `${baseId}-tab-${id}`;
  const panelId = `${baseId}-panel`;
  const underline = variant === 'underline';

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

  const tab = (item) => {
    const selected = item.id === value;
    return (
      <button
        key={item.id}
        ref={(element) => {
          tabRefs.current[item.id] = element;
        }}
        id={tabId(item.id)}
        type="button"
        role="tab"
        className={underline ? UNDERLINE_TAB : SEGMENT_TAB}
        aria-selected={selected}
        aria-controls={selected ? panelId : undefined}
        tabIndex={selected ? 0 : -1}
        onClick={() => onChange?.(item.id)}
        onKeyDown={handleKeyDown}
      >
        {item.label}
      </button>
    );
  };

  return (
    <>
      {underline ? (
        <div className={`${UNDERLINE_LIST} ${tabStyle ?? ''}`} role="tablist" aria-label={label}>
          {items.map(tab)}
        </div>
      ) : (
        <div
          className={`${tabStyle} flex flex-col md:flex-row justify-between items-center gap-5 `}
          role="tablist"
          aria-label={label}
        >
          <div> {title ? title : ''}</div>
          <div className=" flex items-center border border-line-soft rounded-lg  w-fit">
            {items.map((item, index) => (
              <div key={item.id} className="flex items-center">
                {tab(item)}
                {index < items.length - 1 && (
                  <span className=" h-12 w-px shrink-0 bg-line-soft"></span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
      <div id={panelId} role="tabpanel" aria-labelledby={tabId(value)}>
        {children}
      </div>
    </>
  );
}

export default Tabs;
