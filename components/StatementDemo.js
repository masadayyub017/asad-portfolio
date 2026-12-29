"use client";

import { useState } from "react";
import { BANKS, FIELDS, money, readStatement } from "@/lib/mt940";

// Splits a raw line into runs so mapped characters can be marked.
function segments(raw, marks) {
  const cuts = new Set([0, raw.length]);
  marks.forEach((m) => cuts.add(m.from).add(m.to));
  const points = [...cuts].sort((a, b) => a - b);
  return points.slice(0, -1).map((from, i) => {
    const to = points[i + 1];
    return {
      text: raw.slice(from, to),
      fields: marks.filter((m) => m.from <= from && m.to >= to).map((m) => m.field),
      from,
    };
  });
}

function NumberInput({ label, value, onChange }) {
  return (
    <label>
      <span>{label}</span>
      <input
        type="number"
        min="1"
        max="60"
        value={value}
        onChange={(e) => onChange(e.target.value === "" ? "" : Number(e.target.value))}
      />
    </label>
  );
}

function TextInput({ label, value, maxLength, onChange }) {
  return (
    <label>
      <span>{label}</span>
      <input
        type="text"
        value={value}
        maxLength={maxLength}
        spellCheck="false"
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );
}

function RuleInputs({ rule, onChange }) {
  const set = (key) => (value) => onChange({ ...rule, [key]: value });
  if (rule.mode === "split") {
    return (
      <>
        <TextInput label="Split at" value={rule.separator} maxLength={1} onChange={set("separator")} />
        <TextInput label="Parts" value={rule.parts} maxLength={5} onChange={set("parts")} />
      </>
    );
  }
  return (
    <>
      <NumberInput label="Start" value={rule.start} onChange={set("start")} />
      {rule.mode === "fixed" ? (
        <NumberInput label="Length" value={rule.length} onChange={set("length")} />
      ) : (
        <TextInput label="Until" value={rule.end} maxLength={1} onChange={set("end")} />
      )}
    </>
  );
}

export default function StatementDemo() {
  const [bank, setBank] = useState("a");
  const [setup, setSetup] = useState(BANKS.a.setup);
  const [active, setActive] = useState("description");

  const result = readStatement(BANKS[bank].file, setup);
  const other = bank === "a" ? "b" : "a";
  const changed = JSON.stringify(setup) !== JSON.stringify(BANKS[bank].setup);
  const balanced = result.difference === 0 && result.errors === 0;

  const openBank = (id) => {
    setBank(id);
    setSetup(BANKS[id].setup);
  };

  const cell = (entry, id) => {
    if (entry[id] === null) return <span className="bad">Not found</span>;
    if (id === "amount") return money(entry.amount);
    if (id === "sign") return entry.sign === "C" ? "Credit" : "Debit";
    return entry[id];
  };

  return (
    <div className="demo">
      <div className="demo-bar">
        <div className="switch" role="group" aria-label="Statement file">
          {Object.entries(BANKS).map(([id, b]) => (
            <button key={id} type="button" aria-pressed={bank === id} onClick={() => openBank(id)}>
              {b.label}
            </button>
          ))}
        </div>
        {changed ? (
          <button type="button" className="text-button" onClick={() => openBank(bank)}>
            Restore {BANKS[bank].label}’s setup
          </button>
        ) : (
          <button type="button" className="text-button" onClick={() => setSetup(BANKS[other].setup)}>
            Read this file with {BANKS[other].label}’s setup
          </button>
        )}
      </div>

      <div className="demo-top">
        <section className="pane" aria-label="Statement file contents">
          <h3>The bank’s MT940 file</h3>
          <pre className="raw" tabIndex={0}>
            {result.lines.map((line, i) => (
              <span className="raw-line" key={i}>
                {segments(line.raw, result.highlights[i]).map((s) => (
                  <span
                    key={s.from}
                    className={
                      s.fields.includes(active) ? "hit" : s.fields.length ? "mapped" : undefined
                    }
                    onClick={s.fields.length ? () => setActive(s.fields[0]) : undefined}
                  >
                    {s.text}
                  </span>
                ))}
              </span>
            ))}
          </pre>
        </section>

        <section className="pane" aria-label="Format setup">
          <h3>Format setup</h3>
          <ul className="setup">
            {FIELDS.map(({ id, label }) => (
              <li key={id} data-active={active === id} onFocus={() => setActive(id)}>
                <button type="button" aria-pressed={active === id} onClick={() => setActive(id)}>
                  {label}
                </button>
                <code>:{setup[id].tag}:</code>
                <div className="rule" role="group" aria-label={`${label} rule`}>
                  <RuleInputs
                    rule={setup[id]}
                    onChange={(rule) => setSetup({ ...setup, [id]: rule })}
                  />
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="pane" aria-label="Resulting reconciliation lines">
        <h3>Lines ready for reconciliation</h3>
        <div className="table-scroll" tabIndex={0} role="region" aria-label="Reconciliation lines">
          <table>
            <thead>
              <tr>
                {FIELDS.map(({ id, label }) => (
                  <th key={id} scope="col" data-active={active === id} className={id === "amount" ? "num" : undefined}>
                    {label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {result.entries.map((entry, i) => (
                <tr key={i}>
                  {FIELDS.map(({ id }) => (
                    <td key={id} data-active={active === id} className={id === "amount" ? "num" : undefined}>
                      {cell(entry, id)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <dl className="totals" aria-live="polite">
          <div><dt>Opening balance</dt><dd>{money(result.opening)}</dd></div>
          <div><dt>Lines total</dt><dd>{money(result.total)}</dd></div>
          <div><dt>Closing balance</dt><dd>{money(result.closing)}</dd></div>
          <div className={balanced ? "diff ok" : "diff off"}>
            <dt>Difference ({result.currency})</dt>
            <dd>{money(result.difference)}</dd>
            <dd className="verdict">
              {balanced
                ? "Balanced"
                : result.errors
                  ? `${result.errors} of ${result.entries.length} lines need a setup fix`
                  : "Check the amount rule"}
            </dd>
          </div>
        </dl>
      </section>
    </div>
  );
}
