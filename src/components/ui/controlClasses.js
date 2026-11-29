// The shared look of text inputs and selects (Input, PasswordInput, Select).
// Phone fields: browsers keep them left to right, even on an Arabic page, so they follow the page.
const CONTROL =
  'w-full rounded-md border border-line-strong bg-surface px-3 text-body text-text placeholder:text-text-muted hover:border-text-muted aria-invalid:border-sale disabled:bg-surface-subtle disabled:text-disabled [&[type=tel]]:[direction:inherit]';

/** Classes of a text control. size: md (46px, checkout and account) | lg (48px, sign in and contact) */
export function controlClasses(size = 'md') {
  return `${CONTROL} ${size === 'lg' ? 'h-12' : 'h-11.5'}`;
}
