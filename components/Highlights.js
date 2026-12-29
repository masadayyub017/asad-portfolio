"use client";

import Link from "next/link";
import { useState } from "react";
import PayrollDemo from "@/components/PayrollDemo";
import { MigrationBoard } from "@/components/SageDemo";
import StatementDemo from "@/components/StatementDemo";
import { highlights } from "@/data/profile";

const demos = { mt940: StatementDemo, sage: MigrationBoard, hr: PayrollDemo };

export default function Highlights() {
  const [active, setActive] = useState("mt940");
  const item = highlights.find((h) => h.id === active);
  const Demo = demos[active];

  return (
    <>
      <div className="picker" role="group" aria-label="Highlighted projects">
        {highlights.map((h) => (
          <button key={h.id} type="button" aria-pressed={active === h.id} onClick={() => setActive(h.id)}>
            {h.tab}
          </button>
        ))}
      </div>
      <div className="section-head">
        <h2>{item.title}</h2>
        <div>
          <p>{item.text}</p>
          <Link className="text-link" href={item.href}>Read the case study</Link>
        </div>
      </div>
      <Demo />
    </>
  );
}
