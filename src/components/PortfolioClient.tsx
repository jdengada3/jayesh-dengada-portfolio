"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  PROFILE,
  PILLARS,
  EXPERIENCES,
  CASE_STUDIES,
  SKILLS,
  EDUCATION,
  RECOMMENDATION,
  CaseStudy,
} from "@/data/portfolio";
import { SpotlightCard } from "./SpotlightCard";
import { ArchitectureExplorer } from "./ArchitectureExplorer";
import { CaseStudyModal } from "./CaseStudyModal";
import { CommandPalette } from "./CommandPalette";
import {
  ArrowRight,
  Brain,
  Cloud,
  Command,
  Check,
  Gauge,
  Layers,
  Mail,
  MapPin,
  Menu,
  Moon,
  Phone,
  ShieldCheck,
  Sun,
  Workflow,
  X,
  Briefcase,
  ArrowUpRight,
} from "lucide-react";

function LinkedInIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function GitHubIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
    </svg>
  );
}

const ICON_MAP = {
  brain: Brain,
  shield: ShieldCheck,
  layers: Layers,
  workflow: Workflow,
  cloud: Cloud,
  gauge: Gauge,
};

const SKILL_TABS = [
  { id: "all", label: "All Core" },
  { id: "ai", label: "GenAI & AI" },
  { id: "cloud", label: "Azure & DevOps" },
  { id: "backend", label: ".NET & Backend" },
  { id: "frontend", label: "Frontend & Data" },
] as const;

export function PortfolioClient() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [activeStudy, setActiveStudy] = useState<CaseStudy | null>(null);
  const [skillFilter, setSkillFilter] = useState<(typeof SKILL_TABS)[number]["id"]>("all");
  const [copiedPhone, setCopiedPhone] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    const isLight = document.documentElement.classList.contains("light");
    setTheme(isLight ? "light" : "dark");

    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.classList.toggle("light", next === "light");
    localStorage.setItem("jd-theme", next);
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.phone);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 1800);
    } catch {
      window.location.href = `tel:${PROFILE.phone.replace(/\s+/g, "")}`;
    }
  };

  const filteredSkills =
    skillFilter === "all"
      ? SKILLS
      : SKILLS.filter((s) => s.category === skillFilter);

  return (
    <div className="relative min-h-screen">
      {/* Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed left-0 right-0 top-0 z-50 h-0.5 origin-left bg-gradient-to-r from-sky-400 via-indigo-400 to-emerald-400"
      />

      {/* Ambient Background */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -right-28 -top-32 h-[520px] w-[520px] rounded-full bg-sky-500/15 blur-[130px]" />
        <div className="absolute -left-28 bottom-0 h-[480px] w-[480px] rounded-full bg-indigo-500/15 blur-[130px]" />
        <div className="bg-grid-pattern absolute inset-0 opacity-40" />
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--surface)] backdrop-blur-xl">
        <div className="mx-auto flex h-[72px] w-[min(1180px,92%)] items-center justify-between gap-4">
          <a href="#hero" className="flex items-center gap-2.5 whitespace-nowrap font-bold">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-sky-400 to-indigo-500 font-display text-sm font-extrabold text-white shadow-lg shadow-sky-500/20">
              {PROFILE.initials}
            </span>
            <span className="font-display text-base tracking-tight">{PROFILE.name}</span>
          </a>

          <nav className="hidden items-center gap-7 lg:flex">
            {[
              ["#about", "Philosophy"],
              ["#experience", "Experience"],
              ["#projects", "Systems"],
              ["#skills", "Skills"],
              ["#education", "Credentials"],
              ["#contact", "Contact"],
            ].map(([href, label]) => (
              <a
                key={href}
                href={href}
                className="text-sm font-medium text-[var(--text-muted)] transition hover:text-[var(--accent)]"
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              aria-label="Open command palette"
              className="hidden items-center gap-2 rounded-xl border border-[var(--border)] bg-slate-500/5 px-3 py-1.5 text-xs text-[var(--text-muted)] transition hover:border-[var(--border-hover)] hover:text-[var(--text)] sm:inline-flex cursor-pointer"
            >
              <Command className="h-3.5 w-3.5 text-[var(--accent)]" />
              <span>Quick Menu</span>
              <kbd className="rounded bg-slate-500/15 px-1.5 py-0.5 font-mono-code text-[10px]">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle color theme"
              className="grid h-9 w-9 place-items-center rounded-xl border border-[var(--border)] text-[var(--text)] transition hover:border-[var(--border-hover)] hover:bg-sky-400/10 cursor-pointer"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <a
              href="#contact"
              className="hidden whitespace-nowrap rounded-xl bg-gradient-to-r from-sky-500 to-indigo-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-sky-500/20 transition hover:-translate-y-0.5 sm:inline-flex"
            >
              Let&apos;s Talk
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle mobile menu"
              className="grid h-9 w-9 place-items-center rounded-xl border border-[var(--border)] lg:hidden cursor-pointer"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-[var(--border)] bg-[var(--surface-strong)] px-6 py-4 lg:hidden">
            <div className="flex flex-col gap-3">
              {[
                ["#about", "Philosophy"],
                ["#experience", "Experience"],
                ["#projects", "Systems"],
                ["#skills", "Skills"],
                ["#education", "Credentials"],
                ["#contact", "Contact"],
              ].map(([href, label]) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => setMobileOpen(false)}
                  className="text-sm font-medium text-[var(--text-muted)] hover:text-[var(--accent)]"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      <main className="mx-auto w-[min(1180px,92%)]">
        {/* Hero */}
        <section id="hero" className="py-16 md:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-[1.12fr_0.95fr]">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
            >
              <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-sky-400/30 bg-sky-400/10 px-4 py-1.5 text-xs font-medium text-[var(--accent)]">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                <span>{PROFILE.availability}</span>
              </div>

              <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
                Jayesh{" "}
                <span className="bg-gradient-to-r from-sky-400 via-indigo-400 to-cyan-300 bg-clip-text text-transparent">
                  Dengada
                </span>
              </h1>

              <p className="mt-4 text-base font-semibold text-[var(--text)] sm:text-lg">
                {PROFILE.headline} ·{" "}
                <span className="text-[var(--text-muted)] font-normal">
                  {PROFILE.subheadline}
                </span>
              </p>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--text-muted)]">
                {PROFILE.summary}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/25 transition hover:-translate-y-0.5"
                >
                  <span>Explore Systems &amp; Work</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm font-semibold transition hover:-translate-y-0.5 hover:border-[var(--border-hover)]"
                >
                  <LinkedInIcon className="h-4 w-4 text-[var(--accent)]" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm font-semibold transition hover:-translate-y-0.5 hover:border-[var(--border-hover)]"
                >
                  <GitHubIcon className="h-4 w-4 text-[var(--accent)]" />
                  <span>GitHub</span>
                </a>
              </div>

              <div className="mt-7 flex flex-wrap gap-6 text-sm text-[var(--text-dim)]">
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[var(--accent)]" />
                  {PROFILE.location}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Briefcase className="h-4 w-4 text-[var(--accent)]" />
                  {PROFILE.currentCompany}
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.12 }}
              className="space-y-4"
            >
              <ArchitectureExplorer />

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {PROFILE.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3.5 text-center backdrop-blur-xl"
                  >
                    <div className="font-display text-xl font-extrabold text-[var(--accent)]">
                      {stat.value}
                    </div>
                    <div className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Architectural Philosophy */}
        <section id="about" className="py-16 md:py-20">
          <div className="max-w-2xl mb-10">
            <span className="font-mono-code text-xs uppercase tracking-widest text-[var(--accent)]">
              Architectural Philosophy
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              Beyond the LLM: Engineering the Complete AI Ecosystem
            </h2>
            <p className="mt-3 text-base text-[var(--text-muted)]">{PROFILE.philosophy}</p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {PILLARS.map((pillar, idx) => {
              const Icon = ICON_MAP[pillar.icon];
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                >
                  <SpotlightCard className="h-full p-6">
                    <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-sky-400/10 text-[var(--accent)]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-lg font-bold">{pillar.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                      {pillar.description}
                    </p>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Career Journey */}
        <section id="experience" className="py-16 md:py-20">
          <div className="max-w-2xl mb-10">
            <span className="font-mono-code text-xs uppercase tracking-widest text-[var(--accent)]">
              Career Journey
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              10+ Years of Enterprise &amp; AI Engineering
            </h2>
            <p className="mt-3 text-base text-[var(--text-muted)]">
              From high-throughput document intelligence and healthcare interoperability to cloud-native microservices and enterprise Generative AI platforms.
            </p>
          </div>

          <div className="space-y-5">
            {EXPERIENCES.map((exp, idx) => (
              <motion.div
                key={`${exp.company}-${exp.role}`}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
              >
                <SpotlightCard className="p-6 md:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                    <div>
                      {exp.current && (
                        <span className="mb-2 inline-block rounded-full bg-emerald-500/15 px-3 py-0.5 text-xs font-semibold text-[var(--success)]">
                          Current Role
                        </span>
                      )}
                      <h3 className="font-display text-xl font-bold">{exp.role}</h3>
                      <p className="text-sm font-semibold text-[var(--accent)]">
                        {exp.company} · {exp.type}
                      </p>
                    </div>
                    <div className="text-left sm:text-right text-xs text-[var(--text-muted)] font-mono-code">
                      <div>{exp.dates}</div>
                      <div className="mt-0.5 text-[var(--text-dim)]">{exp.location}</div>
                    </div>
                  </div>

                  <ul className="space-y-2 text-sm text-[var(--text-muted)] mb-5 list-disc pl-5">
                    {exp.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {exp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-sky-400/20 bg-sky-400/10 px-2.5 py-1 font-mono-code text-xs text-[var(--accent)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Featured Systems / Case Studies */}
        <section id="projects" className="py-16 md:py-20">
          <div className="max-w-2xl mb-10">
            <span className="font-mono-code text-xs uppercase tracking-widest text-[var(--accent)]">
              Featured Systems
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              Production Architectures Delivered
            </h2>
            <p className="mt-3 text-base text-[var(--text-muted)]">
              Select any system below to inspect its engineering challenge, solution architecture, and production impact.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {CASE_STUDIES.map((study, idx) => (
              <motion.div
                key={study.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
              >
                <SpotlightCard
                  onClick={() => setActiveStudy(study)}
                  className="group h-full cursor-pointer p-6 md:p-7"
                >
                  <div className="flex items-center justify-between font-mono-code text-xs mb-3">
                    <span className="text-[var(--accent)]">{study.domain}</span>
                    <span className="text-[var(--text-dim)]">{study.year}</span>
                  </div>

                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-xl font-bold group-hover:text-[var(--accent)] transition">
                      {study.title}
                    </h3>
                    <ArrowUpRight className="h-5 w-5 shrink-0 text-[var(--text-dim)] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]" />
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                    {study.tagline}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2 border-t border-[var(--border)] pt-4">
                    {study.impact.map((item) => (
                      <span
                        key={item}
                        className="rounded-md bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-[var(--success)]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Skills Matrix */}
        <section id="skills" className="py-16 md:py-20">
          <div className="max-w-2xl mb-8">
            <span className="font-mono-code text-xs uppercase tracking-widest text-[var(--accent)]">
              Technical Arsenal
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              Skills &amp; Capabilities
            </h2>
          </div>

          <div className="mb-6 flex flex-wrap gap-2">
            {SKILL_TABS.map((tab) => {
              const active = skillFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSkillFilter(tab.id)}
                  className={`relative rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                    active ? "text-white" : "text-[var(--text-muted)] hover:text-[var(--text)]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skillTabPill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-sky-500 to-indigo-500"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap gap-2.5">
            {filteredSkills.map((skill) => (
              <motion.span
                layout
                key={skill.name}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.18 }}
                className={`rounded-xl border px-3.5 py-2 text-sm font-medium bg-[var(--surface)] ${
                  skill.verified
                    ? "border-emerald-400/40 text-[var(--text)]"
                    : "border-[var(--border)] text-[var(--text-muted)]"
                }`}
              >
                {skill.name}
                {skill.verified && (
                  <span className="ml-1.5 text-xs text-[var(--success)]">✓</span>
                )}
              </motion.span>
            ))}
          </div>
          <p className="mt-3 text-xs text-[var(--text-dim)]">
            ✓ Indicates LinkedIn Skill Assessment passed
          </p>
        </section>

        {/* Education & Recommendation */}
        <section id="education" className="py-16 md:py-20">
          <div className="grid gap-6 lg:grid-cols-[0.95fr_1.15fr]">
            <SpotlightCard className="p-7">
              <span className="font-mono-code text-xs uppercase tracking-widest text-[var(--accent)]">
                Education
              </span>
              <h2 className="mt-1.5 font-display text-2xl font-bold mb-6">
                Academic Foundation
              </h2>
              <div className="space-y-5">
                {EDUCATION.map((edu) => (
                  <div key={edu.degree} className="border-l-2 border-[var(--accent)] pl-4">
                    <h3 className="font-display text-base font-bold">{edu.degree}</h3>
                    <p className="text-sm text-[var(--text-muted)]">
                      {edu.school} · {edu.field}
                    </p>
                    <span className="font-mono-code text-xs text-[var(--text-dim)]">
                      {edu.dates}
                    </span>
                  </div>
                ))}
              </div>
            </SpotlightCard>

            <SpotlightCard className="p-7">
              <span className="font-mono-code text-xs uppercase tracking-widest text-[var(--accent)]">
                Recommendation
              </span>
              <h2 className="mt-1.5 font-display text-2xl font-bold mb-5">
                Colleague Endorsement
              </h2>
              <blockquote className="text-base italic leading-relaxed text-[var(--text-muted)]">
                “{RECOMMENDATION.quote}”
              </blockquote>
              <div className="mt-6 flex items-center gap-3.5">
                <div className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-sky-400 to-indigo-500 text-sm font-bold text-white">
                  {RECOMMENDATION.initials}
                </div>
                <div>
                  <div className="text-sm font-bold">{RECOMMENDATION.author}</div>
                  <div className="text-xs text-[var(--text-dim)]">{RECOMMENDATION.context}</div>
                </div>
              </div>
            </SpotlightCard>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-16 md:py-20">
          <SpotlightCard className="p-7 md:p-10">
            <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
              <div>
                <span className="font-mono-code text-xs uppercase tracking-widest text-[var(--accent)]">
                  Get In Touch
                </span>
                <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight">
                  Let&apos;s Architect Your Next AI Platform
                </h2>
                <p className="mt-3 text-base text-[var(--text-muted)]">
                  Available for GenAI Architect, Staff AI Engineer, Lead AI Engineer roles, and enterprise AI &amp; cloud consulting.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {PROFILE.services.map((service) => (
                    <span
                      key={service}
                      className="rounded-lg border border-[var(--border)] px-3 py-1 text-xs text-[var(--text-muted)]"
                    >
                      {service}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center gap-4 rounded-xl border border-[var(--border)] bg-slate-500/5 p-3.5 transition hover:translate-x-1 hover:border-[var(--border-hover)]"
                >
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-sky-400/10 text-[var(--accent)]">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs text-[var(--text-dim)]">Email</div>
                    <div className="text-sm font-semibold">{PROFILE.email}</div>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={handleCopyPhone}
                  className="flex w-full items-center gap-4 rounded-xl border border-[var(--border)] bg-slate-500/5 p-3.5 text-left transition hover:translate-x-1 hover:border-[var(--border-hover)] cursor-pointer"
                >
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-sky-400/10 text-[var(--accent)]">
                    {copiedPhone ? (
                      <Check className="h-5 w-5 text-[var(--success)]" />
                    ) : (
                      <Phone className="h-5 w-5" />
                    )}
                  </div>
                  <div>
                    <div className="text-xs text-[var(--text-dim)]">Phone (Click to copy)</div>
                    <div className="text-sm font-semibold">
                      {copiedPhone ? "Copied to clipboard!" : PROFILE.phone}
                    </div>
                  </div>
                </button>

                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-xl border border-[var(--border)] bg-slate-500/5 p-3.5 transition hover:border-[var(--border-hover)]"
                  >
                    <LinkedInIcon className="h-5 w-5 text-[var(--accent)]" />
                    <span className="text-sm font-semibold">LinkedIn</span>
                  </a>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-xl border border-[var(--border)] bg-slate-500/5 p-3.5 transition hover:border-[var(--border-hover)]"
                  >
                    <GitHubIcon className="h-5 w-5 text-[var(--accent)]" />
                    <span className="text-sm font-semibold">GitHub</span>
                  </a>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </section>
      </main>

      <footer className="border-t border-[var(--border)] py-8">
        <div className="mx-auto flex w-[min(1180px,92%)] flex-wrap items-center justify-between gap-4 text-xs text-[var(--text-dim)]">
          <p>
            © {new Date().getFullYear()} {PROFILE.name}. Built with Next.js &amp; hosted on Cloudflare Pages.
          </p>
          <a href="#hero" className="hover:text-[var(--accent)]">
            Back to top ↑
          </a>
        </div>
      </footer>

      <CaseStudyModal study={activeStudy} onClose={() => setActiveStudy(null)} />
      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        onToggleTheme={toggleTheme}
      />
    </div>
  );
}
