import { useEffect } from 'react';

/** Sets the browser tab title. Nothing happens while `title` is empty or null. */
export function useDocumentTitle(title) {
  useEffect(() => {
    if (title) document.title = title;
  }, [title]);
}
