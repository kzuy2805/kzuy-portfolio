import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDownRight,
  Cake,
  Check,
  Code2,
  Copy,
  Cpu,
  Github,
  Globe,
  GraduationCap,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  User,
} from 'lucide-react';
import ThreeWaveBg from './components/ThreeWaveBg';
import Navbar from './components/Navbar';
import TypewriterText from './components/TypewriterText';
import InteractiveTerminal from './components/InteractiveTerminal';
import TechShowcase from './components/TechShowcase';
import TiltProjectCard from './components/TiltProjectCard';
import ProjectModal from './components/ProjectModal';
import CommandPalette from './components/CommandPalette';
import { CONTENT, Lang, LocalizedProject, STATIC_INFO } from './data/i18n';

const INFO_ICONS = {
  user: User,
  cake: Cake,
  map: MapPin,
  edu: GraduationCap,
  code: Code2,
  lang: Globe,
};

export default function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const t = CONTENT[lang];
  const displayName = lang === 'vi' ? STATIC_INFO.nameVi : STATIC_INFO.nameEn;
  const displayShortName = lang === 'vi' ? STATIC_INFO.shortNameVi : STATIC_INFO.shortNameEn;
  const selectedProject: LocalizedProject | null =
    t.projects.find((p) => p.id === selectedProjectId) ?? null;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(STATIC_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative min-h-screen text-slate-900">
      {/* Three.js 3D Interactive Wave Ocean */}
      <ThreeWaveBg />

      <Navbar
        lang={lang}
        onSetLang={setLang}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <main className="relative z-10 mx-auto max-w-6xl px-4 pt-28 pb-20 sm:px-6">
        {/* ================= HERO SECTION ================= */}
        <section className="grid items-center gap-12 py-8 lg:grid-cols-12 lg:py-14">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-200/90 bg-white/85 px-4 py-1.5 font-mono text-xs font-semibold text-brand-800 shadow-sm backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-cyan-600" />
              <span>{t.hero.badge}</span>
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.4rem] lg:leading-[1.1]">
              {t.hero.greeting}
              <br />
              <span className="text-gradient">{displayShortName}</span>
            </h1>

            <div className="mt-5 flex flex-wrap items-center gap-2 text-lg font-semibold text-slate-700 sm:text-xl">
              <span>{t.hero.iBuild}</span>
              <TypewriterText key={lang} words={t.hero.typewriter} />
            </div>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600">
              {t.hero.bio}
            </p>

            {/* Primary CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-brand-800 to-cyan-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-cyan-900/20 transition hover:-translate-y-0.5 hover:shadow-xl active:scale-95"
              >
                {t.hero.ctaProjects}
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href={STATIC_INFO.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl border border-slate-200/90 bg-white/95 px-4 py-3.5 text-sm font-semibold text-slate-800 shadow-sm transition hover:-translate-y-0.5 hover:border-cyan-400 hover:text-cyan-700"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-2xl border border-slate-200/90 bg-white/95 px-4 py-3.5 font-mono text-xs font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-cyan-400 hover:text-cyan-700"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-600" />
                    <span className="text-emerald-700">{t.hero.copied}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-cyan-600" />
                    <span>{STATIC_INFO.email}</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>

          {/* Interactive CLI Terminal */}
          <div className="lg:col-span-6">
            <InteractiveTerminal lang={lang} />
          </div>
        </section>

        {/* ================= ABOUT ME — EDITORIAL BENTO GRID ================= */}
        <section id="about" className="scroll-mt-24 py-14">
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Editorial Portrait Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="group relative overflow-hidden rounded-3xl border border-white/90 bg-white p-2 shadow-xl shadow-slate-900/10 lg:col-span-4"
            >
              <div className="relative h-full min-h-[420px] w-full overflow-hidden rounded-2xl">
                <img
                  src="/avatar.jpg"
                  alt={displayName}
                  className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105"
                />
                {/* Soft editorial gradient overlay */}
                <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-slate-950/90 via-slate-900/45 to-transparent" />

                {/* Top Floating Domain Tag */}
                <div className="absolute top-3.5 left-3.5 rounded-full border border-white/25 bg-slate-950/45 px-3 py-1 font-mono text-[11px] font-semibold text-white backdrop-blur-md">
                  @{STATIC_INFO.handle}
                </div>

                {/* Bottom Glass Nameplate & Socials */}
                <div className="absolute inset-x-3.5 bottom-3.5 rounded-2xl border border-white/20 bg-white/15 p-4 text-white backdrop-blur-md">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-base font-extrabold leading-tight">
                        {displayName}
                      </div>
                      <div className="mt-0.5 text-xs font-medium text-cyan-200">
                        {t.about.portraitRole}
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <a
                        href={STATIC_INFO.github}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="GitHub"
                        className="rounded-lg bg-white/15 p-1.5 text-white transition hover:bg-white/30"
                      >
                        <Github className="h-3.5 w-3.5" />
                      </a>
                      <a
                        href={STATIC_INFO.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="LinkedIn"
                        className="rounded-lg bg-white/15 p-1.5 text-white transition hover:bg-white/30"
                      >
                        <Linkedin className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                  <div className="mt-2.5 flex items-center gap-1.5 font-mono text-[11px] text-slate-200">
                    <MapPin className="h-3.5 w-3.5 text-cyan-300" />
                    <span>{t.about.portraitLocation}</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Personal Info Card + 2 Engineering Focus Cards */}
            <div className="flex flex-col gap-6 lg:col-span-8">
              {/* Personal Info & Bio Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.06 }}
                className="glass-card rounded-3xl p-6 sm:p-7"
              >
                <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-cyan-200 bg-cyan-50 px-3 py-1 font-mono text-xs font-semibold text-cyan-800">
                  <User className="h-3.5 w-3.5 text-cyan-600" />
                  {t.about.badge}
                </div>
                <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                  {t.about.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {t.about.intro}
                </p>

                {/* 2x3 Personal Details Grid (DOB, Hometown, University...) */}
                <div className="mt-5 grid gap-3 sm:grid-cols-2 md:grid-cols-3">
                  {t.about.infoItems.map((item) => {
                    const Icon = INFO_ICONS[item.iconKey];
                    return (
                      <div
                        key={item.label}
                        className="flex items-start gap-3 rounded-2xl border border-slate-200/80 bg-white/90 p-3.5 transition hover:border-cyan-300"
                      >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cyan-50 text-cyan-700">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                            {item.label}
                          </div>
                          <div className="mt-0.5 text-xs font-bold text-slate-900">
                            {item.value}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Graduation Thesis Highlight */}
                <div className="mt-4 rounded-2xl border border-indigo-100 bg-indigo-50/60 px-4 py-3 text-xs leading-relaxed text-slate-700">
                  <strong className="font-bold text-indigo-800">
                    {t.about.thesisLabel}
                  </strong>{' '}
                  {t.about.thesisText}
                </div>
              </motion.div>

              {/* 2 Sleek Engineering Focus Cards */}
              <div className="grid gap-5 sm:grid-cols-2">
                {t.about.focusCards.map((card, idx) => (
                  <motion.div
                    key={card.title}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: 0.1 + idx * 0.08 }}
                    whileHover={{ y: -4 }}
                    className="glass-card flex flex-col justify-between rounded-3xl p-5 transition hover:border-cyan-300"
                  >
                    <div>
                      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-800 to-cyan-600 text-white shadow-md shadow-cyan-900/15">
                        {idx === 0 ? (
                          <Layers className="h-5 w-5" />
                        ) : (
                          <Cpu className="h-5 w-5" />
                        )}
                      </div>
                      <h3 className="text-base font-extrabold text-slate-900">
                        {card.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                        {card.desc}
                      </p>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {card.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg bg-slate-100 px-2.5 py-1 font-mono text-[10px] font-semibold text-slate-700"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================= TECHNOLOGIES & TOOLS ================= */}
        <section id="skills" className="scroll-mt-24 py-14">
          <div className="mb-9 text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-200 bg-white/90 px-3.5 py-1 font-mono text-xs font-semibold text-cyan-700 shadow-sm">
              <Code2 className="h-3.5 w-3.5" />
              {t.skills.badge}
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              {t.skills.title}
            </h2>
          </div>

          <TechShowcase lang={lang} />
        </section>

        {/* ================= FEATURED PROJECTS ================= */}
        <section id="projects" className="scroll-mt-24 py-14">
          <div className="mb-9 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-white/90 px-3.5 py-1 font-mono text-xs font-semibold text-indigo-700 shadow-sm">
                <Sparkles className="h-3.5 w-3.5" />
                {t.projectsSection.badge}
              </span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                {t.projectsSection.title}
              </h2>
            </div>
            <p className="font-mono text-xs text-slate-500">{t.projectsSection.hint}</p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {t.projects.map((project, idx) => (
              <TiltProjectCard
                key={project.id}
                project={project}
                inspectLabel={t.projectsSection.inspectBtn}
                index={idx}
                onSelect={(p) => setSelectedProjectId(p.id)}
              />
            ))}
          </div>
        </section>

        {/* ================= CONTACT SECTION ================= */}
        <section id="contact" className="scroll-mt-24 pt-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-800 via-cyan-700 to-indigo-800 p-8 text-white shadow-2xl shadow-cyan-900/20 sm:p-12"
          >
            <div className="pointer-events-none absolute -right-8 -bottom-8 select-none font-mono text-8xl font-black text-white/10">
              &lt;/&gt;
            </div>

            <div className="relative z-10 grid items-center gap-8 md:grid-cols-12">
              <div className="md:col-span-7">
                <span className="inline-block rounded-full bg-white/15 px-3 py-1 font-mono text-xs font-semibold text-cyan-100 backdrop-blur-sm">
                  {t.contact.badge}
                </span>
                <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
                  {t.contact.title}
                </h2>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-cyan-50/90">
                  {t.contact.desc}
                </p>
              </div>

              <div className="space-y-3 md:col-span-5">
                <a
                  href={`mailto:${STATIC_INFO.email}`}
                  className="flex items-center gap-3 rounded-xl bg-white/10 px-4 py-3 text-sm font-semibold backdrop-blur-md transition hover:bg-white/20"
                >
                  <Mail className="h-4 w-4 text-cyan-200" />
                  <span>{STATIC_INFO.email}</span>
                </a>
                <div className="flex items-center gap-3 rounded-xl bg-white/10 px-4 py-3 text-sm font-semibold backdrop-blur-md">
                  <Phone className="h-4 w-4 text-cyan-200" />
                  <span>{STATIC_INFO.phone}</span>
                </div>
                <div className="flex items-center gap-3 rounded-xl bg-white/10 px-4 py-3 text-sm font-semibold backdrop-blur-md">
                  <MapPin className="h-4 w-4 text-cyan-200" />
                  <span>{t.contact.location}</span>
                </div>

                <div className="flex gap-3 pt-1">
                  <a
                    href={STATIC_INFO.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-slate-900 transition hover:bg-cyan-50"
                  >
                    <Github className="h-4 w-4" />
                    GitHub
                  </a>
                  <a
                    href={STATIC_INFO.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-4 py-2.5 text-sm font-bold text-white backdrop-blur-md transition hover:bg-white/20"
                  >
                    <Linkedin className="h-4 w-4" />
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Footer */}
        <footer className="mt-12 text-center font-mono text-xs text-slate-500">
          {t.footer} •{' '}
          <span className="font-semibold text-cyan-700">{STATIC_INFO.handle}</span> © 2026
        </footer>
      </main>

      <ProjectModal
        project={selectedProject}
        lang={lang}
        onClose={() => setSelectedProjectId(null)}
      />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'en' ? 'vi' : 'en'))}
        onCopyEmail={handleCopyEmail}
      />
    </div>
  );
}
