import { motion, AnimatePresence } from 'framer-motion';
import { X, Github, CheckCircle2, Cpu } from 'lucide-react';
import { CONTENT, Lang, LocalizedProject } from '../data/i18n';

interface Props {
  project: LocalizedProject | null;
  lang: Lang;
  onClose: () => void;
}

export default function ProjectModal({ project, lang, onClose }: Props) {
  const labels = CONTENT[lang].projectsSection;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white bg-white p-6 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-5 right-5 rounded-full border border-slate-200 bg-slate-50 p-2 text-slate-600 transition hover:bg-slate-100"
            >
              <X className="h-4 w-4" />
            </button>

            <span
              className={`inline-block rounded-full border px-3 py-1 font-mono text-xs font-semibold ${project.badgeColor}`}
            >
              {project.type}
            </span>

            <h3 className="mt-3 text-2xl font-extrabold text-slate-900">
              {project.title} — {project.subtitle}
            </h3>
            <p className="mt-1 font-mono text-xs font-semibold text-cyan-700">
              {labels.myRoleLabel}: {project.role}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-slate-600">{project.summary}</p>

            {/* Key Contributions */}
            <div className="mt-6">
              <h4 className="mb-2.5 text-xs font-bold uppercase tracking-wider text-slate-800">
                {labels.keyContribLabel}
              </h4>
              <ul className="space-y-2">
                {project.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Architecture Flow */}
            <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-900 p-4 text-slate-100">
              <div className="mb-2 flex items-center gap-2 font-mono text-xs font-semibold text-cyan-400">
                <Cpu className="h-4 w-4" /> {labels.archLabel}
              </div>
              <div className="space-y-1.5 font-mono text-xs text-slate-300">
                {project.architecture.map((line, i) => (
                  <div key={i} className="rounded bg-slate-800/80 px-3 py-1.5">
                    {line}
                  </div>
                ))}
              </div>
            </div>

            {/* Footer */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5">
              <div className="flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-xs font-medium text-slate-700"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {project.links && project.links.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {project.links.map((lk) => (
                    <a
                      key={lk.label}
                      href={lk.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-brand-800"
                    >
                      <Github className="h-3.5 w-3.5" />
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
                    className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-800"
                  >
                    <Github className="h-4 w-4" />
                    {labels.viewSourceBtn}
                  </a>
                )
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
