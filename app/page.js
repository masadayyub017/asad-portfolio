import Image from "next/image";
import Highlights from "@/components/Highlights";
import MicrosoftStack from "@/components/MicrosoftStack";
import SupportDesk from "@/components/SupportDesk";
import SystemMap from "@/components/SystemMap";
import Translator from "@/components/Translator";
import { findLogo } from "@/lib/logos";
import { delivery, experience, profile, skills, slug, work } from "@/data/profile";

const laneNames = { functional: "Functional", technical: "Technical", both: "Functional and technical" };

const agents = [
  {
    title: "Use what Microsoft ships",
    text: "Start with the built-in assistants. I check what they need from your setup and data, and where a person still has to approve.",
    items: ["Copilot", "Payables Agent", "Sales Order Agent"],
  },
  {
    title: "Design agents for your process",
    text: "When the standard agents stop short, describe the job, give the agent its instructions and limits, and test it on real cases.",
    items: ["Agent Designer", "Power Automate"],
  },
  {
    title: "Connect them safely",
    text: "Agents reach Business Central through defined tools and APIs, with the same permissions and care as any other integration.",
    items: ["MCP server", "Custom API pages", "Microsoft Entra ID"],
  },
];

// The delivery line dips and climbs between the two lanes.
const laneY = { functional: 10, technical: 90, both: 50 };
const routePath = delivery.reduce((path, step, i) => {
  const x = i * 100 + 50;
  const y = laneY[step.lane];
  if (!i) return `M0 ${y}H${x}`;
  const before = laneY[delivery[i - 1].lane];
  return `${path}C${x - 50} ${before} ${x - 50} ${y} ${x} ${y}`;
}, "") + "H800";

export default function Home() {
  const badge = findLogo("mb-820");
  return (
    <>
      <SystemMap>
        <div className="intro">
          <h1>{profile.name}</h1>
          <p className="lead">
            Dynamics 365 Business Central techno-functional consultant and AL developer. I speak
            finance and supply chain, and I write the extension.
          </p>
          <p className="facts-line">
            Microsoft MB-820 certified, with about 3 years of delivering SaaS implementations, custom products
            and support across Europe, the Gulf and other international markets.
          </p>
          <div className="actions">
            <a className="button" href="#highlights">See my work</a>
            <a className="button secondary" href={profile.resume} download>Download resume</a>
          </div>
        </div>
      </SystemMap>

      <MicrosoftStack />

      <section id="highlights" className="section raised">
        <div className="wrap">
          <Highlights />
        </div>
      </section>

      <section id="work" className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>More of what I deliver</h2>
            <p>Every project has two stories. Use the Functional and Technical switch to bring one forward.</p>
          </div>
          <div className="projects">
            {work.map((item) => (
              <article key={item.id} id={item.id}>
                <header>
                  <h3>{item.title}</h3>
                  {item.status && <p className="status">{item.status}</p>}
                  <ul className="scope">
                    {item.scope.map((t) => <li key={t}>{t}</li>)}
                  </ul>
                </header>
                <div className="story functional">
                  <h4>Functional</h4>
                  <p>{item.functional}</p>
                </div>
                <div className="story technical">
                  <h4>Technical</h4>
                  <p>{item.technical}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="translate" className="section raised">
        <div className="wrap">
          <div className="section-head">
            <h2>From requirement to AL</h2>
            <p>
              Pick a requirement to see the lines that answer it. This is a worked example written
              for this site, not client code.
            </p>
          </div>
          <Translator />
        </div>
      </section>

      <section id="support" className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>Support that finds the cause</h2>
            <p>
              I support clients after go-live, on the functional side and the technical one. Pick a
              typical issue to see how I’d work through it.
            </p>
          </div>
          <SupportDesk />
        </div>
      </section>

      <section id="ai" className="section raised">
        <div className="wrap">
          <div className="section-head">
            <h2>AI and agents in Business Central</h2>
            <p>
              I follow each release wave and assess new AI features for client fit and upgrade
              impact, before anyone switches them on.
            </p>
          </div>
          <div className="agents">
            {agents.map((a) => (
              <article key={a.title}>
                <h3>{a.title}</h3>
                <p>{a.text}</p>
                <ul className="scope">{a.items.map((i) => <li key={i}>{i}</li>)}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="delivery" className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>One person, both lanes</h2>
            <p>
              The person who runs your workshop also writes the extension. This is how a project
              moves, from the first conversation to hypercare.
            </p>
          </div>
          <div className="route">
            <p className="lane-name functional" aria-hidden="true">Functional</p>
            <p className="lane-name technical" aria-hidden="true">Technical</p>
            <svg className="route-line" viewBox="0 0 800 100" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id="lanes" x1="0" y1="0" x2="0" y2="100" gradientUnits="userSpaceOnUse">
                  <stop offset="0.1" stopColor="#34ddbe" />
                  <stop offset="0.9" stopColor="#5cbcff" />
                </linearGradient>
              </defs>
              <path className="rail" d="M0 10H800M0 90H800" />
              <path className="ride" d={routePath} stroke="url(#lanes)" />
            </svg>
            <ol>
              {delivery.map((step, i) => (
                <li key={step.title} className={step.lane} style={{ "--col": i + 1 }}>
                  <span className="stop" aria-hidden="true">{i + 1}</span>
                  <div className="stop-text">
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                    {step.tech && <p>{step.tech}</p>}
                    <p className="step-lane">{laneNames[step.lane]}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section id="skills" className="section raised">
        <div className="wrap">
          <div className="section-head">
            <h2>Skills</h2>
            <p>Looking for something specific? Open Tell me (Alt+Q) and type it, as you would in Business Central.</p>
          </div>
          <dl className="skills">
            {skills.map((s) => (
              <div key={s.group} className={s.lane}>
                <dt>{s.group}</dt>
                <dd>
                  <ul>
                    {s.items.map((item) => (
                      <li key={item} id={`skill-${slug(item)}`}>{item}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="experience" className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>Experience</h2>
          </div>
          {experience.map((job) => (
            <article className="job" key={job.id} id={job.id}>
              <header>
                <h3>{job.company}</h3>
                <p>{job.title}</p>
                <p className="period">{job.period}</p>
                {job.note && <p className="job-note">{job.note}</p>}
              </header>
              <dl>
                {job.points.map(([name, text]) => (
                  <div key={name}>
                    <dt>{name}</dt>
                    <dd>{text}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}

          <div id="credentials" className="credentials">
            <div>
              {badge && <Image className="badge" src={badge} alt="" width={120} height={120} unoptimized />}
              <h3>Microsoft Certified: Dynamics 365 Business Central Developer Associate</h3>
              <p>Exam MB-820</p>
            </div>
            <div>
              <h3>Bachelor of Science in Computer Science</h3>
              <p>Namal University, Mianwali. Sep 2019 to Jul 2023. CGPA 3.35</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
