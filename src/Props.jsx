import { motion } from "framer-motion";

// Draggable sticker wrapper: grab and move the props around.
export const Sticker = ({ children, className = "", rot = 0, wiggle = true }) => (
  <motion.div drag dragMomentum={false} whileHover={{ scale: 1.12, rotate: rot + 6 }} whileDrag={{ scale: 1.15, cursor: "grabbing" }}
    animate={wiggle ? { y: [0, -8, 0], rotate: [rot, rot + 4, rot] } : { rotate: rot }}
    transition={wiggle ? { duration: 3 + Math.random() * 2, repeat: Infinity, ease: "easeInOut" } : {}}
    className={`absolute z-20 cursor-grab select-none ${className}`}>
    {children}
  </motion.div>
);

const burst = (n, r1, r2, c) => Array.from({ length: n * 2 }, (_, i) => {
  const a = (Math.PI * i) / n, r = i % 2 ? r2 : r1;
  return `${c + r * Math.sin(a)},${c - r * Math.cos(a)}`;
}).join(" ");

export const Burst = ({ text, fill = "#FFD43B", size = 120 }) => (
  <div className="relative" style={{ width: size, height: size }}>
    <svg viewBox="0 0 100 100" width={size} height={size}><polygon points={burst(12, 48, 38, 50)} fill={fill} stroke="#111" strokeWidth="3" strokeLinejoin="round" /></svg>
    <span className="absolute inset-0 flex items-center justify-center px-4 text-center font-display text-[15px] font-extrabold leading-tight">{text}</span>
  </div>
);

export const Smiley = ({ size = 70 }) => (
  <svg viewBox="0 0 100 100" width={size} height={size}>
    <circle cx="50" cy="50" r="44" fill="#FFD43B" stroke="#111" strokeWidth="4" />
    <circle cx="35" cy="40" r="5" fill="#111" /><circle cx="65" cy="40" r="5" fill="#111" />
    <path d="M28 60 Q50 85 72 60" fill="none" stroke="#111" strokeWidth="5" strokeLinecap="round" />
    <circle cx="24" cy="56" r="6" fill="#FF6B57" opacity=".6" /><circle cx="76" cy="56" r="6" fill="#FF6B57" opacity=".6" />
  </svg>
);

export const Pickle = ({ size = 70 }) => (
  <svg viewBox="0 0 80 120" width={size} height={(size * 120) / 80}>
    <rect x="12" y="6" width="56" height="108" rx="28" fill="#A5D65B" stroke="#111" strokeWidth="4" />
    {[[28, 24], [52, 34], [30, 86], [54, 96], [50, 70]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3" fill="#6FA32A" />)}
    <circle cx="30" cy="52" r="5" fill="#111" /><circle cx="50" cy="52" r="5" fill="#111" />
    <path d="M30 66 Q40 78 50 66" fill="none" stroke="#111" strokeWidth="4" strokeLinecap="round" />
  </svg>
);

export const Sparkle = ({ size = 50, fill = "#FF6B57" }) => (
  <svg viewBox="0 0 100 100" width={size} height={size}><path d="M50 4 Q54 46 96 50 Q54 54 50 96 Q46 54 4 50 Q46 46 50 4Z" fill={fill} stroke="#111" strokeWidth="4" strokeLinejoin="round" /></svg>
);

export const Squiggle = ({ w = 120, color = "#111" }) => (
  <svg viewBox="0 0 120 24" width={w}><path d="M2 12 Q12 0 22 12 T42 12 T62 12 T82 12 T102 12 T118 12" fill="none" stroke={color} strokeWidth="5" strokeLinecap="round" /></svg>
);

export const Arrow = ({ size = 90 }) => (
  <svg viewBox="0 0 120 80" width={size}><path d="M6 60 Q50 -10 100 30" fill="none" stroke="#111" strokeWidth="5" strokeLinecap="round" /><path d="M80 14 L102 32 L74 44" fill="none" stroke="#111" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

export const Tag = ({ children, color = "bg-white", className = "" }) => (
  <div className={`${color} rounded-xl border-[3px] border-ink px-3 py-1.5 font-hand text-2xl font-bold shadow-[4px_4px_0_#111] ${className}`}>{children}</div>
);
