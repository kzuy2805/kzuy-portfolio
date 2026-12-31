import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Search,
  User,
  Code2,
  FolderGit2,
  Mail,
  Languages,
  Copy,
  Github,
  Linkedin,
  X,
} from 'lucide-react';
import { CONTENT, Lang, STATIC_INFO } from '../data/i18n';

interface Props {
  open: boolean;
  onClose: () => void;
  lang: Lang;
  onToggleLang: () => void;
  onCopyEmail: () => void;
}

export default function CommandPalette({
  open,
  onClose,
  lang,
  onToggleLang,
  onCopyEmail,
}: Props) {
  const [query, setQuery] = useState('');
  const t = CONTENT[lang];

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  useEffect(() => {
    if (open) setQuery('');
  }, [open]);

  const items = [
    {
      group: t.cmdPalette.navigation,
      label: t.nav.about,
      icon: User,
      action: () => {
        window.location.hash = '#about';
        onClose();
      },
    },
    {
      group: t.cmdPalette.navigation,
      label: t.nav.skills,
      icon: Code2,
      action: () => {
        window.location.hash = '#skills';
        onClose();
      },
    },
    {
      group: t.cmdPalette.navigation,
      label: t.nav.projects,
      icon: FolderGit2,
      action: () => {
        window.location.hash = '#projects';
        onClose();
      },
    },
    {
      group: t.cmdPalette.navigation,
      label: t.nav.contact,
      icon: Mail,
      action: () => {
        window.location.hash = '#contact';
        onClose();
      },
    },
    {
      group: t.cmdPalette.actions,
      label: t.cmdPalette.switchLang,
      icon: Languages,
      action: () => {
        onToggleLang();
        onClose();
      },
    },
    {
      group: t.cmdPalette.actions,
      label: t.cmdPalette.copyEmail,
      icon: Copy,
      action: () => {
        onCopyEmail();
        onClose();
      },
    },
    {
      group: t.cmdPalette.actions,
      label: t.cmdPalette.openGithub,
      icon: Github,
      action: () => {
        window.open(STATIC_INFO.github, '_blank', 'noreferrer');
        onClose();
      },
    },
    {
      group: t.cmdPalette.actions,
      label: t.cmdPalette.openLinkedin,
      icon: Linkedin,
      action: () => {
        window.open(STATIC_INFO.linkedin, '_blank', 'noreferrer');
        onClose();
      },
    },
  ];

  const filtered = items.filter((item) =>
    item.label.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-start justify-center bg-slate-900/35 px-4 pt-24 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.16 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-slate-100 px-4 py-3.5">
              <Search className="h-4 w-4 text-slate-400" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.cmdPalette.placeholder}
                className="w-full bg-transparent text-sm text-slate-900 placeholder-slate-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="py-8 text-center text-sm text-slate-400">
                  {t.cmdPalette.noResults}
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={item.action}
                      className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm font-medium text-slate-700 transition hover:bg-cyan-50 hover:text-cyan-800"
                    >
                      <span className="flex items-center gap-3">
                        <Icon className="h-4 w-4 text-cyan-600" />
                        <span>{item.label}</span>
                      </span>
                      <span className="font-mono text-[10px] text-slate-400">
                        {item.group}
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
