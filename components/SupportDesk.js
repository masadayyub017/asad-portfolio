"use client";

import { useState } from "react";
import { promises, tickets } from "@/data/support";

const lanes = { functional: "Functional fix", technical: "Technical fix", both: "Functional and technical" };

export default function SupportDesk() {
  const [active, setActive] = useState(0);
  const ticket = tickets[active];

  return (
    <>
      <div className="promises">
        {Object.entries(promises).map(([lane, items]) => (
          <div key={lane} className={`story ${lane}`}>
            <h3>{lane === "functional" ? "Functional support" : "Technical support"}</h3>
            <ul>{items.map((i) => <li key={i}>{i}</li>)}</ul>
          </div>
        ))}
      </div>

      <div className="desk">
        <ul>
          {tickets.map((t, i) => (
            <li key={t.issue}>
              <button type="button" className={t.lane} aria-pressed={active === i} onClick={() => setActive(i)}>{t.issue}</button>
            </li>
          ))}
        </ul>
        <div className={`desk-answer ${ticket.lane}`} aria-live="polite">
          <p className="desk-lane">{lanes[ticket.lane]}</p>
          <dl key={active}>
            <div><dt>Check</dt><dd>{ticket.check}</dd></div>
            <div><dt>Fix</dt><dd>{ticket.fix}</dd></div>
            <div><dt>Prevent</dt><dd>{ticket.prevent}</dd></div>
          </dl>
        </div>
      </div>
    </>
  );
}
