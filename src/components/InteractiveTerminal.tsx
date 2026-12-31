import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Terminal as TerminalIcon, Sparkles } from 'lucide-react';
import { CONTENT, Lang } from '../data/i18n';

interface HistoryEntry {
  cmd: string;
  output: string[];
}

export default function InteractiveTerminal({ lang }: { lang: Lang }) {
  const t = CONTENT[lang].terminal;
  const [history, setHistory] = useState<HistoryEntry[]>([
    { cmd: 'whoami', output: t.commands.whoami },
    { cmd: 'projects', output: t.commands.projects },
  ]);
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setHistory([
      { cmd: 'whoami', output: CONTENT[lang].terminal.commands.whoami },
      { cmd: 'projects', output: CONTENT[lang].terminal.commands.projects },
    ]);
  }, [lang]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const runCommand = (rawCmd: string) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === 'clear') {
      setHistory([]);
      return;
    }
    const output = t.commands[cmd] ?? [t.notFound];
    setHistory((prev) => [...prev, { cmd, output }]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runCommand(input);
    setInput('');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.1 }}
      className="relative w-full overflow-hidden rounded-3xl border border-white/90 bg-white/90 p-1.5 shadow-2xl shadow-cyan-950/10 backdrop-blur-xl"
    >
      <div className="overflow-hidden rounded-2xl border border-slate-200/80">
        {/* Window Header */}
        <div className="flex items-center justify-between border-b border-slate-200/80 bg-slate-100/95 px-4 py-2.5">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-rose-400" />
            <span className="h-3 w-3 rounded-full bg-amber-400" />
            <span className="h-3 w-3 rounded-full bg-emerald-400" />
            <span className="ml-2 flex items-center gap-1.5 font-mono text-xs font-medium text-slate-600">
              <TerminalIcon className="h-3.5 w-3.5 text-cyan-600" />
              kzuy@portfolio:~
            </span>
          </div>
          <span className="flex items-center gap-1 rounded-full border border-cyan-200 bg-cyan-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-cyan-700">
            <Sparkles className="h-3 w-3" /> interactive CLI
          </span>
        </div>

        {/* Quick Command Pills */}
        <div className="flex flex-wrap gap-1.5 border-b border-slate-100 bg-slate-50/90 px-4 py-2">
          {['whoami', 'skills', 'projects', 'contact', 'clear'].map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => runCommand(cmd)}
              className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-mono text-xs font-medium text-slate-700 transition hover:border-cyan-400 hover:bg-cyan-50 hover:text-cyan-700 active:scale-95"
            >
              $ {cmd}
            </button>
          ))}
        </div>

        {/* Terminal Output */}
        <div
          ref={scrollRef}
          className="h-64 overflow-y-auto bg-slate-900 px-4 py-3.5 font-mono text-xs leading-relaxed text-slate-100"
        >
          <div className="mb-2.5 text-cyan-400/90">{t.welcome}</div>
          {history.map((item, idx) => (
            <div key={idx} className="mb-3">
              <div className="flex items-center gap-1.5 text-emerald-400">
                <span>➜</span>
                <span className="text-cyan-300">~</span>
                <span className="text-white">{item.cmd}</span>
              </div>
              {item.output.map((line, i) => (
                <div key={i} className="pl-4 text-slate-300">
                  {line}
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Input Line */}
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2 border-t border-slate-800 bg-slate-950 px-4 py-2.5 font-mono text-xs"
        >
          <span className="text-emerald-400">➜</span>
          <span className="text-cyan-400">~</span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t.placeholder}
            className="w-full bg-transparent text-slate-100 placeholder-slate-500 focus:outline-none"
          />
        </form>
      </div>
    </motion.div>
  );
}
