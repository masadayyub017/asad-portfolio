"use client";

import { useEffect, useRef, useState } from "react";

const DEFAULTS = 7;

export default function TellMe({ index }) {
  const dialog = useRef(null);
  const input = useRef(null);
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);

  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const results = words.length
    ? index
        .filter((item) => words.every((w) => `${item.label} ${item.type} ${item.keywords ?? ""}`.toLowerCase().includes(w)))
        .sort((a, b) => b.label.toLowerCase().includes(words[0]) - a.label.toLowerCase().includes(words[0]))
        .slice(0, 9)
    : index.slice(0, DEFAULTS);

  const open = () => {
    setQuery("");
    setCursor(0);
    if (!dialog.current.open) dialog.current.showModal();
    input.current.focus();
  };

  useEffect(() => {
    const onKey = (e) => {
      const altQ = e.altKey && e.code === "KeyQ";
      const ctrlK = (e.ctrlKey || e.metaKey) && e.code === "KeyK";
      if (!altQ && !ctrlK) return;
      e.preventDefault();
      open();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const go = (item) => {
    dialog.current.close();
    if (/^(https?|mailto):/.test(item.href) || item.href.endsWith(".pdf")) {
      window.open(item.href, item.href.startsWith("mailto:") ? "_self" : "_blank", "noopener");
      return;
    }
    const [path, hash] = item.href.split("#");
    if (hash && window.location.pathname === path) {
      window.location.hash = hash;
      document.getElementById(hash)?.scrollIntoView({ block: "center" });
    } else {
      window.location.assign(item.href);
    }
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!results.length) return;
      const step = e.key === "ArrowDown" ? 1 : -1;
      setCursor((cursor + step + results.length) % results.length);
    }
    if (e.key === "Enter" && results[cursor]) {
      e.preventDefault();
      go(results[cursor]);
    }
  };

  return (
    <>
      <button type="button" className="tell-me-button" onClick={open}>
        <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
          <circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="m13 13 5 5" stroke="currentColor" strokeWidth="2" />
        </svg>
        Tell me
        <kbd>Alt+Q</kbd>
      </button>

      <dialog
        ref={dialog}
        className="tell-me"
        aria-label="Search this portfolio"
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
      >
        <div className="tell-me-body">
          <div className="tell-me-head">
            <label htmlFor="tell-me-input">Tell me what you’re looking for</label>
            <button type="button" className="text-button" onClick={() => dialog.current.close()}>
              Close
            </button>
          </div>
          <input
            id="tell-me-input"
            ref={input}
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls="tell-me-results"
            aria-activedescendant={results[cursor] ? `tell-me-${cursor}` : undefined}
            autoComplete="off"
            placeholder="Try OAuth, payroll or migration"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setCursor(0);
            }}
            onKeyDown={onKeyDown}
          />
          <ul id="tell-me-results" role="listbox" aria-label="Results">
            {results.map((item, i) => (
              <li
                key={item.href + item.label}
                id={`tell-me-${i}`}
                role="option"
                aria-selected={i === cursor}
                onMouseMove={() => i !== cursor && setCursor(i)}
                onClick={() => go(item)}
              >
                <span>{item.label}</span>
                <span className="type">{item.type}</span>
              </li>
            ))}
          </ul>
          {!results.length && (
            <p className="empty">Nothing here matches “{query}”. Try a module, a tool or a project name.</p>
          )}
        </div>
      </dialog>
    </>
  );
}
