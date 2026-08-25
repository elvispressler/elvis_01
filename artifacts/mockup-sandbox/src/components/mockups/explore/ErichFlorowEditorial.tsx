import { useState } from "react";

export function ErichFlorowEditorial() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText("erich@florow.de");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const experience = [
    {
      period: "2020 – Present",
      company: "WWK Versicherungen",
      role: "System & Application Manager",
      tags: ["Kubernetes", "Splunk", "Jira API", "Jenkins", "Rancher", "Grafana"],
      bullets: [
        "Release & Change Management for central insurance systems",
        "Infrastructure migration: VM deployments → Kubernetes clusters",
        "Central log-host design: ELK vs. Splunk evaluation, dashboards, alert design",
        "Jira workflow automation via API, Scriptrunner & Groovy",
      ],
    },
    {
      period: "2016 – 2020",
      company: "Gefasoft GmbH",
      role: "IT Service Manager",
      tags: ["ITIL", "SLA Mgmt", "Global Support", "Scrum"],
      bullets: [
        "Global IT services for BMW, AUDI, VW & MAN",
        "24/7 operations across international time zones",
        "Full lifecycle ITIL: Change projects, 2nd & 3rd level support",
        "Scrum Master for cross-functional service teams",
      ],
    },
    {
      period: "1999 – 2016",
      company: "Accor Hotels, Central Europe",
      role: "Teamlead Hotel Systems / IT Applications",
      tags: ["Team Lead", "International Rollouts", "Standardization", "ISO"],
      bullets: [
        "5-person team across Germany, Austria & Eastern Europe",
        "Complex IT rollouts for new hotel locations",
        "ISO-compliant documentation & group-wide process standardisation",
        "Interfaces with T-Systems, Oracle & Amadeus",
      ],
    },
  ];

  const skills = [
    { label: "Core Ops", items: "Linux · Unix · Windows · Kubernetes · Docker · Jenkins · Git · Bash" },
    { label: "Data & API", items: "Oracle · PostgreSQL · Progress · SQL · REST APIs" },
    { label: "Scripting", items: "Shell · PowerShell · SQL/PL-SQL · Java · Regex" },
    { label: "Observability", items: "Splunk · Elastic · Kibana · Automic (UC4)" },
    { label: "Governance", items: "ITIL · BCM · Jira · Confluence · ServiceNow · iET Solutions" },
  ];

  return (
    <div
      style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
      className="min-h-screen bg-[#f5f0e8] text-[#1c1c1c]"
    >
      {/* Masthead */}
      <header className="border-b-4 border-[#1c1c1c] pt-10 pb-6 px-10 md:px-20">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-baseline justify-between flex-wrap gap-4">
            <div>
              <p className="text-[10px] uppercase tracking-[0.35em] text-[#888] mb-1"
                 style={{ fontFamily: "'DM Sans', sans-serif" }}>
                IT Infrastructure · Munich, DE
              </p>
              <h1 className="text-5xl md:text-7xl font-bold leading-none tracking-tight text-[#1c1c1c]">
                Erich<br />Florow
              </h1>
            </div>
            <div className="text-right space-y-1">
              <p className="text-xs text-[#888] uppercase tracking-widest"
                 style={{ fontFamily: "'DM Sans', sans-serif" }}>
                20+ Years · Enterprise Level
              </p>
              <p className="text-xs text-[#888] uppercase tracking-widest"
                 style={{ fontFamily: "'DM Sans', sans-serif" }}>
                Agile & ITIL · Continuous Improvement
              </p>
              <button
                onClick={handleCopy}
                className="mt-3 inline-block text-xs uppercase tracking-widest border border-[#e05a2b] text-[#e05a2b] px-4 py-2 hover:bg-[#e05a2b] hover:text-white transition-colors"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                {copied ? "✓ Copied" : "erich@florow.de"}
              </button>
            </div>
          </div>

          {/* Tagline rule */}
          <div className="mt-6 flex items-center gap-4">
            <div className="h-px flex-1 bg-[#1c1c1c]/20" />
            <p className="text-xs italic text-[#888] tracking-wide">
              "Find what you love and let it kill you."
            </p>
            <div className="h-px flex-1 bg-[#1c1c1c]/20" />
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-10 md:px-20 py-12 space-y-16">

        {/* Profile blurb */}
        <section className="grid md:grid-cols-3 gap-10 items-start">
          <div className="md:col-span-2">
            <h2 className="text-[10px] uppercase tracking-[0.4em] text-[#888] mb-4 border-b border-[#1c1c1c]/15 pb-2"
                style={{ fontFamily: "'DM Sans', sans-serif" }}>
              Profile
            </h2>
            <p className="text-lg leading-relaxed text-[#2a2a2a]">
              Reliable IT administrator and application lifecycle manager with over 20 years in IT
              operations, system integration, and ITSM service management. I serve as a translator
              between technical teams and customers: I turn complex technical realities into clear,
              practical solutions, while translating business needs into actionable guidance for
              engineers. Deep expertise in
              business-critical infrastructure, migrations, and release/change management.
              Strong communicator, highly motivated, team-first mindset.
            </p>
          </div>
          <div className="space-y-4">
            {[
              { n: "20+", l: "Years Excellence" },
              { n: "3", l: "Industry Sectors" },
              { n: "SLA", l: "Optimised" },
              { n: "K8S", l: "Infrastructure" },
            ].map((s) => (
              <div key={s.n} className="flex items-baseline gap-3 border-b border-[#1c1c1c]/10 pb-2">
                <span className="text-2xl font-bold text-[#e05a2b]">{s.n}</span>
                <span className="text-xs uppercase tracking-widest text-[#888]"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}>{s.l}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Timeline */}
        <section>
          <h2 className="text-[10px] uppercase tracking-[0.4em] text-[#888] mb-8 border-b border-[#1c1c1c]/15 pb-2"
              style={{ fontFamily: "'DM Sans', sans-serif" }}>
            Trajectory
          </h2>
          <div className="space-y-10">
            {experience.map((exp, i) => (
              <div key={i} className="grid md:grid-cols-12 gap-6">
                {/* Left: meta */}
                <div className="md:col-span-3 space-y-1">
                  <p className="text-[10px] uppercase tracking-widest text-[#888]"
                     style={{ fontFamily: "'DM Sans', sans-serif" }}>{exp.period}</p>
                  <h3 className="text-base font-bold leading-snug">{exp.company}</h3>
                  <p className="text-xs text-[#888] italic">{exp.role}</p>
                  <div className="flex flex-wrap gap-1 pt-2">
                    {exp.tags.map((t) => (
                      <span key={t}
                        className="text-[9px] uppercase tracking-wide px-2 py-0.5 bg-[#e05a2b]/10 text-[#e05a2b] border border-[#e05a2b]/30"
                        style={{ fontFamily: "'DM Sans', sans-serif" }}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                {/* Right: bullets */}
                <div className="md:col-span-9 border-l-2 border-[#e05a2b]/30 pl-6">
                  <ul className="space-y-2">
                    {exp.bullets.map((b, j) => (
                      <li key={j} className="flex gap-3 text-sm leading-relaxed text-[#3a3a3a]">
                        <span className="text-[#e05a2b] mt-1 shrink-0">—</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section>
          <h2 className="text-[10px] uppercase tracking-[0.4em] text-[#888] mb-6 border-b border-[#1c1c1c]/15 pb-2"
              style={{ fontFamily: "'DM Sans', sans-serif" }}>
            Technical Skills
          </h2>
          <div className="space-y-3">
            {skills.map((s) => (
              <div key={s.label} className="grid grid-cols-4 gap-4 items-baseline text-sm border-b border-[#1c1c1c]/8 pb-3">
                <span className="text-[10px] uppercase tracking-widest text-[#888]"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}>{s.label}</span>
                <span className="col-span-3 text-[#2a2a2a]">{s.items}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Languages + Interests */}
        <section className="grid md:grid-cols-2 gap-10">
          <div>
            <h2 className="text-[10px] uppercase tracking-[0.4em] text-[#888] mb-4 border-b border-[#1c1c1c]/15 pb-2"
                style={{ fontFamily: "'DM Sans', sans-serif" }}>
              Languages
            </h2>
            <div className="space-y-2">
              {[
                { lang: "German", level: "Native" },
                { lang: "English", level: "Fluent" },
                { lang: "Spanish", level: "Intermediate" },
                { lang: "French", level: "Basic" },
              ].map((l) => (
                <div key={l.lang} className="flex justify-between text-sm border-b border-[#1c1c1c]/8 pb-1">
                  <span className="font-medium">{l.lang}</span>
                  <span className="text-[#888] italic text-xs">{l.level}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-[10px] uppercase tracking-[0.4em] text-[#888] mb-4 border-b border-[#1c1c1c]/15 pb-2"
                style={{ fontFamily: "'DM Sans', sans-serif" }}>
              Beyond the Terminal
            </h2>
            <p className="text-sm leading-relaxed text-[#3a3a3a] italic">
              Literature · Psychology · Philosophy · Open-Telemetry · Decency · Humility · wannaBe: Certified Kubernetes Administrator (CKA)
            </p>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t-2 border-[#1c1c1c] pt-6 flex items-center justify-between flex-wrap gap-4">
          <p className="text-xs text-[#888] uppercase tracking-widest"
             style={{ fontFamily: "'DM Sans', sans-serif" }}>
            elvispressler.de
          </p>
          <a href="https://www.linkedin.com/in/erich-florow-68777571"
             className="text-xs uppercase tracking-widest text-[#e05a2b] hover:underline"
             style={{ fontFamily: "'DM Sans', sans-serif" }}>
            LinkedIn →
          </a>
        </footer>
      </main>
    </div>
  );
}
