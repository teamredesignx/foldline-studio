/** Turns "Six services, *one tidy team.*" into text with an italic accent word. */
export function rich(s: string) {
  return s.split(/\*(.+?)\*/g).map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part));
}

/** Prefixes a /public path with the base path used by the GitHub Pages build. */
export function asset(path: string) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
}
