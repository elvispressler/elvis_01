import { useState } from "react";

type Experience = {
  years: string;
  company: string;
  role: string;
  location: string;
  bullets: string[];
  projects?: string[];
  tags: string[];
};

const experience: Experience[] = [
  {
    years: "08.2020 — now",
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
      "K8S Migration — Apps transition to company Kubernetes clusters",
      "Log Orchestration — aiming for zero-downtimes in owned apps; high quality exports/dashboards for reliability, expediency and design",
      "Jira Automation — API-driven automation via Scriptrunner and Groovy",
      "Plans to come — better and faster error-detecting, tuning automated tasks, incident-automation, SOAP to REST transition, open-telemetry",
    ],
    tags: ["Kubernetes", "Splunk", "Jira API", "KnowledgeBase", "Jenkins", "Rancher", "Grafana", "Release Mgmt"],
  },
  {
    years: "10.2016 — 07.2020",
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
    years: "01.1999 — 10.2016",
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
  ["Core Ops", "Linux · Unix · Windows · Kubernetes · Docker · Jenkins · Git · Bash"],
  ["Data & API", "Oracle · PostgreSQL · Progress · SQL · REST APIs"],
  ["Scripting", "Shell Scripting · PowerShell · SQL/PL-SQL · Java · Regex"],
  ["Observability", "Splunk · Elastic · Kibana · Automic (UC4)"],
  ["Governance", "ITIL · BCM · Jira ServiceDesk · iET Solutions · Incident / Change / Release Mgmt · Jira · Confluence · ServiceNow"],
];

export function ExecutiveBrief() {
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
      className="min-h-screen bg-[#f4f1ea] text-[#202a2b] selection:bg-[#d9a441] selection:text-[#202a2b]"
      style={{ fontFamily: "'DM Sans', ui-sans-serif, system-ui, sans-serif" }}
    >
      <div className="mx-auto grid max-w-[1440px] lg:grid-cols-[300px_1fr]">
        <aside className="bg-[#243638] px-7 py-8 text-[#f4f1ea] sm:px-10 lg:min-h-screen lg:px-8 lg:py-12">
          <div className="flex items-start justify-between gap-6 lg:block">
            <div>
              <div className="mb-8 flex h-12 w-12 items-center justify-center border border-[#d9a441] text-lg font-semibold text-[#d9a441]">EF</div>
              <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.27em] text-[#d9a441]">Executive brief / 01</p>
              <h1 className="max-w-[240px] text-4xl font-semibold leading-[0.98] tracking-[-0.05em] sm:text-5xl lg:text-[3.2rem]">Erich<br />Florow</h1>
              <p className="mt-4 max-w-[190px] text-sm leading-6 text-[#c9d0c9]">System &amp; Application Manager</p>
            </div>
            <span className="mt-1 text-right text-[10px] uppercase tracking-[0.22em] text-[#91a29c] lg:hidden">Munich<br />Germany</span>
          </div>

          <div className="mt-10 border-t border-[#54706a] pt-6">
            <p className="mb-4 text-[10px] uppercase tracking-[0.22em] text-[#91a29c]">Contact</p>
            <button onClick={handleCopy} className="group flex w-full items-center justify-between border-b border-[#54706a] pb-3 text-left text-sm text-[#f4f1ea] outline-none transition-colors hover:text-[#d9a441] focus-visible:ring-2 focus-visible:ring-[#d9a441]">
              <span>{copied ? "Email copied" : "erich@florow.de"}</span>
              <span aria-live="polite" className="text-[10px] uppercase tracking-widest text-[#d9a441]">{copied ? "✓" : "copy"}</span>
            </button>
            <a className="mt-4 block text-sm text-[#c9d0c9] transition-colors hover:text-[#d9a441] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#d9a441]" href="https://www.linkedin.com/in/erich-florow-68777571" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a className="mt-3 block text-sm text-[#c9d0c9] transition-colors hover:text-[#d9a441] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#d9a441]" href="https://elvispressler.de" target="_blank" rel="noopener noreferrer">elvispressler.de ↗</a>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-7 border-t border-[#54706a] pt-6">
            {[["20+", "years in IT"], ["3", "core sectors"], ["24/7", "service operations"], ["5", "person team led"]].map(([value, label]) => (
              <div key={label}><div className="text-2xl font-semibold tracking-[-0.04em] text-[#d9a441]">{value}</div><div className="mt-1 text-[10px] uppercase leading-4 tracking-[0.1em] text-[#91a29c]">{label}</div></div>
            ))}
          </div>

          <div className="mt-10 border-t border-[#54706a] pt-6">
            <p className="mb-4 text-[10px] uppercase tracking-[0.22em] text-[#91a29c]">Languages</p>
            <div className="space-y-3 text-sm">
              {[["German", "Native"], ["English", "Fluent"], ["Spanish", "Intermediate"], ["French", "Basic"]].map(([lang, level]) => (
                <div className="flex justify-between border-b border-[#54706a]/70 pb-2" key={lang}><span>{lang}</span><span className="text-[#91a29c]">{level}</span></div>
              ))}
            </div>
          </div>
          <p className="mt-12 hidden text-[10px] uppercase tracking-[0.18em] text-[#91a29c] lg:block">IT Infrastructure<br />Munich, DE</p>
        </aside>

        <main className="px-6 py-9 sm:px-10 sm:py-12 lg:px-16 lg:py-16 xl:px-20">
          <section className="border-b border-[#b7b2a7] pb-10">
            <div className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#b07b14]"><span className="h-px w-8 bg-[#d9a441]" />02 / Profile</div>
            <div className="mt-6 grid gap-8 xl:grid-cols-[1fr_250px]">
              <div>
                <h2 className="max-w-3xl text-3xl font-medium leading-tight tracking-[-0.04em] sm:text-4xl">Infrastructure that stays useful<br className="hidden sm:block" /> when the stakes get high.</h2>
                <p className="mt-6 max-w-3xl text-base leading-7 text-[#4b5755]">Reliable and experienced IT administrator and application lifecycle manager with over 20 years of professional experience in IT operations, system integration, and ITSM service management. I serve as a translator between technical teams and customers: I turn complex technical realities into clear, practical solutions, while translating business needs into actionable guidance for engineers. High level of expertise in managing business-critical IT infrastructures, migrations, and release/change management. Excellent communication and organizational skills, highly motivated, with a strong team spirit and the ability to independently handle complex tasks.</p>
              </div>
              <div className="border-l-2 border-[#d9a441] pl-5 text-sm leading-6 text-[#4b5755]"><p className="font-semibold text-[#202a2b]">Core focus</p><p className="mt-2">Infrastructure · Lifecycle Management · Monitoring · Service &amp; Operations</p><p className="mt-5 font-semibold text-[#202a2b]">Methodology</p><p className="mt-2">Agile &amp; ITIL · Enterprise Level · Continuous Improvement mindset</p></div>
            </div>
          </section>

          <section className="py-10">
            <div className="mb-7 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#b07b14]"><span className="h-px w-8 bg-[#d9a441]" />03 / Experience</div>
            <div className="space-y-5">
              {experience.map((exp, index) => (
                <article className="grid gap-5 border border-[#d7d2c8] bg-[#f8f6f1] p-5 shadow-[0_8px_24px_rgba(32,42,43,0.04)] sm:p-6 lg:grid-cols-[145px_1fr] lg:p-7" key={exp.company}>
                  <div><p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#b07b14]">{exp.years}</p><p className="mt-2 text-xs leading-5 text-[#687370]">{exp.location}</p><div className="mt-5 hidden h-7 w-7 items-center justify-center border border-[#d9a441] text-xs text-[#b07b14] lg:flex">{String(index + 1).padStart(2, "0")}</div></div>
                  <div className="border-l-2 border-[#d9a441] pl-5">
                    <h3 className="text-xl font-semibold tracking-[-0.025em]">{exp.company}</h3><p className="mt-1 text-sm text-[#687370]">{exp.role}</p>
                    <ul className="mt-5 grid gap-x-6 gap-y-2 text-sm leading-5 text-[#4b5755] md:grid-cols-2">{exp.bullets.map((bullet) => <li className="flex gap-2" key={bullet}><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#d9a441]" />{bullet}</li>)}</ul>
                    {exp.projects && <div className="mt-5 border-t border-[#d7d2c8] pt-4"><p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#b07b14]">Key projects</p><ul className="mt-2 grid gap-x-6 gap-y-2 text-xs leading-5 text-[#687370] md:grid-cols-2">{exp.projects.map((project) => <li key={project}>{project}</li>)}</ul></div>}
                    <div className="mt-5 flex flex-wrap gap-2">{exp.tags.map((tag) => <span className="border border-[#c4c9c1] px-2 py-1 text-[10px] uppercase tracking-[0.08em] text-[#687370]" key={tag}>{tag}</span>)}</div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="border-t border-[#b7b2a7] py-10">
            <div className="mb-7 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#b07b14]"><span className="h-px w-8 bg-[#d9a441]" />04 / Technical skills</div>
            <div className="grid gap-x-10 gap-y-5 sm:grid-cols-2">{skills.map(([label, items]) => <div className="border-t-2 border-[#243638] pt-3" key={label}><p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#b07b14]">{label}</p><p className="mt-2 text-sm leading-6 text-[#4b5755]">{items}</p></div>)}</div>
          </section>

          <section className="grid gap-8 border-t border-[#b7b2a7] py-8 md:grid-cols-[1fr_1.5fr]">
            <div><p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#b07b14]">05 / Beyond the terminal</p><p className="mt-4 text-sm leading-6 text-[#4b5755]">Literature · Psychology · Philosophy · Open-Telemetry · Decency · Humility</p></div>
            <div className="border-l-2 border-[#d9a441] pl-5"><p className="text-[10px] uppercase tracking-[0.18em] text-[#687370]">Current ambition</p><p className="mt-2 text-lg leading-7 tracking-[-0.02em]">wannaBe: Certified Kubernetes Administrator <span className="text-[#b07b14]">(CKA)</span></p></div>
          </section>
          <footer className="flex flex-wrap items-center justify-between gap-4 border-t-2 border-[#243638] pt-5 text-[10px] uppercase tracking-[0.16em] text-[#687370]"><span>Accessible profile · elvispressler.de</span><a className="text-[#b07b14] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#d9a441]" href="mailto:erich@florow.de">Start a conversation →</a></footer>
        </main>
      </div>
    </div>
  );
}

export default ExecutiveBrief;