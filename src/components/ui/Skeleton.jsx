// A grey block with a light band sweeping across it (the shimmer animation in index.css).
const SKELETON =
  "relative block overflow-hidden rounded-sm bg-surface-media after:absolute after:inset-0 after:animate-shimmer after:bg-[linear-gradient(90deg,transparent,rgb(255_255_255/70%),transparent)] after:content-[''] after:[transform:translateX(-100%)]";

/** Loading placeholder: draw the shape of the real content, never a page spinner. */
function Skeleton({ width = '100%', height = 16, radius, className }) {
  return (
    <span
      className={[SKELETON, className].filter(Boolean).join(' ')}
      style={{ width, height, borderRadius: radius }}
      aria-hidden="true"
    />
  );
}

export default Skeleton;
