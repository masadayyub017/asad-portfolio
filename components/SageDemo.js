"use client";

import { useState } from "react";
import { useLens } from "@/components/Lens";
import { ENTITIES, segments, stages } from "@/data/sage";

export function MigrationBoard() {
  const { lens } = useLens();
  const [active, setActive] = useState(2);
  const stage = stages[active];

  return (
    <div className="board">
      <ol>
        {stages.map((s, i) => (
          <li key={s.name}>
            <button type="button" aria-pressed={active === i} onClick={() => setActive(i)}>
              <span className="board-name">{i + 1}. {s.name}</span>
              <span className="cells" aria-hidden="true">
                {Array.from({ length: ENTITIES }, (_, n) => (
                  <span key={n} data-done={i <= active} style={{ "--n": n }} />
                ))}
              </span>
            </button>
          </li>
        ))}
        <li className="board-key">Each square is one of the {ENTITIES} entities</li>
      </ol>
      <div className="board-detail" aria-live="polite">
        <h3>{stage.name}</h3>
        <div className="story functional" data-on={lens === "functional"}>
          <h4>Functional</h4><p>{stage.functional}</p>
        </div>
        <div className="story technical" data-on={lens === "technical"}>
          <h4>Technical</h4><p>{stage.technical}</p>
        </div>
        <p className="proof"><span>Done when</span> {stage.proof}</p>
      </div>
    </div>
  );
}

export function AccountMapper() {
  const [account, setAccount] = useState("4000-10-200");
  const [main, department, location, extra] = account.trim().split("-");
  const rows = [
    ["G/L account", main, /^\d{4}$/.test(main ?? "") ? main : null],
    ["DEPARTMENT dimension", department, segments.department[department]],
    ["LOCATION dimension", location, segments.location[location]],
  ];
  const ok = rows.every((r) => r[2]) && extra === undefined;

  return (
    <div className="mapper">
      <div className="pane">
        <label htmlFor="sage-account">Sage 300 account</label>
        <input id="sage-account" type="text" value={account} maxLength={16} spellCheck="false" onChange={(e) => setAccount(e.target.value)} />
        <div className="samples">
          {["4000-10-200", "5100-20-100", "6200-30-300", "4000-99-200"].map((a) => (
            <button key={a} type="button" aria-pressed={account === a} onClick={() => setAccount(a)}>{a}</button>
          ))}
        </div>
      </div>
      <div className="pane" aria-live="polite">
        <dl>
          {rows.map(([name, code, value]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd className="from">{code || "Empty"}</dd>
              <dd className={value ? "to" : "to bad"}>{value ?? "No mapping"}</dd>
            </div>
          ))}
        </dl>
        <p className={ok ? "verdict-line ok" : "verdict-line off"}>
          {ok ? "Ready to load" : "Held back until every segment has a mapping"}
        </p>
      </div>
    </div>
  );
}
