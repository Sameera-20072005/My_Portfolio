"use client";
import { motion } from "framer-motion";

export function HeroCanvas() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* Soft radial gradient orb — primary */}
      <motion.div
        className="absolute right-[-10%] top-[10%] w-[600px] h-[600px] rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(151,165,238,0.35) 0%, rgba(183,149,228,0.2) 45%, transparent 70%)" }}
        animate={{ scale: [1, 1.08, 1], opacity: [0.6, 0.85, 0.6] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* Secondary orb — pink */}
      <motion.div
        className="absolute right-[5%] bottom-[15%] w-[400px] h-[400px] rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(252,209,245,0.4) 0%, rgba(239,187,240,0.2) 50%, transparent 70%)" }}
        animate={{ scale: [1, 1.12, 1], opacity: [0.5, 0.75, 0.5] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />
      {/* Accent orb — blue */}
      <motion.div
        className="absolute right-[30%] top-[5%] w-[300px] h-[300px] rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(149,223,242,0.3) 0%, rgba(151,165,238,0.15) 50%, transparent 70%)" }}
        animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.65, 0.4] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 4 }}
      />
      {/* Floating rings */}
      <motion.div
        className="absolute right-[15%] top-[20%] w-64 h-64 rounded-full border"
        style={{ borderColor: "rgba(151,165,238,0.2)" }}
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute right-[10%] top-[15%] w-96 h-96 rounded-full border"
        style={{ borderColor: "rgba(183,149,228,0.12)" }}
        animate={{ rotate: -360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      />
    </div>
  );
}
