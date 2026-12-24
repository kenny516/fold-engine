/** A cross-shaped box net: the shape every carton starts from. */
export function LogoMark() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path d="M11 2h10v7h9v10h-9v11H11V19H2V9h9z" fill="#c99c6c" />
      <path d="M11 9h10M11 19h10M11 9v10M21 9v10" stroke="#1f4c3c" strokeWidth="1.4" strokeDasharray="2 1.6" fill="none" />
    </svg>
  );
}

export function Brand({ href = "/" }: { href?: string }) {
  return (
    <a className="brand" href={href}>
      <LogoMark />
      fold-engine
    </a>
  );
}
