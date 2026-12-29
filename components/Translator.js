"use client";

import { useState } from "react";
import { files, requirements } from "@/data/translation";

const TOKENS =
  /('(?:[^']|'')*')|("[^"]*")|\b(codeunit|tableextension|pageextension|extends|fields|field|layout|addlast|local|procedure|var|begin|end|if|not|in|then|exit)\b|\b(Record|Boolean|EventSubscriber|ObjectType|Codeunit)\b|\b(\d+)\b/g;
const KINDS = [null, "str", "name", "key", "type", "num"];

function highlight(text) {
  const out = [];
  let at = 0;
  for (const m of text.matchAll(TOKENS)) {
    if (m.index > at) out.push(text.slice(at, m.index));
    const kind = KINDS[m.findIndex((g, i) => i > 0 && g !== undefined)];
    out.push(<span key={m.index} className={kind}>{m[0]}</span>);
    at = m.index + m[0].length;
  }
  out.push(text.slice(at));
  return out;
}

export default function Translator() {
  const [active, setActive] = useState("block");
  const [open, setOpen] = useState(0);

  const pick = (id) => {
    setActive(id);
    // Stay on the open file if it answers this requirement
    if (!files[open].lines.some((l) => l.ref === id)) {
      setOpen(files.findIndex((f) => f.lines.some((l) => l.ref === id)));
    }
  };

  return (
    <div className="translator">
      <div className="spec">
        <h3>What the business asks for</h3>
        <ul>
          {requirements.map((r) => (
            <li key={r.id}>
              <button type="button" aria-pressed={active === r.id} onClick={() => pick(r.id)}>{r.text}</button>
            </li>
          ))}
        </ul>
        <div className="fitgap">
          <h3>Fit-gap</h3>
          <p>
            Standard Business Central has Ext. Doc. No. Mandatory in Sales & Receivables Setup, but
            it applies to every customer. The gap is “only some customers”, so only that part
            becomes AL.
          </p>
        </div>
      </div>

      <div className="editor">
        <div className="tabs" role="group" aria-label="AL files">
          {files.map((f, i) => (
            <button key={f.name} type="button" aria-pressed={open === i} onClick={() => setOpen(i)}>{f.name}</button>
          ))}
        </div>
        <pre tabIndex={0} aria-label={files[open].name}>
          {files[open].lines.map((l, i) => (
            <span
              key={i}
              className="code-line"
              data-on={l.ref === active}
              onClick={l.ref ? () => setActive(l.ref) : undefined}
            >
              <span className="ln" aria-hidden="true">{i + 1}</span>
              <span>{highlight(l.text)}{"\n"}</span>
            </span>
          ))}
        </pre>
      </div>
    </div>
  );
}
