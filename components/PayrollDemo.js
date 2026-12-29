"use client";

import { useState } from "react";
import { money } from "@/lib/mt940";
import { DAYS, runPayroll } from "@/lib/payroll";

const SAMPLE = {
  basic: 30000, days: 25, housing: 7500, transport: 1500, gosi: 10, loan: 1000,
  byAttendance: true, separate: false, housingInGosi: true, transportInGosi: false,
};

export default function PayrollDemo() {
  const [input, setInput] = useState(SAMPLE);
  const set = (key, value) => setInput({ ...input, [key]: value });
  const result = runPayroll(input);

  const number = (key, label, max, step = 1) => (
    <label className="field">
      <span>{label}</span>
      <input
        type="number" min="0" max={max} step={step} value={input[key]}
        onChange={(e) => {
          const { value } = e.target;
          set(key, value === "" ? "" : Math.min(max, Math.max(0, Number(value))));
        }}
      />
    </label>
  );
  const check = (key, label, disabled) => (
    <label className="check">
      <input type="checkbox" checked={input[key]} disabled={disabled} onChange={(e) => set(key, e.target.checked)} />
      <span>{label}</span>
    </label>
  );

  return (
    <div className="payroll">
      <section className="pane" aria-label="Employee salary">
        <h3>Employee salary</h3>
        <label className="days">
          <span>Days worked <strong>{input.days} of {DAYS}</strong></span>
          <input type="range" min="0" max={DAYS} value={input.days} onChange={(e) => set("days", Number(e.target.value))} />
        </label>
        <div className="fields">
          {number("basic", "Basic salary", 999999, 100)}
          {number("housing", "Housing allowance", 999999, 100)}
          {number("transport", "Transport allowance", 999999, 100)}
          {number("loan", "Loan installment", 999999, 100)}
          {number("gosi", "GOSI rate, sample %", 100, 0.25)}
        </div>
        <h4>Payroll setup</h4>
        {check("byAttendance", "Calculate salary on attendance")}
        {check("separate", "Absence deduction as separate entry", !input.byAttendance)}
        {check("housingInGosi", "Include housing in GOSI")}
        {check("transportInGosi", "Include transport in GOSI")}
      </section>

      <section className="pane slip" aria-label="Earning statement" aria-live="polite">
        <h3>Earning statement</h3>
        <dl>
          {result.lines.map(([name, amount]) => (
            <div key={name} className={amount < 0 ? "minus" : undefined}>
              <dt>{name}</dt><dd>{money(amount)}</dd>
            </div>
          ))}
          <div className="net"><dt>Net pay (SAR)</dt><dd>{money(result.net)}</dd></div>
        </dl>
      </section>

      <section className="pane slip" aria-label="Ledger entries">
        <h3>What posts to the ledger</h3>
        <dl>
          {result.entries.map(([name, amount]) => (
            <div key={name}>
              <dt>{name}</dt><dd>{money(Math.abs(amount))} {amount > 0 ? "Dr" : "Cr"}</dd>
            </div>
          ))}
        </dl>
        <p className="balanced">
          <span>Difference {money(result.difference)}</span>
          <strong>{result.net < 0 ? "Deductions exceed pay" : "Balanced"}</strong>
        </p>
      </section>
    </div>
  );
}
