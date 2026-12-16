import { Fragment } from "react";

/** Renders text with the given phrases in bold, so wording can live in the claims file. */
export function Emphasis({ text, phrases }: { text: string; phrases: string[] }) {
  const found = phrases.filter((p) => p && text.includes(p));
  if (found.length === 0) return <>{text}</>;
  const pattern = new RegExp(`(${found.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`);
  return (
    <>
      {text.split(pattern).map((part, i) =>
        found.includes(part) ? (
          <strong key={i} className="text-forest">
            {part}
          </strong>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}
