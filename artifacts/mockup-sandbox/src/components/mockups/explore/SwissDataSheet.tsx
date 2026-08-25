import { useState } from "react";

type Experience = {
  period: string;
  company: string;
  role: string;
  location: string;
  bullets: string[];
  projects?: string[];
  tags: string[];
};

const experience: Experience[] = [
  {
    period: "08.2020 — now",
    company: "WWK Versicherungen",
    role: "System & Application Manager",
    location: "Munich, Germany",
    bullets: [
      "Release- and Change Management for central insurance systems",
      "Infrastructure migration from VM-based deployments to Kubernetes clusters",
      "KickOff and setup of central log-host",
      "Workflow design: Jira API, Scriptrunner, Groovy",
      "Decision analysis for log-host platform (ELK vs. Splunk), dashboarding, alert design, data extraction",
      "Documentation and knowledge management",
    ],
    projects: [
      "K8S Migration: Apps transition to company Kubernetes clusters",
      "Log Orchestration: Aiming for zero-downtimes in owned apps — high quality exports/dashboards for reliability, expediency and design",
      "Jira Automation: API-driven automation via Scriptrunner and Groovy",
      "Plans to come: Better and faster error-detecting, tuning automated tasks, incident-automation, SOAP to REST transition, open-telemetry",
    ],
    tags: ["Kubernetes", "Splunk", "Jira API", "KnowledgeBase", "Jenkins", "Rancher", "Grafana", "Release Mgmt"],
  },
  {
    period: "10.2016 — 07.2020",
    company: "Gefasoft GmbH",
    role: "IT Service Manager",
    location: "Germany",
    bullets: [
      "Optimized global IT services for automotive leaders: BMW, AUDI, VW, and MAN",
      "Managed 24/7 emergency operations across international time zones",
      "Full lifecycle ITIL management: Change projects, 2nd & 3rd level support",
      "Established sustainable KPI and SLA improvement processes",
      "Served as Scrum Master for cross-functional service teams",
      "Root Cause Analysis (RCA)",
    ],
    tags: ["ITIL", "SLA Mgmt", "Global Support", "Scrum"],
  },
  {
    period: "01.1999 — 10.2016",
    company: "Accor Hotels, Central Europe",
    role: "Teamlead Hotel Systems / IT Applications",
    location: "Germany, Austria, Eastern Europe",
    bullets: [
      "Directed a 5-person team managing IT operations across Germany, Austria, and Eastern Europe",
      "Orchestrated complex IT rollouts and transitions for new hotel locations",
      "Standardized group-wide IT processes and ISO-compliant documentation",
      "Managed critical interfaces with international partners: T-Systems, Oracle, and Amadeus",
      "Led the IT re-integration and standardization of franchise partners",
    ],
    tags: ["Team Lead", "International Rollouts", "Standardization", "ISO"],
  },
];

const skills = [
  ["01", "Core Ops", "Linux · Unix · Windows · Kubernetes · Docker · Jenkins · Git · Bash"],
  ["02", "Data & API", "Oracle · PostgreSQL · Progress · SQL · REST APIs"],
  ["03", "Scripting", "Shell Scripting · PowerShell · SQL/PL-SQL · Java · Regex"],
  ["04", "Observability", "Splunk · Elastic · Kibana · Automic (UC4)"],
  ["05", "Governance", "ITIL · BCM · Jira ServiceDesk · iET Solutions · Incident / Change / Release Mgmt · Jira · Confluence · ServiceNow"],
];

export function SwissDataSheet() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText("erich@florow.de");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      style={{ fontFamily: "'DM Sans', 'Arial', sans-serif" }}
      className="min-h-[100dvh] bg-[#f4f3ef] text-[#182124] selection:bg-[#e6573f] selection:text-[#fff]"
    >
      <header className="border-b border-[#182124] bg-[#f4f3ef]">
        <div className="mx-auto max-w-[1440px] px-6 py-5 sm:px-10 lg:px-16">
          <div className="flex items-center justify-between gap-6 text-[10px] font-bold uppercase tracking-[0.22em]">
            <a href="#top" className="flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e6573f]">
              <span className="grid h-7 w-7 place-items-center bg-[#e6573f] text-sm text-white">EF</span>
              <span>Profile / 01</span>
            </a>
            <nav aria-label="Page sections" className="hidden gap-6 text-[#617075] sm:flex">
              <a className="hover:text-[#e6573f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e6573f]" href="#profile">Profile</a>
              <a className="hover:text-[#e6573f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e6573f]" href="#experience">Experience</a>
              <a className="hover:text-[#e6573f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e6573f]" href="#capabilities">Capabilities</a>
            </nav>
            <span className="text-[#617075]">Munich / DE</span>
          </div>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        <section className="grid gap-10 border-b border-[#182124] py-14 md:grid-cols-[minmax(0,1fr)_280px] md:py-20 lg:grid-cols-[minmax(0,1fr)_360px]">
          <div>
            <p className="mb-7 text-[11px] font-bold uppercase tracking-[0.3em] text-[#e6573f]">System &amp; Application Manager</p>
            <h1 className="max-w-4xl text-[clamp(4.4rem,12vw,11rem)] font-black leading-[0.78] tracking-[-0.095em]">Erich<br />Florow<span className="text-[#e6573f]">.</span></h1>
            <div className="mt-12 grid max-w-3xl gap-5 sm:grid-cols-3">
              <div><p className="text-3xl font-black tracking-[-0.06em]">20+</p><p className="mt-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#617075]">Years in IT</p></div>
              <div><p className="text-3xl font-black tracking-[-0.06em]">24/7</p><p className="mt-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#617075]">Service operations</p></div>
              <div><p className="text-3xl font-black tracking-[-0.06em]">K8S</p><p className="mt-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#617075]">Infrastructure</p></div>
            </div>
          </div>
          <aside className="flex flex-col justify-between border-l-0 border-[#b8c0be] md:border-l md:pl-8">
            <div className="space-y-5 text-sm leading-relaxed text-[#465257]">
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#e6573f]">At a glance / 00</p>
              <p>Reliable and experienced IT administrator and application lifecycle manager with over 20 years of professional experience in IT operations, system integration, and ITSM service management. I serve as a translator between technical teams and customers: I turn complex technical realities into clear, practical solutions, while translating business needs into actionable guidance for engineers.</p>
              <p>Business-critical infrastructure, migrations, release/change management. Excellent communication and organizational skills, highly motivated, with a strong team spirit and the ability to independently handle complex tasks.</p>
            </div>
            <button onClick={handleCopy} className="mt-10 flex w-full items-center justify-between border-b-2 border-[#e6573f] py-3 text-left text-xs font-bold tracking-[0.08em] text-[#e6573f] hover:bg-[#e6573f]/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e6573f]" aria-label="Copy Erich Florow's email address">
              <span>{copied ? "EMAIL COPIED" : "ERICH@FLOROW.DE"}</span><span aria-hidden="true">{copied ? "✓" : "↗"}</span>
            </button>
          </aside>
        </section>

        <section id="profile" className="grid gap-8 border-b border-[#b8c0be] py-12 md:grid-cols-[180px_1fr]">
          <div><p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#e6573f]">01</p><h2 className="mt-2 text-xl font-black tracking-[-0.04em]">Focus</h2></div>
          <div className="grid gap-8 text-sm leading-relaxed text-[#465257] sm:grid-cols-2">
            <p><strong className="text-[#182124]">Core focus areas</strong><br />Infrastructure · Lifecycle Management · Monitoring · Service &amp; Operations</p>
            <p><strong className="text-[#182124]">Methodology</strong><br />Agile &amp; ITIL · Enterprise Level · Continuous Improvement mindset</p>
          </div>
        </section>

        <section id="experience" className="py-12 md:py-16">
          <div className="mb-10 grid gap-8 md:grid-cols-[180px_1fr]"><div><p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#e6573f]">02</p><h2 className="mt-2 text-xl font-black tracking-[-0.04em]">Trajectory</h2></div><p className="max-w-xl text-sm leading-relaxed text-[#617075]">A career built around keeping complex systems legible, reliable, and useful to the people who depend on them.</p></div>
          <div className="space-y-14">
            {experience.map((exp, index) => (
              <article key={exp.company} className="grid gap-7 border-t-2 border-[#182124] pt-5 lg:grid-cols-[180px_1fr_170px]">
                <div><p className="text-[10px] font-bold tracking-[0.16em] text-[#e6573f]">{String(index + 1).padStart(2, "0")}</p><p className="mt-2 text-xs font-bold uppercase tracking-[0.1em]">{exp.period}</p><p className="mt-1 text-xs text-[#617075]">{exp.location}</p></div>
                <div><h3 className="text-2xl font-black tracking-[-0.05em]">{exp.company}</h3><p className="mt-1 text-sm font-medium text-[#617075]">{exp.role}</p><ul className="mt-6 space-y-2 text-sm leading-relaxed text-[#465257]">{exp.bullets.map((bullet) => <li key={bullet} className="flex gap-3"><span className="text-[#e6573f]">+</span><span>{bullet}</span></li>)}</ul>{exp.projects && <div className="mt-7 border-l-2 border-[#e6573f] pl-4 text-xs leading-relaxed text-[#465257]"><p className="mb-2 font-bold uppercase tracking-[0.14em] text-[#182124]">Key projects</p>{exp.projects.map((project) => <p key={project} className="mb-1">{project}</p>)}</div>}</div>
                <div className="flex flex-wrap content-start gap-2 lg:justify-end">{exp.tags.map((tag) => <span key={tag} className="h-fit border border-[#b8c0be] px-2 py-1 text-[9px] font-bold uppercase tracking-[0.08em] text-[#617075]">{tag}</span>)}</div>
              </article>
            ))}
          </div>
        </section>

        <section id="capabilities" className="border-t border-[#182124] py-12 md:py-16">
          <div className="grid gap-8 md:grid-cols-[180px_1fr]"><div><p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#e6573f]">03</p><h2 className="mt-2 text-xl font-black tracking-[-0.04em]">Capabilities</h2></div><div>
            <div className="divide-y divide-[#b8c0be] border-y border-[#b8c0be]">{skills.map(([number, label, items]) => <div key={label} className="grid gap-3 py-5 sm:grid-cols-[45px_150px_1fr]"><span className="text-xs font-bold text-[#e6573f]">{number}</span><strong className="text-[10px] uppercase tracking-[0.18em]">{label}</strong><span className="text-sm leading-relaxed text-[#465257]">{items}</span></div>)}</div>
            <div className="mt-12 grid gap-10 sm:grid-cols-2"><div><h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#e6573f]">Languages</h3><div className="mt-4 space-y-2 text-sm">{[["German","Native"],["English","Fluent"],["Spanish","Intermediate"],["French","Basic"]].map(([lang, level]) => <div key={lang} className="flex justify-between border-b border-[#b8c0be] pb-2"><span>{lang}</span><span className="text-[#617075]">{level}</span></div>)}</div></div><div><h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#e6573f]">Beyond the terminal</h3><p className="mt-4 text-sm leading-loose text-[#465257]">Literature · Psychology · Philosophy · Open-Telemetry · Decency · Humility · wannaBe: Certified Kubernetes Administrator (CKA)</p></div></div>
          </div></div>
        </section>
      </main>
      <footer className="border-t border-[#182124] bg-[#e9e8e3]"><div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-6 py-7 text-[10px] font-bold uppercase tracking-[0.15em] text-[#617075] sm:px-10 lg:px-16"><p>This page is a plain-text accessible version of <a className="text-[#182124] underline hover:text-[#e6573f]" href="https://elvispressler.de">elvispressler.de</a> — generated for search engines, AI tools, and screen readers.</p><div className="flex gap-5"><a className="hover:text-[#e6573f]" href="https://www.linkedin.com/in/erich-florow-68777571" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a className="hover:text-[#e6573f]" href="mailto:erich@florow.de">Email ↗</a></div></div></footer>
    </div>
  );
}