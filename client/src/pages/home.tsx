import { ScrollBackground } from "@/components/ScrollBackground";
import { useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { ArrowDown, ArrowUp, Terminal, Cpu, Database, Globe, Code2, Briefcase, Zap, Shield, BarChart3, Users, Check } from "lucide-react";

export default function Home() {
  const { scrollY } = useScroll();
  const [copied, setCopied] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const centerFocusViewport = { once: false, margin: "-33% 0px -33% 0px" };
  const centerFocusTransition = { duration: 0.55, ease: "easeOut" as const };
  const focusRailOpacity = useTransform(scrollY, [0, 180, 600], [0, 0.16, 0.08]);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setShowScrollTop(latest > 500);
  });
  
  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText("erich@florow.de");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  
  // Scroll animations for hero section
  const pillBg = useTransform(scrollY, [0, 150], ["rgba(255, 255, 255, 0.05)", "rgba(255, 0, 128, 0.1)"]);
  const pillBorder = useTransform(scrollY, [0, 150], ["rgba(255, 255, 255, 0.2)", "rgba(255, 0, 128, 0.5)"]);
  const textColor = useTransform(scrollY, [0, 150], ["rgba(255, 255, 255, 0.5)", "rgba(255, 0, 128, 1)"]);
  
  const nameScale = useTransform(scrollY, [0, 300], [1, 0.75]);

  const skills = [
    { category: "Core Ops", items: ["Linux", "Unix", "Windows", "Kubernetes", "Docker", "Jenkins", "Git", "Bash"] },
    { category: "Data & API", items: ["Oracle", "PostgreSQL", "Progress", "SQL", "REST-APIs"] },
    { category: "Scripting", items: ["Shell-Scripting", "PowerShell", "SQL/PL-SQL", "JAVA", "Regex"] },
    { category: "Observability", items: ["Splunk", "Elastic", "Kibana", "Automic (UC4)"] },
    { category: "Governance", items: ["ITIL", "BCM", "Jira-ServiceDesk", "iET Solutions", "Incident/Change/Release Mgmt", "Jira", "Confluence", "ServiceNow"] }
  ];

  const experience = [
    {
      company: "WWK Versicherungen",
      role: "System- & Application Manager",
      period: "08/2020 – Present",
      details: [
        "Release- and Changemanagement for central insurance systems",
        "Infrastructure migration from VM-based deployments to Kubernetes clusters",
        "KickOff central log-host",
        "workflow design Jira-API, scriptrunner, groovy",
        "decision-proofs for log host on ELK or Splunk, dashboarding - alertdesigns - data-extractions",
        "Documentation"
      ],
      tags: ["Kubernetes", "Splunk", "Jira API", "KnowledgeBase", "Jenkins", "Rancher", "Grafana", "Release Mgmt"]
    },
    {
      company: "Gefasoft GmbH",
      role: "IT Service Manager",
      period: "10/2016 – 07/2020",
      details: [
        "Optimized global IT services for Automotive leaders: BMW, AUDI, VW, and MAN.",
        "Managed 24/7 emergency operations across international time zones.",
        "Full lifecycle ITIL management: Change projects, 2nd & 3rd level support.",
        "Established sustainable KPI and SLA improvement processes.",
        "Served as Scrum Master for cross-functional service teams.",
        "RCA"
      ],
      tags: ["ITIL", "SLA Mgmt", "Global Support", "Scrum"]
    },
    {
      company: "Accor Hotels, Central Europe",
      role: "Teamlead Hotel Systems / IT Applications",
      period: "01/1999 – 10/2016",
      details: [
        "Directed a 5-person team managing IT operations across Germany, Austria, and Eastern Europe.",
        "Orchestrated complex IT rollouts and transitions for new hotel locations.",
        "Standardized group-wide IT processes and ISO-compliant documentation.",
        "Managed critical interfaces with international partners like T-Systems, Oracle, and Amadeus.",
        "Led the IT re-integration and standardization of franchise partners."
      ],
      tags: ["Team Lead", "International Rollouts", "Standardization", "ISO"]
    }
  ];

  return (
    <div className="min-h-screen font-sans text-white selection:bg-white/20 overflow-x-hidden">
      <ScrollBackground />

      {/* Full-viewport focus rail for the center-third scroll interaction */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-1/3 z-[1] h-1/3 border-y border-[#ff0080]/20 bg-gradient-to-b from-transparent via-[#ff0080]/[0.08] to-transparent"
        style={{ opacity: focusRailOpacity }}
      >
        <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-[#ff0080]/40 to-transparent" />
      </motion.div>
      
      {/* Hero Section */}
      <section className="h-screen flex flex-col items-center justify-center relative z-[2] p-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-center z-10 w-full flex flex-col items-center gap-16 md:gap-24"
        >
          <motion.div 
            style={{ 
              backgroundColor: pillBg,
              borderColor: pillBorder
            }}
            className="inline-block px-3 py-1 border rounded-full"
          >
            <motion.span 
              style={{ color: textColor }}
              className="text-[10px] uppercase tracking-[0.4em] font-display block"
            >
              Infrastructure | LifeCycle-Management | Monitoring | Service & Operations
            </motion.span>
          </motion.div>
          <motion.h1 
            style={{ scale: nameScale }}
            className="font-display text-6xl md:text-9xl font-black uppercase tracking-[0.15em] drop-shadow-[0_0_20px_rgba(255,255,255,0.2)] text-transparent bg-clip-text bg-gradient-to-b from-white to-white/30 transform-origin-center whitespace-nowrap"
          >
            Erich Florow
          </motion.h1>
          <p className="text-sm md:text-base text-white/60 max-w-2xl mx-auto font-light tracking-[0.3em] italic leading-relaxed">
            "Find what you love and let it kill you."
          </p>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-white/50"
        >
          <span className="text-[10px] uppercase tracking-[0.5em]">Scan Data</span>
          <ArrowDown className="w-4 h-4 animate-bounce" />
        </motion.div>
      </section>

      {/* Main Content */}
      <main className="relative z-[2] max-w-6xl mx-auto px-6 pb-32 space-y-40">
        
        {/* Core Capabilities */}
        <section className="pt-20 space-y-20 relative">
          <div className="absolute inset-x-0 -top-8 z-10 flex max-w-full flex-wrap justify-center gap-2 px-2">
            <a
              href="/resume.html"
              className="inline-flex h-10 items-center justify-center rounded-full border border-white/20 bg-white/5 px-4 text-[10px] uppercase tracking-[0.3em] text-white/70 backdrop-blur-md transition-all duration-300 hover:border-[#ff0080]/50 hover:bg-[#ff0080]/10 hover:text-[#ff0080] whitespace-nowrap"
            >
              Read Resume
            </a>
            <button 
              onClick={handleCopyEmail}
              className="inline-flex h-10 items-center gap-3 rounded-full border border-white/20 bg-white/5 px-4 text-white/80 backdrop-blur-md transition-all duration-300 hover:bg-white/10 hover:text-white group relative overflow-hidden md:px-6"
            >
              <AnimatePresence mode="wait">
                {copied ? (
                  <motion.div
                    key="copied"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex items-center gap-2 text-[#ff0080]"
                  >
                    <span className="text-[10px] uppercase tracking-[0.3em] font-display font-semibold">Address Copied</span>
                    <Check className="w-4 h-4" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="copy"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex items-center gap-2"
                  >
                    <span className="text-[10px] uppercase tracking-[0.3em] font-display font-semibold">Initiate Handshake</span>
                    <Terminal className="w-4 h-4 group-hover:text-[#ff0080] transition-colors" />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { icon: <Zap className="w-4 h-4" />, label: "Response", text: "20+ Years Excellence" },
              { icon: <Shield className="w-4 h-4" />, label: "Security", text: "Enterprise Ready" },
              { icon: <BarChart3 className="w-4 h-4" />, label: "Efficiency", text: "SLA Optimized" },
              { icon: <Users className="w-4 h-4" />, label: "Leadership", text: "Cross-Functional" },
            ].map((box, i) => (
              <div key={i} className="p-6 border border-white/10 bg-white/[0.03] rounded-lg space-y-3 hover:bg-white/[0.05] transition-colors">
                <div className="text-white/60">{box.icon}</div>
                <div>
                  <div className="text-[9px] uppercase tracking-widest text-white/60 mb-1">{box.label}</div>
                  <div className="text-xs font-display uppercase tracking-wider text-white/90">{box.text}</div>
                </div>
              </div>
            ))}
          </div>

            <div className="grid md:grid-cols-2 gap-16">
              <div className="space-y-6">
                <motion.h2
                  whileInView={{ color: "#ff0080", textShadow: "0 0 14px rgba(255, 0, 128, 0.18)" }}
                  transition={centerFocusTransition}
                  viewport={centerFocusViewport}
                  className="font-display text-3xl uppercase tracking-widest text-white/90 transition-colors duration-500"
                >
                  Professional Profile
                </motion.h2>
                <motion.p
                  whileInView={{ color: "#ff0080" }}
                  transition={centerFocusTransition}
                  viewport={centerFocusViewport}
                  className="text-white/80 font-light leading-relaxed text-lg transition-colors duration-500"
                >
                  Reliable and experienced IT administrator and app lifecycle-Manager with over 20 years of professional experience in IT operations, system integration and ITSM service management. I serve as a translator between technical teams and customers: I turn complex technical realities into clear, practical solutions, while translating business needs into actionable guidance for engineers. High level of expertise in managing business-critical IT infrastructures, migrations, and release/change management. Excellent communication and organizational skills, highly motivated, with a strong team spirit and the ability to independently handle complex tasks.
                </motion.p>
              </div>
              <div className="grid grid-cols-2 gap-8">
                {skills.map((skill, i) => (
                  <div key={i} className="space-y-4 group/skill">
                    <h3 className="text-[10px] uppercase tracking-[0.4em] text-white/60 border-b border-white/10 pb-2 group-hover/skill:text-[#ff0080] group-hover/skill:border-[#ff0080]/50 transition-all duration-300">
                      {skill.category}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {skill.items.map((item, j) => (
                        <span
                          key={j}
                          className="px-2 py-1 text-[10px] font-mono border border-white/10 bg-white/[0.03] text-white/60 hover:border-[#ff0080]/50 hover:bg-[#ff0080]/10 hover:text-[#ff0080] transition-all duration-300 rounded-sm cursor-default"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
        </section>

        {/* Professional Trajectory */}
        <section className="space-y-20">
          <div className="flex items-center gap-6">
            <h2 className="font-display text-4xl uppercase tracking-[0.4em] text-white/90">Trajectory</h2>
            <div className="h-[1px] flex-1 bg-gradient-to-r from-white/20 to-transparent" />
          </div>

          <div className="space-y-32">
            {experience.map((exp, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="group grid md:grid-cols-12 gap-8 md:gap-12"
              >
                <div className="md:col-span-4 space-y-4 md:border-r md:border-white/5 md:pr-8">
                  <motion.span
                    whileInView={{ color: "#ff0080" }}
                    transition={centerFocusTransition}
                    viewport={centerFocusViewport}
                    className="text-[10px] font-mono text-white/60 uppercase tracking-[0.4em] block"
                  >
                    {exp.period}
                  </motion.span>
                  <motion.h3
                    whileInView={{ color: "#ff0080", textShadow: "0 0 14px rgba(255, 0, 128, 0.22)" }}
                    transition={centerFocusTransition}
                    viewport={centerFocusViewport}
                    className="text-2xl font-display uppercase tracking-widest text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-[#ff0080] transition-all duration-500 break-words"
                  >
                    {exp.company}
                  </motion.h3>
                  <motion.div
                    whileInView={{ color: "#ff0080" }}
                    transition={centerFocusTransition}
                    viewport={centerFocusViewport}
                    className="text-xs font-mono text-white/60 uppercase tracking-widest leading-relaxed"
                  >
                    {exp.role}
                  </motion.div>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {exp.tags.map((tag, j) => (
                      <motion.span
                        key={j}
                        whileInView={{
                          color: "#ff0080",
                          borderColor: "rgba(255, 0, 128, 0.6)",
                          backgroundColor: "rgba(255, 0, 128, 0.1)",
                          boxShadow: "0 0 12px rgba(255, 0, 128, 0.12)"
                        }}
                        transition={centerFocusTransition}
                        viewport={centerFocusViewport}
                        className="text-[11px] uppercase tracking-widest px-3 py-1 border border-white/30 bg-white/10 text-white/80 hover:border-[#ff0080]/60 hover:bg-[#ff0080]/10 hover:text-[#ff0080] transition-all duration-300 cursor-default"
                      >
                        {tag}
                      </motion.span>
                    ))}
                  </div>
                </div>
                
                <div className="md:col-span-8 space-y-8">
                  <div className="p-8 border border-white/10 bg-white/[0.02] group-hover:bg-white/[0.04] transition-colors rounded-2xl space-y-6">
                    <ul className="space-y-4">
                      {exp.details.map((detail, k) => (
                        <li key={k} className="flex gap-4 text-white/70 font-light leading-relaxed">
                          <span className="text-white/60 mt-1.5">—</span>
                          <span className="text-sm md:text-base">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {exp.company === "WWK Versicherungen" && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {[
                        { title: "K8S Migration", impact: "apps-transition to company-clusters", icon: <Cpu className="w-4 h-4" /> },
                        { title: "Log Orchestration", impact: "aiming zero-downtimes in owned apps - high quality exports/dashboards concerning reliability, expediency and design", icon: <BarChart3 className="w-4 h-4" /> },
                        { title: "Jira Automation", impact: "commited to make it easier - API - script-runner - groovy", icon: <Zap className="w-4 h-4" /> },
                        { title: "PLANS TO COME", impact: "better and faster error-detecting, tuning automated tasks, incident-automation, SOAP to REST transition, open-telemetry", icon: <Zap className="w-4 h-4" /> }
                      ].map((project, idx) => (
                        <div key={idx} className="p-4 border border-white/5 bg-white/[0.01] rounded-xl hover:border-[#ff0080]/30 hover:bg-[#ff0080]/5 transition-all duration-500 group/project">
                          <div className="flex items-center gap-3 mb-2">
                            <div className="text-white/50 group-hover/project:text-[#ff0080] transition-colors">{project.icon}</div>
                            <div className="text-[10px] uppercase tracking-[0.2em] font-display text-white/60 group-hover/project:text-white/80">{project.title}</div>
                          </div>
                          <p className="text-xs text-white/60 group-hover/project:text-white/60 font-light leading-relaxed">{project.impact}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {exp.company === "Gefasoft GmbH" && (
                    <div className="space-y-4">
                    </div>
                  )}

                  {exp.company === "Accor Hotels, Central Europe" && (
                    <div className="space-y-4">
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Engineering Stats */}
        <section className="py-20 border-y border-white/5 grid grid-cols-2 md:grid-cols-4 gap-12">
          {[
            { label: "Core Focus", val: "Infrastructure - Lifecycle - Monitoring" },
            { label: "Methodology", val: "Agile & ITIL" },
            { label: "Scale", val: "Enterprise Level" },
            { label: "Mindset", val: "Continuous Improvement" },
          ].map((s, i) => (
            <div key={i} className="text-center space-y-2 group cursor-default">
              <div className="text-lg md:text-xl font-display font-black tracking-tighter text-white/80 group-hover:text-white transition-colors">{s.val}</div>
              <div className="text-[10px] uppercase tracking-[0.4em] text-white/60 group-hover:text-[#ff0080] transition-colors">{s.label}</div>
            </div>
          ))}
        </section>

        {/* Interests & Languages */}
        <section className="py-20 border-b border-white/5 overflow-hidden">
          <div className="space-y-16">
            
            {/* Languages */}
            <div className="w-full rounded-2xl border-y border-white/10 bg-black/10 px-2 py-12 text-center sm:px-4 md:px-8 lg:px-12">
              <div className="mx-auto w-full max-w-6xl space-y-10">
                <div className="flex items-center justify-center gap-4 md:gap-6">
                  <span className="h-px w-12 bg-gradient-to-r from-transparent to-white/30 md:w-24" />
                  <h2 className="font-display text-sm uppercase tracking-[0.38em] text-white/85 md:text-base">
                    Language Modules
                  </h2>
                  <span className="h-px w-12 bg-gradient-to-l from-transparent to-white/30 md:w-24" />
                </div>
                <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4 md:gap-6">
                  {[
                    { lang: "German", level: "Native", code: "DE" },
                    { lang: "English", level: "Fluent", code: "EN" },
                    { lang: "Spanish", level: "Intermediate", code: "ES" },
                    { lang: "French", level: "Basic", code: "FR" }
                  ].map((l, i) => (
                    <div key={i} className="group flex min-h-32 min-w-0 flex-col items-center justify-center gap-3 rounded-xl border border-white/10 bg-white/[0.025] px-2 py-5 transition-all duration-300 hover:border-[#ff0080]/40 hover:bg-[#ff0080]/[0.06] sm:px-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.02] transition-all duration-300 group-hover:border-[#ff0080]/50 group-hover:bg-[#ff0080]/10">
                        <span className="text-xs font-mono text-white/40 group-hover:text-[#ff0080]">{l.code}</span>
                      </div>
                      <div className="min-w-0 text-center">
                        <div className="truncate text-[11px] font-semibold uppercase tracking-[0.12em] text-white/95 transition-colors group-hover:text-white sm:tracking-widest">{l.lang}</div>
                        <div className="text-[9px] font-medium uppercase tracking-[0.15em] text-white/60 sm:tracking-[0.2em]">{l.level}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Interests */}
            <div className="text-center space-y-8">
              <h2 className="text-[10px] uppercase tracking-[0.5em] text-white/60">Beyond the Terminal</h2>
              <div className="flex justify-center items-center gap-4 md:gap-8 flex-wrap">
                {[
                  "literature",
                  "psychology",
                  "philosophy",
                  "open-telemetry",
                  "decency",
                  "humility",
                  "wannaBe: Certified Kubernetes Administrator (CKA)"
                ].map((interest, i, arr) => (
                  <div key={i} className="flex items-center gap-4 md:gap-8">
                    <span className="text-[10px] sm:text-sm md:text-lg font-display tracking-[0.1em] sm:tracking-[0.2em] lowercase text-white/60 hover:text-white hover:drop-shadow-[0_0_10px_rgba(255,0,128,0.5)] cursor-default transition-all duration-300">
                      {interest}
                    </span>
                    {i < arr.length - 1 && (
                      <span className="text-white/20 text-[10px] sm:text-sm md:text-lg">•</span>
                    )}
                  </div>
                ))}
              </div>
            </div>

          </div>
        </section>

        {/* Contact System */}
        <section className="pt-20 text-center space-y-16">
          <div className="space-y-4">
            <h2 className="font-display text-5xl md:text-7xl uppercase tracking-[0.3em] opacity-80">Connect_</h2>
            <p className="text-xs text-white/60 font-light tracking-[0.4em] uppercase">Turning wine into sweat</p>
          </div>
          <div className="flex flex-col md:flex-row justify-center items-center gap-12">
            <a href={`mailto:erich@florow.de`} className="group space-y-2">
              <div className="text-[10px] uppercase tracking-[0.3em] text-white/60 group-hover:text-[#ff0080]/80 transition-colors">Direct Terminal</div>
              <div className="text-lg font-mono text-white/60 border-b border-white/10 group-hover:border-[#ff0080]/50 group-hover:text-[#ff0080] transition-all">erich@florow.de</div>
            </a>
            <a href="https://www.linkedin.com/in/erich-florow-68777571" target="_blank" rel="noopener noreferrer" className="group space-y-2">
              <div className="text-[10px] uppercase tracking-[0.3em] text-white/60 group-hover:text-[#ff0080]/80 transition-colors">Professional Network</div>
              <div className="text-lg font-mono text-white/60 border-b border-white/10 group-hover:border-[#ff0080]/50 group-hover:text-[#ff0080] transition-all flex items-center gap-2">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                LinkedIn
              </div>
            </a>
          </div>
        </section>

      </main>

      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.25 }}
            onClick={handleScrollToTop}
            aria-label="Scroll to top"
            title="Scroll to top"
            className="fixed bottom-5 right-5 z-[3] flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/25 text-white/55 shadow-lg shadow-black/20 backdrop-blur-md transition-colors hover:border-[#ff0080]/50 hover:bg-black/40 hover:text-[#ff0080] md:bottom-7 md:right-7"
          >
            <ArrowUp className="h-3.5 w-3.5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
