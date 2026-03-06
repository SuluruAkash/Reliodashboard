"use client";

import { motion } from "framer-motion";

interface Card {
  title: string;
  badge: string;
  badgeColor: string;
  icon: React.ReactNode;
  lines: string[];
}

const cards: Card[] = [
  {
    title: "Exec post draft",
    badge: "Ready for review",
    badgeColor: "bg-emerald-100 text-emerald-700 border-emerald-200",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-orange-500">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14l-4-4 1.41-1.41L11 13.17l6.59-6.59L19 8l-8 8z" fill="currentColor"/>
      </svg>
    ),
    lines: ["Category narrative established", "ICP-resonant hook", "Authentic exec voice"],
  },
  {
    title: "Employee post draft",
    badge: "Voice matched",
    badgeColor: "bg-blue-100 text-blue-700 border-blue-200",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-orange-500">
        <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" fill="currentColor"/>
      </svg>
    ),
    lines: ["Tone calibrated to persona", "Brand-safe messaging", "Amplification-ready"],
  },
  {
    title: "Reddit reply draft",
    badge: "Community-safe",
    badgeColor: "bg-amber-100 text-amber-700 border-amber-200",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-orange-500">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" fill="currentColor"/>
      </svg>
    ),
    lines: ["Thread-native tone", "No promotional signals", "Genuine value-add reply"],
  },
];

const floatVariants = [
  "animate-float-slow",
  "animate-float-mid",
  "animate-float-fast",
];

export default function HeroCardStack() {
  return (
    <div className="relative w-full max-w-[340px] mx-auto lg:mx-0 h-[480px] flex items-center justify-center">
      {cards.map((card, i) => (
        <motion.div
          key={card.title}
          className={`absolute w-64 rounded-2xl bg-white/95 border border-white/80 shadow-xl shadow-orange-900/20 p-5 ${floatVariants[i]}`}
          style={{
            top:  `${i * 60}px`,
            left: `${i * 22}px`,
            zIndex: cards.length - i,
            transformOrigin: "center",
            animationDelay: `${i * 0.8}s`,
          }}
          initial={{ opacity: 0, y: 30 + i * 10, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.3 + i * 0.15, duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}
          whileHover={{ scale: 1.03, zIndex: 10 }}
        >
          {/* Card header */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              {card.icon}
              <span className="text-sm font-semibold text-[#1a1a1a]">{card.title}</span>
            </div>
          </div>

          {/* Badge */}
          <span
            className={`inline-block text-[10px] font-semibold tracking-wide px-2.5 py-1 rounded-full border mb-4 ${card.badgeColor}`}
          >
            {card.badge}
          </span>

          {/* Content lines */}
          <div className="space-y-2">
            {card.lines.map((line, j) => (
              <div key={j} className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-orange-400 shrink-0" />
                <span className="text-xs text-stone-600">{line}</span>
              </div>
            ))}
          </div>

          {/* Bottom bar */}
          <div className="mt-4 pt-4 border-t border-stone-100 flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-orange-400 animate-pulse" />
            <span className="text-[10px] font-mono text-stone-400 uppercase tracking-wide">
              Awaiting approval
            </span>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
