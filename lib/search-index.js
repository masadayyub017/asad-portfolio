import { delivery, experience, profile, skills, slug, work } from "@/data/profile";

// Order matters: the first few show before anything is typed.
export const searchIndex = [
  { label: "MT940 connector case study", type: "Case study", href: "/projects/mt940-connector", keywords: "bank reconciliation appsource public bank malaysia project" },
  { label: "Sage 300 migration case study", type: "Case study", href: "/projects/sage-300-migration", keywords: "15 entities erp data migration dimensions project" },
  { label: "360 HR & Payroll case study", type: "Case study", href: "/projects/hr-payroll", keywords: "gosi leave attendance loans end of service saudi arabia project" },
  { label: "Client support", type: "Section", href: "/#support", keywords: "help issues tickets functional technical hypercare" },
  { label: "AI and agents", type: "Section", href: "/#ai", keywords: "copilot agentic mcp agent designer" },
  { label: "Work", type: "Section", href: "/#work", keywords: "projects products" },
  { label: "How a project runs", type: "Section", href: "/#delivery", keywords: delivery.map((d) => d.title).join(" ") },
  { label: "Experience", type: "Section", href: "/#experience", keywords: "jobs career education" },
  { label: "Read a requirement as AL code", type: "Demo", href: "/#translate", keywords: "event subscriber tableextension fit-gap" },
  { label: "Contact", type: "Section", href: "/#contact", keywords: "email phone hire linkedin" },
  { label: "Resume (PDF)", type: "File", href: profile.resume, keywords: "cv download" },
  { label: "Skills", type: "Section", href: "/#skills" },
  ...work.map((w) => ({ label: w.title, type: "Project", href: `/#${w.id}`, keywords: `${w.functional} ${w.technical} ${w.scope.join(" ")}` })),
  ...skills.flatMap((s) =>
    s.items.map((item) => ({ label: item, type: s.group, href: `/#skill-${slug(item)}` })),
  ),
  ...experience.map((e) => ({ label: `${e.company}, ${e.period}`, type: "Role", href: `/#${e.id}`, keywords: e.title })),
  { label: "Business Central Developer Associate (MB-820)", type: "Certification", href: "/#credentials", keywords: "microsoft certified exam" },
  { label: "BSc Computer Science, Namal University", type: "Education", href: "/#credentials", keywords: "degree bscs mianwali" },
  { label: "Email Asad", type: "Contact", href: `mailto:${profile.email}` },
  { label: "LinkedIn", type: "Contact", href: profile.linkedin },
];
