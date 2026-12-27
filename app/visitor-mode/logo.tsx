/** The person on the extension's logo, which is drawn in a square of 100. */
export function Person() {
  return (
    <g fill="#d23a78">
      <circle cx="50" cy="50" r="10.5" />
      <path d="M31 78a19 14.5 0 0 1 38 0Z" />
    </g>
  );
}

/** The logo without its tile: the badge that visitors wear in an office. */
export function Badge() {
  return (
    <svg width="22" height="22" viewBox="21 20 58 66" aria-hidden="true">
      <rect x="21" y="20" width="58" height="66" rx="13" fill="#fff" />
      <rect x="40" y="26.5" width="20" height="6" rx="3" fill="#5d1649" />
      <Person />
    </svg>
  );
}
