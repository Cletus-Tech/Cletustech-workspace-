"use client";

import { useState } from "react";

type KeyboardMode = "ABC" | "123" | "SYM" | "CODE";
type CodingKeyboardProps = { onKey: (key: string) => void };

const letterRows = ["qwertyuiop", "asdfghjkl", "zxcvbnm"];
const numberRows = ["123", "456", "789", "0.-+*/"];
const symbolRows = ["[]{}#%^*+=", "_\\|~<>€£¥•", ".,?!'\"" + String.fromCharCode(96)];
const codingRows = [
  ["TAB", "{}", "()", "[]", "<>", "=", "+", "-"],
  ["*", "/", "%", ";", ":", "'", '"', "\u0060"],
  ["_", "&", "|", "!", "?", ",", ".", "BACKSPACE"],
];

export default function CodingKeyboard({ onKey }: CodingKeyboardProps) {
  const [mode, setMode] = useState<KeyboardMode>("ABC");
  const [shift, setShift] = useState(false);
  const send = (key: string) => { onKey(key); if (shift && mode === "ABC") setShift(false); };
  const renderLetters = () => (
    <>
      <div className="simple-key-row letter-row">
        {letterRows[0].split("").map((key) => <button type="button" key={key} onPointerDown={(event) => event.preventDefault()} onClick={() => send(shift ? key.toUpperCase() : key)}>{shift ? key.toUpperCase() : key}</button>)}
      </div>
      <div className="simple-key-row letter-row inset-row">
        {letterRows[1].split("").map((key) => <button type="button" key={key} onPointerDown={(event) => event.preventDefault()} onClick={() => send(shift ? key.toUpperCase() : key)}>{shift ? key.toUpperCase() : key}</button>)}
      </div>
      <div className="simple-key-row letter-row">
        <button type="button" className={shift ? "utility active" : "utility"} onPointerDown={(event) => event.preventDefault()} onClick={() => setShift(!shift)} aria-label="Shift">⇧</button>
        {letterRows[2].split("").map((key) => <button type="button" key={key} onPointerDown={(event) => event.preventDefault()} onClick={() => send(shift ? key.toUpperCase() : key)}>{shift ? key.toUpperCase() : key}</button>)}
        <button type="button" className="utility" onPointerDown={(event) => event.preventDefault()} onClick={() => onKey("BACKSPACE")} aria-label="Backspace">⌫</button>
      </div>
    </>
  );
  const renderRows = (rows: string[]) => rows.map((row, index) => (
    <div className="simple-key-row" key={index}>
      {row.split("").map((key, keyIndex) => <button type="button" key={key + keyIndex} onPointerDown={(event) => event.preventDefault()} onClick={() => send(key)}>{key}</button>)}
    </div>
  ));
  return (
    <div className="simple-coding-keyboard" aria-label="Syntax Studio multipurpose keyboard">
      <div className="simple-keyboard-topline"><span>SYNTAX KEYBOARD</span><span className="keyboard-mode-label">{mode === "ABC" ? "TEXT" : mode === "123" ? "NUMBERS" : mode === "SYM" ? "SYMBOLS" : "CODING"}</span></div>
      <div className="simple-keyboard-modes" role="group" aria-label="Keyboard mode">
        {(["ABC", "123", "SYM", "CODE"] as KeyboardMode[]).map((item) => <button type="button" key={item} className={mode === item ? "selected" : ""} onPointerDown={(event) => event.preventDefault()} onClick={() => setMode(item)}>{item}</button>)}
      </div>
      {mode === "ABC" ? renderLetters() : null}
      {mode === "123" ? renderRows(numberRows) : null}
      {mode === "SYM" ? renderRows(symbolRows) : null}
      {mode === "CODE" ? codingRows.map((row, index) => (
        <div className="simple-key-row coding-row" key={index}>
          {row.map((key) => <button type="button" key={key} className={key === "BACKSPACE" || key === "TAB" ? "utility" : ""} onPointerDown={(event) => event.preventDefault()} onClick={() => onKey(key)}>{key === "BACKSPACE" ? "⌫" : key === "TAB" ? "Tab" : key}</button>)}
        </div>
      )) : null}
      <div className="simple-key-row keyboard-bottom-row">
        <button type="button" className="utility mode-switch" onPointerDown={(event) => event.preventDefault()} onClick={() => setMode(mode === "ABC" ? "123" : "ABC")}>{mode === "ABC" ? "?123" : "ABC"}</button>
        <button type="button" className="utility" onPointerDown={(event) => event.preventDefault()} onClick={() => onKey(",")}>,</button>
        <button type="button" className="space-key" onPointerDown={(event) => event.preventDefault()} onClick={() => onKey("SPACE")}>English (US) · Space</button>
        <button type="button" className="utility" onPointerDown={(event) => event.preventDefault()} onClick={() => onKey(".")}>.</button>
        <button type="button" className="enter-key" onPointerDown={(event) => event.preventDefault()} onClick={() => onKey("ENTER")}>↵</button>
      </div>
      <div className="simple-keyboard-footer">
        <button type="button" onPointerDown={(event) => event.preventDefault()} onClick={() => onKey("LEFT")}>←</button>
        <button type="button" onPointerDown={(event) => event.preventDefault()} onClick={() => onKey("RIGHT")}>→</button>
        <span>Tap a key to insert at the cursor</span>
        <button type="button" onPointerDown={(event) => event.preventDefault()} onClick={() => onKey("BACKSPACE")}>⌫</button>
      </div>
    </div>
  );
}
