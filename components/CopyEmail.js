"use client";

import { useState } from "react";

export default function CopyEmail({ email }) {
  const [label, setLabel] = useState("Copy email");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setLabel("Email copied");
    } catch {
      setLabel("Copy blocked, select the address instead");
    }
    setTimeout(() => setLabel("Copy email"), 2500);
  };

  return (
    <button type="button" className="button ghost" onClick={copy} aria-live="polite">
      {label}
    </button>
  );
}
