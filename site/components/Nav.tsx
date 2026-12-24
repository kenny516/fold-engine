import { Brand } from "./Logo";

export const REPO = "https://github.com/kenny516/fold-engine";

export function Nav({ current }: { current?: "home" | "workshop" }) {
  return (
    <nav className="nav" aria-label="Main">
      <Brand />
      <div className="links">
        <a href="/workshop" aria-current={current === "workshop" ? "page" : undefined}>Workshop</a>
        <a className="optional" href="/#connect">Use with AI</a>
        <a href={REPO}>GitHub</a>
      </div>
    </nav>
  );
}
