"use client";

export type Kind = "box" | "card";

/** Boxes or pop-up cards: the two things the workshop makes. */
export function KindSwitch({ kind, onChange }: { kind: Kind; onChange: (k: Kind) => void }) {
  return (
    <div className="kind-switch" role="radiogroup" aria-label="What to make">
      {([["box", "Boxes"], ["card", "Pop-up cards"]] as const).map(([id, name]) => (
        <button key={id} role="radio" aria-checked={kind === id} onClick={() => kind !== id && onChange(id)}>{name}</button>
      ))}
    </div>
  );
}
