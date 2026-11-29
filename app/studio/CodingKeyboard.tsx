"use client";

type CodingKeyboardProps = {
  onKey: (key: string) => void;
};

const rows: string[][] = [
  ["TAB", "{}", "()", "[]", "<>", "=", "+", "-"],
  ["*", "/", "%", ";", ":", "'", '"', "`"],
  ["_", "&", "|", "!", "?", ",", ".", "BACKSPACE"],
  ["LEFT", "RIGHT", "ENTER"],
];

const labels: Record<string, string> = {
  TAB: "Tab",
  BACKSPACE: "⌫",
  LEFT: "←",
  RIGHT: "→",
  ENTER: "↵ Enter",
};

export default function CodingKeyboard({ onKey }: CodingKeyboardProps) {
  return (
    <div className="simple-coding-keyboard" aria-label="Syntax Studio coding keyboard">
      {rows.map((row, rowIndex) => (
        <div className="simple-key-row" key={rowIndex}>
          {row.map((key) => (
            <button
              type="button"
              key={key}
              onPointerDown={(event) => event.preventDefault()}
              onClick={() => onKey(key)}
            >
              {labels[key] ?? key}
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}
