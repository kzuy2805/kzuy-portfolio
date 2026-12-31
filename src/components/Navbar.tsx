import { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Code2, Command, Menu, X } from 'lucide-react';
import { CONTENT, Lang } from '../data/i18n';

interface Props {
  lang: Lang;
  onSetLang: (lang: Lang) => void;
  onOpenPalette: () => void;
}

export default function Navbar({ lang, onSetLang, onOpenPalette }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  const t = CONTENT[lang].nav;

  const navLinks = [
    { label: t.about, href: '#about' },
    { label: t.skills, href: '#skills' },
    { label: t.projects, href: '#projects' },
    { label: t.contact, href: '#contact' },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-40">
      {/* Top Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="h-1 origin-left bg-gradient-to-r from-brand-800 via-cyan-500 to-indigo-600"
      />

      <div className="mx-auto max-w-6xl px-4 pt-3 sm:px-6">
        <nav
          className={`flex items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300 sm:px-5 ${
            scrolled
              ? 'border border-white/90 bg-white/90 shadow-lg shadow-slate-900/5 backdrop-blur-xl'
              : 'border border-slate-200/60 bg-white/70 backdrop-blur-md'
          }`}
        >
          {/* Logo */}
          <a
            href="#"
            className="flex items-center gap-2.5 font-mono text-sm font-bold text-slate-900 sm:text-base"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-800 to-cyan-500 text-white shadow-sm">
              <Code2 className="h-4 w-4" />
            </span>
            <span>
              kzuy<span className="text-cyan-600">.online</span>
            </span>
          </a>

          {/* Desktop Links */}
          <div className="hidden items-center gap-6 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-semibold text-slate-600 transition hover:text-cyan-700"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right Controls: EN/VI Switch + CmdK + Mobile Toggle */}
          <div className="flex items-center gap-2">
            {/* Command Palette Trigger */}
            <button
              type="button"
              onClick={onOpenPalette}
              title="Ctrl + K"
              className="hidden items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50/90 px-2.5 py-1.5 font-mono text-xs font-medium text-slate-600 transition hover:border-cyan-300 hover:bg-cyan-50 hover:text-cyan-700 lg:inline-flex"
            >
              <Command className="h-3.5 w-3.5" />
              <span>K</span>
            </button>

            {/* EN / VI Segmented Toggle */}
            <div className="flex items-center rounded-xl border border-slate-200 bg-slate-100/80 p-0.5 font-mono text-xs font-bold">
              {(['en', 'vi'] as Lang[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => onSetLang(code)}
                  className={`rounded-lg px-2.5 py-1 uppercase transition ${
                    lang === code
                      ? 'bg-white text-brand-800 shadow-sm'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>

            <button
              type="button"
              aria-label="Toggle Menu"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="rounded-lg border border-slate-200 bg-white p-2 text-slate-700 md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-2 flex flex-col gap-1.5 rounded-2xl border border-slate-200 bg-white/95 p-3 shadow-xl backdrop-blur-xl md:hidden"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-cyan-50 hover:text-cyan-700"
              >
                {link.label}
              </a>
            ))}
          </motion.div>
        )}
      </div>
    </header>
  );
}
