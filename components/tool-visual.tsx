const toolSymbols: Array<{ match: RegExp; symbol: string }> = [
  { match: /drill|power|sander|saw/i, symbol: "⚙️" },
  { match: /ladder|access/i, symbol: "🪜" },
  { match: /garden|mower|hedge|outdoor/i, symbol: "🌿" },
  { match: /clean|vacuum|washer/i, symbol: "✨" },
  { match: /paint|decorat/i, symbol: "🎨" },
  { match: /hand|socket|wrench|repair/i, symbol: "🔧" },
  { match: /camp|projector|event/i, symbol: "🏕️" },
];

function toolSymbol(name: string, category: string) {
  const value = `${name} ${category}`;
  return toolSymbols.find(({ match }) => match.test(value))?.symbol ?? "🧰";
}

function toneFor(value: string) {
  let total = 0;
  for (const character of value) total = (total + character.charCodeAt(0)) % 5;
  return `tool-tone-${total + 1}`;
}

export function ToolVisual({
  name,
  category,
  status,
  compact = false,
}: {
  name: string;
  category: string;
  status?: string;
  compact?: boolean;
}) {
  return (
    <div className={`tool-visual ${toneFor(`${name}${category}`)}${compact ? " tool-visual-compact" : ""}`}>
      <span className="tool-symbol" aria-hidden="true">{toolSymbol(name, category)}</span>
      {status ? <span className="visual-status"><span />{status}</span> : null}
      <span className="visual-grid" aria-hidden="true" />
    </div>
  );
}
