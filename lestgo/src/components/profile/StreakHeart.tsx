"use client";
import { useId } from "react";
import { motion, useReducedMotion } from "framer-motion";

// Same heart shape as the app's Heart icon, drawn here so it can be filled with a gradient
const HEART = "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z";

const GRAY = { top: "#e4e4e7", mid: "#c9c9d0", bottom: "#a1a1aa" };
const RED = { top: "#ff6b81", mid: "#e0123f", bottom: "#a7002a" };

const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a: string, b: string, t: number) => {
  const A = rgb(a), B = rgb(b);
  return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, "0")).join("");
};

/**
 * Streak heart. The color moves smoothly with the number of dates this month:
 * faded gray at 0, getting redder and brighter, then glowing bright red at 10 or more.
 */
export default function StreakHeart({ count }: { count: number }) {
  const gid = useId().replace(/:/g, "");
  const reduce = useReducedMotion();

  const t = Math.min(Math.max(count, 0), 10) / 10;          // 0 .. 1
  const glow = Math.max(0, (t - 0.4) / 0.6);                // starts at 4 dates, full at 10
  const top = mix(GRAY.top, RED.top, t);
  const mid = mix(GRAY.mid, RED.mid, t);
  const bottom = mix(GRAY.bottom, RED.bottom, t);
  const filter = glow > 0 ? `drop-shadow(0 0 ${4 + 14 * glow}px rgba(206,0,52,${0.25 + 0.65 * glow}))` : "none";
  const beating = count >= 10 && !reduce;

  return (
    <div className="relative h-24 w-24 shrink-0">
      {glow > 0 && (
        <div className="absolute inset-3 rounded-full blur-2xl" style={{ background: `rgba(206,0,52,${0.15 + 0.45 * glow})` }} />
      )}
      <motion.svg viewBox="0 0 24 24" className="relative h-full w-full" style={{ filter }}
        animate={beating ? { scale: [1, 1.08, 1] } : undefined}
        transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut" }}>
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={top} />
            <stop offset="55%" stopColor={mid} />
            <stop offset="100%" stopColor={bottom} />
          </linearGradient>
        </defs>
        <path d={HEART} fill={`url(#${gid})`} />
        <ellipse cx="8" cy="7.2" rx="2.4" ry="1.3" transform="rotate(-35 8 7.2)" fill="#ffffff" opacity={0.25 + 0.2 * t} />
      </motion.svg>
    </div>
  );
}
