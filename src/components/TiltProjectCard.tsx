import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Github,
  Layers,
  Music2,
  ScanBarcode,
  ShoppingBag,
} from 'lucide-react';
import { LocalizedProject } from '../data/i18n';

interface Props {
  project: LocalizedProject;
  inspectLabel: string;
  onSelect: (project: LocalizedProject) => void;
  index: number;
}

function ProjectVisualHeader({ project }: { project: LocalizedProject }) {
  if (project.id === 'moodify') {
    return (
      <div className="relative flex h-32 items-center justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-cyan-600 via-sky-600 to-blue-700 p-5 text-white">
        <div className="relative z-10">
          <span className="font-mono text-xs font-bold tracking-widest text-cyan-200">
            {project.number} // AUDIO ENGINE
          </span>
          <div className="mt-1 flex items-center gap-2">
            <Music2 className="h-5 w-5 text-cyan-200" />
            <span className="text-lg font-extrabold">{project.title}</span>
          </div>
        </div>
        {/* Animated Audio Equalizer Bars */}
        <div className="relative z-10 flex h-12 items-end gap-1.5">
          {[0.4, 0.9, 0.6, 1, 0.5, 0.85, 0.45].map((h, i) => (
            <motion.span
              key={i}
              animate={{ scaleY: [h, 0.25, h * 0.9, 0.4, h] }}
              transition={{
                duration: 1.4 + i * 0.12,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{ originY: 1 }}
              className="h-full w-1.5 rounded-full bg-white/80"
            />
          ))}
        </div>
        <div className="pointer-events-none absolute -right-6 -bottom-6 h-28 w-28 rounded-full bg-white/15 blur-2xl" />
      </div>
    );
  }

  if (project.id === 'ministore') {
    return (
      <div className="relative flex h-32 items-center justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-brand-800 via-teal-700 to-emerald-700 p-5 text-white">
        <div className="relative z-10">
          <span className="font-mono text-xs font-bold tracking-widest text-emerald-200">
            {project.number} // .NET 8 POS
          </span>
          <div className="mt-1 flex items-center gap-2">
            <ScanBarcode className="h-5 w-5 text-emerald-200" />
            <span className="text-lg font-extrabold">MiniStore</span>
          </div>
        </div>
        {/* Barcode graphic with animated laser sweep */}
        <div className="relative z-10 flex h-12 items-center gap-1 rounded-lg bg-white/15 px-3 py-2 backdrop-blur-sm">
          {[2, 4, 2, 1, 3, 2, 4, 1, 2, 3].map((w, i) => (
            <span
              key={i}
              style={{ width: `${w * 1.5}px` }}
              className="h-7 rounded-[1px] bg-white/85"
            />
          ))}
          <motion.div
            animate={{ y: [-12, 12, -12] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-x-1.5 h-0.5 bg-cyan-300 shadow-[0_0_8px_#67e8f9]"
          />
        </div>
        <div className="pointer-events-none absolute -right-6 -bottom-6 h-28 w-28 rounded-full bg-emerald-300/20 blur-2xl" />
      </div>
    );
  }

  return (
    <div className="relative flex h-32 items-center justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-700 p-5 text-white">
      <div className="relative z-10">
        <span className="font-mono text-xs font-bold tracking-widest text-indigo-200">
          {project.number} // ASP.NET MVC
        </span>
        <div className="mt-1 flex items-center gap-2">
          <ShoppingBag className="h-5 w-5 text-indigo-200" />
          <span className="text-lg font-extrabold">{project.title}</span>
        </div>
      </div>
      {/* Stylized storefront mini UI */}
      <div className="relative z-10 grid grid-cols-2 gap-1.5 rounded-xl bg-white/15 p-2 backdrop-blur-sm">
        <span className="h-4 w-7 rounded bg-white/80" />
        <span className="h-4 w-7 rounded bg-white/50" />
        <span className="h-4 w-7 rounded bg-white/50" />
        <span className="h-4 w-7 rounded bg-cyan-300/90" />
      </div>
      <div className="pointer-events-none absolute -right-6 -bottom-6 h-28 w-28 rounded-full bg-indigo-300/20 blur-2xl" />
    </div>
  );
}

export default function TiltProjectCard({
  project,
  inspectLabel,
  onSelect,
  index,
}: Props) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, spotX: 50, spotY: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    setTilt({
      rotateX: ((y - centerY) / centerY) * -4,
      rotateY: ((x - centerX) / centerX) * 4,
      spotX: (x / rect.width) * 100,
      spotY: (y / rect.height) * 100,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, spotX: 50, spotY: 50 });
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
        transition: 'transform 0.18s ease-out',
      }}
      className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/90 bg-white/95 p-4 shadow-lg shadow-slate-900/5 backdrop-blur-xl hover:border-cyan-300 hover:shadow-xl hover:shadow-cyan-900/10"
    >
      {/* Interactive Spotlight Glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(400px circle at ${tilt.spotX}% ${tilt.spotY}%, rgba(6, 182, 212, 0.1), transparent 60%)`,
        }}
      />

      <div className="relative z-10">
        <ProjectVisualHeader project={project} />

        <div className="px-2 pt-4">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <span
              className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold ${project.badgeColor}`}
            >
              {project.type}
            </span>
            {project.links && project.links.length > 0 ? (
              <div className="flex items-center gap-1">
                {project.links.map((lk) => (
                  <a
                    key={lk.label}
                    href={lk.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-slate-700 transition hover:border-cyan-400 hover:bg-cyan-50 hover:text-cyan-700"
                  >
                    <Github className="h-3 w-3" />
                    {lk.label}
                  </a>
                ))}
              </div>
            ) : (
              project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${project.title} GitHub`}
                  className="rounded-lg border border-slate-200 bg-slate-50 p-1.5 text-slate-600 transition hover:border-cyan-400 hover:bg-cyan-50 hover:text-cyan-700"
                >
                  <Github className="h-4 w-4" />
                </a>
              )
            )}
          </div>

          <p className="mb-2 text-sm font-bold text-cyan-800">{project.subtitle}</p>
          <p className="mb-3 rounded-xl bg-slate-50 px-3 py-1.5 font-mono text-[11px] font-semibold text-slate-600">
            {project.role}
          </p>
          <p className="mb-4 text-sm leading-relaxed text-slate-600">{project.summary}</p>
        </div>
      </div>

      <div className="relative z-10 space-y-4 px-2 pb-1">
        <div className="flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-700"
            >
              {t}
            </span>
          ))}
        </div>

        <button
          type="button"
          onClick={() => onSelect(project)}
          className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-800 active:scale-[0.98]"
        >
          <Layers className="h-4 w-4" />
          {inspectLabel}
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
      </div>
    </motion.div>
  );
}
