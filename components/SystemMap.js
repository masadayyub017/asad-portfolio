"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Ribbon from "@/components/Ribbon";
import { useLens } from "@/components/Lens";
import { topics } from "@/data/profile";
import { createScene } from "@/lib/scene";

export default function SystemMap({ children }) {
  const { lens } = useLens();
  const [active, setActive] = useState("extensions");
  const canvas = useRef(null);
  const stage = useRef(null);
  const scene = useRef(null);
  const topic = topics.find((t) => t.id === active);
  const [linkText, href] = topic.link;

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const element = stage.current;
    const labels = Object.fromEntries(
      [...element.querySelectorAll("[data-node]")].map((el) => [el.dataset.node, el]),
    );
    const s = createScene(canvas.current, {
      still,
      onLayout: (points) => {
        for (const [id, [x, y]] of Object.entries(points)) {
          const el = labels[id];
          // Keep labels inside the stage on narrow screens
          const half = el.offsetWidth / 2;
          const left = Math.max(half, Math.min(element.clientWidth - half, x));
          el.style.transform = `translate(${left - half}px, ${y - 6}px)`;
        }
      },
    });
    scene.current = s;
    const resize = new ResizeObserver(() => s.resize());
    resize.observe(element);
    const visible = new IntersectionObserver(([entry]) => (entry.isIntersecting ? s.start() : s.stop()));
    visible.observe(element);
    const move = (e) => s.set({ pointer: [(e.clientX / window.innerWidth) * 2 - 1, 0] });
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      s.stop();
      resize.disconnect();
      visible.disconnect();
      window.removeEventListener("pointermove", move);
    };
  }, []);

  useEffect(() => {
    scene.current?.set({ active, lens });
  }, [active, lens]);

  return (
    <section className="hero">
      <Ribbon id="hero-ribbon" />
      <div className="wrap hero-grid">
        {children}
        <div className="stage" ref={stage} role="group" aria-label="Map of what I do in Business Central">
          <canvas ref={canvas} aria-hidden="true" />
          {topics.map((w) => (
            <button
              key={w.id}
              type="button"
              data-node={w.id}
              className="node"
              aria-pressed={active === w.id}
              onClick={() => setActive(w.id)}
            >
              {w.title[lens]}
            </button>
          ))}
        </div>
      </div>

      <div className="wrap">
        <div className="trace" aria-live="polite">
          <div className="trace-about">
            <h2>{topic.title[lens]}</h2>
            <p>{topic.text[lens]}</p>
            <Link href={href}>{linkText}</Link>
          </div>
          <ol key={`${active}-${lens}`} className="trace-flow">
            {topic.flow[lens].map((step, i) => (
              <li key={step} style={{ "--i": i }}>{step}</li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
