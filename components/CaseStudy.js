import Link from "next/link";
import Ribbon from "@/components/Ribbon";
import { highlights } from "@/data/profile";

export function CaseHero({ title, lead, children, actions }) {
  return (
    <section className="case-hero">
      <Ribbon id="case-ribbon" />
      <div className="wrap">
        <Link className="back" href="/#highlights">Back to highlights</Link>
        <h1>{title}</h1>
        <div className="hero-row">
          <p className="lead">{lead}</p>
          <div className="hero-side">
            {children}
            <div className="actions">
              <a className="button" href="#demo">Try the working model</a>
              {actions}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CaseSection({ id, title, text, raised, children }) {
  return (
    <section id={id} className={raised ? "section raised" : "section"}>
      <div className="wrap">
        <div className="section-head">
          <h2>{title}</h2>
          {text && <p>{text}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}

export function Flow({ steps, mark }) {
  return (
    <ol className="flow" style={{ "--steps": steps.length }}>
      {steps.map(([name, text], i) => (
        <li key={name} className={i === mark ? "mark" : undefined}>
          <h3>{name}</h3>
          <p>{text}</p>
        </li>
      ))}
    </ol>
  );
}

export function Facts({ items }) {
  return (
    <dl className="facts">
      {items.map(([name, text]) => (
        <div key={name}>
          <dt>{name}</dt>
          <dd>{text}</dd>
        </div>
      ))}
    </dl>
  );
}

export function MoreCases({ current }) {
  return (
    <nav className="more-cases wrap" aria-label="More case studies">
      {highlights.filter((h) => h.id !== current).map((h) => (
        <Link key={h.id} href={h.href}>
          <span>{h.tab}</span>
          <span>{h.title}</span>
        </Link>
      ))}
    </nav>
  );
}
