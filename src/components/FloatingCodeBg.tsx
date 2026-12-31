import { motion } from 'framer-motion';
import ThreeTechCanvas from './ThreeTechCanvas';

const CODE_TOKENS = [
  { text: '< />', x: '6%', y: '14%', size: 'text-xl', delay: 0, dur: 7 },
  { text: '{ }', x: '88%', y: '18%', size: 'text-2xl', delay: 0.8, dur: 8 },
  { text: 'async () =>', x: '14%', y: '42%', size: 'text-sm', delay: 1.4, dur: 9 },
  { text: 'SELECT * FROM', x: '80%', y: '48%', size: 'text-xs', delay: 0.4, dur: 10 },
  { text: '0x1F4BB', x: '7%', y: '74%', size: 'text-xs', delay: 2.1, dur: 7.5 },
  { text: 'git push origin', x: '82%', y: '78%', size: 'text-xs', delay: 1.1, dur: 8.5 },
  { text: '&&', x: '48%', y: '11%', size: 'text-lg', delay: 1.7, dur: 6.5 },
  { text: '[ ...items ]', x: '91%', y: '34%', size: 'text-xs', delay: 2.5, dur: 9.5 },
  { text: 'HTTP 200 OK', x: '4%', y: '58%', size: 'text-xs', delay: 0.6, dur: 8.2 },
  { text: 'npm run build', x: '74%', y: '8%', size: 'text-xs', delay: 1.9, dur: 7.8 },
  { text: '=>', x: '24%', y: '86%', size: 'text-lg', delay: 0.3, dur: 6.8 },
  { text: '<div>', x: '64%', y: '88%', size: 'text-sm', delay: 1.2, dur: 7.2 },
];

export default function FloatingCodeBg() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Light airy grid */}
      <div className="bg-tech-grid absolute inset-0" />

      {/* Three.js 3D Particle Constellation & Floating Wireframes */}
      <ThreeTechCanvas />

      {/* Soft pastel gradient blobs (keeps theme bright & fresh) */}
      <div className="animate-pulse-glow absolute -top-28 -left-24 h-96 w-96 rounded-full bg-cyan-200/45 blur-3xl" />
      <div className="animate-pulse-glow absolute top-1/3 -right-24 h-[28rem] w-[28rem] rounded-full bg-sky-200/40 blur-3xl" />
      <div className="animate-pulse-glow absolute -bottom-24 left-1/3 h-96 w-96 rounded-full bg-indigo-200/35 blur-3xl" />

      {/* Floating IT / Code Tokens */}
      {CODE_TOKENS.map((token, idx) => (
        <motion.span
          key={idx}
          style={{ left: token.x, top: token.y }}
          initial={{ opacity: 0.18, y: 0, rotate: -2 }}
          animate={{
            opacity: [0.16, 0.38, 0.16],
            y: [-14, 14, -14],
            rotate: [-3, 3, -3],
          }}
          transition={{
            duration: token.dur,
            repeat: Infinity,
            delay: token.delay,
            ease: 'easeInOut',
          }}
          className={`absolute hidden select-none font-mono font-semibold text-cyan-800/30 md:block ${token.size}`}
        >
          {token.text}
        </motion.span>
      ))}
    </div>
  );
}
