"use client";

import { createContext, useContext, useState } from "react";

const LensContext = createContext(null);
export const useLens = () => useContext(LensContext);

// The whole site reads in one of two views. CSS picks up data-lens.
export function LensProvider({ children }) {
  const [lens, setLens] = useState("technical");
  return (
    <LensContext.Provider value={{ lens, setLens }}>
      <div className="site" data-lens={lens}>{children}</div>
    </LensContext.Provider>
  );
}

export function LensSwitch() {
  const { lens, setLens } = useLens();
  return (
    <div className="lens" role="group" aria-label="View the site as">
      {[["functional", "Functional"], ["technical", "Technical"]].map(([id, label]) => (
        <button key={id} type="button" className={id} aria-pressed={lens === id} onClick={() => setLens(id)}>
          {label}
        </button>
      ))}
    </div>
  );
}
