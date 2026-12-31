import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  SiDotnet,
  SiTypescript,
  SiJavascript,
  SiReact,
  SiHtml5,
  SiCss,
  SiTailwindcss,
  SiBootstrap,
  SiJquery,
  SiMysql,
  SiMongodb,
  SiDocker,
  SiGit,
  SiGithubactions,
  SiNginx,
  SiCloudflare,
  SiPostman,
  SiCplusplus,
  SiPhp,
  SiThreedotjs,
  SiSwagger,
  SiSpringboot,
  SiKotlin,
  SiExpo,
} from 'react-icons/si';
import { TbBrandCSharp, TbBrandReactNative } from 'react-icons/tb';
import { Database, KeyRound, Share2, Radio, CheckCircle2 } from 'lucide-react';
import { CONTENT, Lang } from '../data/i18n';

type SkillCat = 'All' | 'Frontend' | 'Backend' | 'Database' | 'Tools';

interface SkillIconItem {
  name: string;
  category: Exclude<SkillCat, 'All'>;
  tag: string;
  color: string;
  glow: string;
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
}

const SKILL_LIST: SkillIconItem[] = [
  // Frontend & Mobile
  { name: 'React.js', category: 'Frontend', tag: 'Frontend', color: '#0284C7', glow: 'rgba(2,132,199,0.16)', icon: SiReact },
  { name: 'React Native', category: 'Frontend', tag: 'Mobile', color: '#0891B2', glow: 'rgba(8,145,178,0.16)', icon: TbBrandReactNative },
  { name: 'Expo', category: 'Frontend', tag: 'Mobile', color: '#0F172A', glow: 'rgba(15,23,42,0.12)', icon: SiExpo },
  { name: 'TypeScript', category: 'Frontend', tag: 'Language', color: '#3178C6', glow: 'rgba(49,120,198,0.16)', icon: SiTypescript },
  { name: 'JavaScript', category: 'Frontend', tag: 'Language', color: '#D97706', glow: 'rgba(217,119,6,0.16)', icon: SiJavascript },
  { name: 'Tailwind CSS', category: 'Frontend', tag: 'Styling', color: '#06B6D4', glow: 'rgba(6,182,212,0.16)', icon: SiTailwindcss },
  { name: 'Three.js', category: 'Frontend', tag: '3D WebGL', color: '#0F172A', glow: 'rgba(15,23,42,0.12)', icon: SiThreedotjs },
  { name: 'HTML5', category: 'Frontend', tag: 'Markup', color: '#E34F26', glow: 'rgba(227,79,38,0.15)', icon: SiHtml5 },
  { name: 'CSS3', category: 'Frontend', tag: 'Styling', color: '#1572B6', glow: 'rgba(21,114,182,0.15)', icon: SiCss },
  { name: 'Bootstrap', category: 'Frontend', tag: 'UI Kit', color: '#7952B3', glow: 'rgba(121,82,179,0.15)', icon: SiBootstrap },
  { name: 'jQuery', category: 'Frontend', tag: 'DOM', color: '#0769AD', glow: 'rgba(7,105,173,0.15)', icon: SiJquery },

  // Backend & API
  { name: 'Spring Boot', category: 'Backend', tag: 'Java API', color: '#6DB33F', glow: 'rgba(109,179,63,0.18)', icon: SiSpringboot },
  { name: 'C#', category: 'Backend', tag: 'Language', color: '#512BD4', glow: 'rgba(81,43,212,0.16)', icon: TbBrandCSharp },
  { name: '.NET 8 / ASP.NET', category: 'Backend', tag: 'Framework', color: '#512BD4', glow: 'rgba(81,43,212,0.16)', icon: SiDotnet },
  { name: 'WebSocket', category: 'Backend', tag: 'Real-Time', color: '#0D9488', glow: 'rgba(13,148,136,0.16)', icon: Radio },
  { name: 'JWT & OAuth', category: 'Backend', tag: 'Auth', color: '#0891B2', glow: 'rgba(8,145,178,0.16)', icon: KeyRound },
  { name: 'Kotlin', category: 'Backend', tag: 'Android', color: '#7F52FF', glow: 'rgba(127,82,255,0.16)', icon: SiKotlin },
  { name: 'C++ (Essentia)', category: 'Backend', tag: 'Audio DSP', color: '#00599C', glow: 'rgba(0,89,156,0.16)', icon: SiCplusplus },
  { name: 'Swagger', category: 'Backend', tag: 'API Docs', color: '#65A30D', glow: 'rgba(101,163,13,0.16)', icon: SiSwagger },
  { name: 'PHP', category: 'Backend', tag: 'Backend', color: '#777BB4', glow: 'rgba(119,123,180,0.16)', icon: SiPhp },

  // Database
  { name: 'SQL Server', category: 'Database', tag: 'RDBMS', color: '#CC2927', glow: 'rgba(204,41,39,0.15)', icon: Database },
  { name: 'MySQL', category: 'Database', tag: 'RDBMS', color: '#4479A1', glow: 'rgba(68,121,161,0.15)', icon: SiMysql },
  { name: 'MongoDB', category: 'Database', tag: 'NoSQL', color: '#47A248', glow: 'rgba(71,162,72,0.16)', icon: SiMongodb },
  { name: 'Neo4j', category: 'Database', tag: 'Graph DB', color: '#008CC1', glow: 'rgba(0,140,193,0.15)', icon: Share2 },

  // DevOps & Tools
  { name: 'Docker', category: 'Tools', tag: 'Container', color: '#2496ED', glow: 'rgba(36,150,237,0.15)', icon: SiDocker },
  { name: 'Nginx', category: 'Tools', tag: 'Proxy', color: '#009639', glow: 'rgba(0,150,57,0.15)', icon: SiNginx },
  { name: 'GitHub Actions', category: 'Tools', tag: 'CI / CD', color: '#2088FF', glow: 'rgba(32,136,255,0.15)', icon: SiGithubactions },
  { name: 'Cloudflare', category: 'Tools', tag: 'Pages / DNS', color: '#F38020', glow: 'rgba(243,128,32,0.16)', icon: SiCloudflare },
  { name: 'Git', category: 'Tools', tag: 'VCS', color: '#F05032', glow: 'rgba(240,80,50,0.15)', icon: SiGit },
  { name: 'Postman', category: 'Tools', tag: 'API Test', color: '#FF6C37', glow: 'rgba(255,108,55,0.15)', icon: SiPostman },
];

const TAB_KEYS: SkillCat[] = ['All', 'Frontend', 'Backend', 'Database', 'Tools'];

export default function TechShowcase({ lang }: { lang: Lang }) {
  const [activeTab, setActiveTab] = useState<SkillCat>('All');
  const [hovered, setHovered] = useState<string | null>(null);
  const t = CONTENT[lang].skills;

  const filtered =
    activeTab === 'All'
      ? SKILL_LIST
      : SKILL_LIST.filter((s) => s.category === activeTab);

  return (
    <div className="space-y-8">
      {/* Sleek Segmented Filter Bar */}
      <div className="flex justify-center">
        <div className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-slate-200/80 bg-white/80 p-1.5 shadow-sm backdrop-blur-xl">
          {TAB_KEYS.map((key) => {
            const isActive = activeTab === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setActiveTab(key)}
                className={`relative rounded-xl px-4 py-2 text-xs font-bold transition sm:text-sm ${
                  isActive
                    ? 'text-white'
                    : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeSkillTabBg"
                    className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-r from-brand-800 to-cyan-600 shadow-md shadow-cyan-900/20"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                {t.tabs[key]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Brand-Glow Interactive Bento Cards */}
      <motion.div
        layout
        className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((skill) => {
            const Icon = skill.icon;
            const isHovered = hovered === skill.name;
            return (
              <motion.div
                layout
                key={skill.name}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.22 }}
                onMouseEnter={() => setHovered(skill.name)}
                onMouseLeave={() => setHovered(null)}
                style={{
                  boxShadow: isHovered
                    ? `0 14px 30px -10px ${skill.glow}, 0 0 0 1px ${skill.color}44`
                    : undefined,
                }}
                className="group relative flex items-center gap-3.5 overflow-hidden rounded-2xl border border-slate-200/80 bg-white/90 px-4 py-3.5 shadow-sm backdrop-blur-xl transition-all duration-300"
              >
                <div
                  className="pointer-events-none absolute -right-6 -bottom-6 h-24 w-24 rounded-full opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
                  style={{ backgroundColor: skill.glow }}
                />

                <div
                  className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-100 bg-slate-50/90 transition-transform duration-300 group-hover:scale-110"
                  style={{
                    backgroundColor: isHovered ? skill.glow : undefined,
                  }}
                >
                  <Icon className="h-6 w-6" style={{ color: skill.color }} />
                </div>

                <div className="relative z-10 min-w-0">
                  <div className="truncate text-sm font-bold text-slate-900">
                    {skill.name}
                  </div>
                  <div className="mt-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    {skill.tag}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* Core Engineering Practices Bar */}
      <div className="rounded-2xl border border-slate-200/80 bg-white/75 px-5 py-4 backdrop-blur-md">
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-brand-800">
            {t.corePracticesLabel}:
          </span>
          {t.corePractices.map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700"
            >
              <CheckCircle2 className="h-3.5 w-3.5 text-cyan-600" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
