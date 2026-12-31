import { useState } from 'react';
import { motion } from 'framer-motion';
import { SKILLS, SkillItem } from '../data/portfolioData';

const CATEGORIES: Array<'All' | SkillItem['category']> = [
  'All',
  'Frontend',
  'Backend',
  'Database',
  'Tools',
];

const MARQUEE_ROW_1 = [
  'C# / .NET 8',
  'ASP.NET MVC',
  'TypeScript',
  'React Native',
  'EF Core 9',
  'SQL Server',
  'RESTful APIs',
  'Bootstrap & jQuery',
];

const MARQUEE_ROW_2 = [
  'Docker',
  'Git Branching',
  'JWT Auth',
  'VNPay / MoMo',
  'MySQL',
  'Neo4j',
  'Tailwind CSS',
  'Swagger / OpenAPI',
];

export default function TechMarquee() {
  const [activeTab, setActiveTab] = useState<'All' | SkillItem['category']>('All');

  const filtered =
    activeTab === 'All' ? SKILLS : SKILLS.filter((s) => s.category === activeTab);

  return (
    <div className="space-y-8">
      {/* Dual-row Infinite Marquee */}
      <div className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white/70 py-5 backdrop-blur-md">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-slate-50 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-slate-50 to-transparent" />

        <div className="flex w-max animate-marquee gap-3">
          {[...MARQUEE_ROW_1, ...MARQUEE_ROW_1].map((item, i) => (
            <span
              key={i}
              className="rounded-xl border border-cyan-200/80 bg-cyan-50/70 px-4 py-2 font-mono text-xs font-semibold text-cyan-800 shadow-sm"
            >
              {item}
            </span>
          ))}
        </div>

        <div className="mt-3 flex w-max animate-marquee-reverse gap-3">
          {[...MARQUEE_ROW_2, ...MARQUEE_ROW_2].map((item, i) => (
            <span
              key={i}
              className="rounded-xl border border-indigo-200/80 bg-indigo-50/70 px-4 py-2 font-mono text-xs font-semibold text-indigo-800 shadow-sm"
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveTab(cat)}
            className={`relative rounded-full px-4 py-1.5 text-sm font-semibold transition ${
              activeTab === cat
                ? 'text-white'
                : 'border border-slate-200 bg-white text-slate-600 hover:border-cyan-300 hover:text-cyan-700'
            }`}
          >
            {activeTab === cat && (
              <motion.span
                layoutId="skillTab"
                className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-brand-800 to-cyan-600 shadow-md shadow-cyan-900/15"
                transition={{ type: 'spring', stiffness: 350, damping: 28 }}
              />
            )}
            {cat}
          </button>
        ))}
      </div>

      {/* Filtered Skill Grid */}
      <motion.div layout className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
        {filtered.map((skill) => (
          <motion.div
            layout
            key={skill.name}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            whileHover={{ y: -3, scale: 1.02 }}
            className="glass-card flex items-center justify-between rounded-xl px-4 py-3 transition hover:border-cyan-300"
          >
            <span className="text-sm font-semibold text-slate-800">{skill.name}</span>
            <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[10px] font-medium text-slate-500">
              {skill.level}
            </span>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
