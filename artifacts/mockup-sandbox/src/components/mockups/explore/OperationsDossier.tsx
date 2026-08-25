import { useState } from "react";

const experience = [
  {
    period: "08.2020 — present",
    company: "WWK Versicherungen",
    location: "Munich, Germany",
    role: "System & Application Manager",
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
    location: "Germany",
    role: "IT Service Manager",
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
    location: "Germany, Austria, Eastern Europe",
    role: "Teamlead Hotel Systems / IT Applications",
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

const skillGroups: [string, string[]][] = [
  ["CORE OPS", ["Linux", "Unix", "Windows", "Kubernetes", "Docker", "Jenkins", "Git", "Bash"]],
  ["DATA & API", ["Oracle", "PostgreSQL", "Progress", "SQL", "REST APIs"]],
  ["SCRIPTING", ["Shell Scripting", "PowerShell", "SQL/PL-SQL", "Java", "Regex"]],
  ["OBSERVABILITY", ["Splunk", "Elastic", "Kibana", "Automic (UC4)"]],
  ["GOVERNANCE", ["ITIL", "BCM", "Jira ServiceDesk", "iET Solutions", "Incident / Change / Release Mgmt", "Jira", "Confluence", "ServiceNow"]],
];

export function OperationsDossier() {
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
      className="min-h-screen bg-[#111518] text-[#e6ece9] selection:bg-[#b7e36b] selection:text-[#111518]"
      style={{ fontFamily: "'DM Sans', 'Trebuchet MS', sans-serif" }}
    >
      <header className="border-b border-[#384248] bg-[#151b1f]">
        <div className="mx-auto max-w-[1180px] px-5 py-5 sm:px-9 lg:px-14">
          <div className="flex flex-wrap items-center justify-between gap-4 text-[10px] uppercase tracking-[0.2em] text-[#8b9997]">
            <span><b className="mr-2 text-[#b7e36b]">●</b> Public profile / 2024</span>
            <span>Munich, Germany <span className="mx-2 text-[#536064]">·</span> UTC +01:00</span>
          </div>
          <div className="mt-9 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.32em] text-[#b7e36b]">Operations dossier // 001</p>
              <h1 className="max-w-[760px] text-5xl font-semibold leading-[0.94] tracking-[-0.055em] text-[#f3f7f2] sm:text-7xl lg:text-[6.7rem]">
                Erich Florow
              </h1>
              <p className="mt-5 text-base text-[#aab8b4] sm:text-lg">System &amp; Application Manager <span className="mx-2 text-[#536064]">/</span> 20+ years in service operations</p>
            </div>
            <button
              onClick={handleCopy}
              aria-label="Copy Erich Florow's email address"
              className="group flex w-fit items-center gap-3 border border-[#4d5b5d] bg-[#1b2428] px-4 py-3 text-left text-sm text-[#e6ece9] transition-colors hover:border-[#b7e36b] hover:text-[#b7e36b] focus:outline-none focus:ring-2 focus:ring-[#b7e36b] focus:ring-offset-2 focus:ring-offset-[#151b1f]"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8b9997]">Contact</span>
              <span>{copied ? "Copied to clipboard" : "erich@florow.de"}</span>
              <span aria-hidden="true" className="text-[#b7e36b]">{copied ? "✓" : "↗"}</span>
            </button>
          </div>
          <div className="mt-10 grid grid-cols-2 border-t border-[#384248] pt-4 text-[10px] uppercase tracking-[0.17em] text-[#8b9997] sm:grid-cols-4">
            <span>Profile: active</span><span>Scope: enterprise</span><span>Method: agile + ITIL</span><span className="mt-2 sm:mt-0 sm:text-right">Signal: continuous improvement</span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1180px] px-5 py-12 sm:px-9 lg:px-14 lg:py-20">
        <section className="grid gap-10 border-b border-[#384248] pb-14 lg:grid-cols-[1.5fr_0.8fr]">
          <div>
            <div className="mb-6 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#b7e36b]"><span className="font-mono">01</span><span className="h-px w-8 bg-[#b7e36b]" />Profile</div>
            <p className="max-w-3xl text-xl leading-relaxed tracking-[-0.02em] text-[#d3ddda] sm:text-2xl">
              Reliable and experienced IT administrator and application lifecycle manager with over 20 years of professional experience in IT operations, system integration, and ITSM service management. I serve as a translator between technical teams and customers: I turn complex technical realities into clear, practical solutions, while translating business needs into actionable guidance for engineers. High level of expertise in managing business-critical IT infrastructures, migrations, and release/change management. Excellent communication and organizational skills, highly motivated, with a strong team spirit and the ability to independently handle complex tasks.
            </p>
            <p className="mt-7 font-mono text-xs leading-loose text-[#91a39d]">CORE FOCUS AREAS: Infrastructure · Lifecycle Management · Monitoring · Service &amp; Operations</p>
          </div>
          <aside className="grid grid-cols-2 gap-px self-start border border-[#384248] bg-[#384248]">
            {[["20+", "years experience"], ["03", "industry sectors"], ["24/7", "service coverage"], ["K8S", "migration focus"]].map(([value, label]) => (
              <div key={label} className="bg-[#151b1f] p-5"><div className="text-3xl font-semibold tracking-[-0.05em] text-[#b7e36b]">{value}</div><div className="mt-2 text-[10px] uppercase tracking-[0.15em] text-[#8b9997]">{label}</div></div>
            ))}
          </aside>
        </section>

        <section className="border-b border-[#384248] py-14 lg:py-20">
          <div className="mb-10 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#b7e36b]"><span className="font-mono">02</span><span className="h-px w-8 bg-[#b7e36b]" />Experience log</div>
          <div className="space-y-14">
            {experience.map((exp, index) => (
              <article key={exp.company} className="grid gap-6 lg:grid-cols-[205px_1fr]">
                <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#8b9997]">
                  <div className="text-[#b7e36b]">{exp.period}</div><div className="mt-2 leading-relaxed">{exp.location}</div>
                  <div className="mt-5 inline-flex items-center gap-2 border border-[#384248] px-2 py-1 text-[9px] text-[#687976]"><span className="text-[#b7e36b]">0{index + 1}</span> logged role</div>
                </div>
                <div className="border-l-2 border-[#52615e] pl-5 sm:pl-7">
                  <h2 className="text-2xl font-semibold tracking-[-0.035em] text-[#f3f7f2]">{exp.company}</h2>
                  <p className="mt-1 text-sm text-[#b7e36b]">{exp.role}</p>
                  <ul className="mt-6 grid gap-x-8 gap-y-3 text-sm leading-relaxed text-[#c3cfcb] lg:grid-cols-2">
                    {exp.bullets.map((bullet) => <li key={bullet} className="flex gap-3"><span className="mt-2 h-1 w-1 shrink-0 bg-[#b7e36b]" />{bullet}</li>)}
                  </ul>
                  {exp.projects && <div className="mt-7 border-t border-[#384248] pt-5"><p className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#8b9997]">Key projects</p><ul className="grid gap-2 text-xs leading-relaxed text-[#aab8b4]">{exp.projects.map((project) => <li key={project}><span className="mr-2 text-[#b7e36b]">›</span>{project}</li>)}</ul></div>}
                  <div className="mt-6 flex flex-wrap gap-2">{exp.tags.map((tag) => <span key={tag} className="border border-[#435052] px-2 py-1 font-mono text-[9px] uppercase tracking-[0.07em] text-[#91a39d]">{tag}</span>)}</div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="border-b border-[#384248] py-14 lg:py-20">
          <div className="mb-10 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#b7e36b]"><span className="font-mono">03</span><span className="h-px w-8 bg-[#b7e36b]" />Skills matrix</div>
          <div className="grid gap-px border border-[#384248] bg-[#384248] md:grid-cols-2 lg:grid-cols-5">
            {skillGroups.map(([label, items]) => <div key={label} className="bg-[#151b1f] p-5"><h3 className="font-mono text-[10px] tracking-[0.18em] text-[#b7e36b]">{label}</h3><div className="mt-5 space-y-2 text-sm text-[#c3cfcb]">{items.map((item) => <div key={item} className="border-b border-[#293337] pb-2">{item}</div>)}</div></div>)}
          </div>
        </section>

        <section className="grid gap-12 py-14 sm:grid-cols-2 lg:py-20">
          <div><div className="mb-6 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#b7e36b]"><span className="font-mono">04</span><span className="h-px w-8 bg-[#b7e36b]" />Languages</div><div className="space-y-3">{[["German", "Native"], ["English", "Fluent"], ["Spanish", "Intermediate"], ["French", "Basic"]].map(([lang, level]) => <div key={lang} className="flex items-center justify-between border-b border-[#384248] pb-3 text-sm"><span>{lang}</span><span className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#8b9997]">{level}</span></div>)}</div></div>
          <div><div className="mb-6 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#b7e36b]"><span className="font-mono">05</span><span className="h-px w-8 bg-[#b7e36b]" />Outside the system</div><p className="text-lg leading-relaxed text-[#c3cfcb]">Literature · Psychology · Philosophy · Open-Telemetry · Decency · Humility</p><p className="mt-6 border-l-2 border-[#b7e36b] pl-4 text-sm text-[#aab8b4]">wannaBe: Certified Kubernetes Administrator (CKA)</p></div>
        </section>
      </main>
      <footer className="border-t border-[#384248] bg-[#0d1113]"><div className="mx-auto flex max-w-[1180px] flex-wrap justify-between gap-4 px-5 py-7 font-mono text-[10px] uppercase tracking-[0.13em] text-[#71817d] sm:px-9 lg:px-14"><span>elvispressler.de // accessible profile</span><a className="text-[#b7e36b] hover:underline focus:outline-none focus:ring-2 focus:ring-[#b7e36b]" href="https://www.linkedin.com/in/erich-florow-68777571" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a className="hover:text-[#b7e36b]" href="https://elvispressler.de">Source site ↗</a></div></footer>
    </div>
  );
}