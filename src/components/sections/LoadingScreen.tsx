"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let p = 0;
    const id = setInterval(() => {
      p += Math.random() * 15 + 5;
      if (p >= 100) { p = 100; clearInterval(id); setTimeout(onComplete, 400); }
      setProgress(Math.min(p, 100));
    }, 80);
    return () => clearInterval(id);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center"
      style={{ background: "linear-gradient(160deg, #FCD1F5 0%, #EFBBF0 30%, #B795E4 60%, #97A5EE 85%, #95DFF2 100%)" }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Background glow */}
      <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="w-96 h-96 rounded-full blur-3xl"
          style={{ background: "radial-gradient(circle, rgba(255,255,255,0.5) 0%, transparent 70%)" }}
        />
      </div>

      {/* Logo */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative mb-12"
      >
        <div
          className="w-20 h-20 rounded-2xl flex items-center justify-center neon-glow"
          style={{ background: "rgba(255,255,255,0.85)", backdropFilter: "blur(12px)" }}
        >
          <span className="font-black text-2xl" style={{ background: "linear-gradient(135deg, #97A5EE, #B795E4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>ST</span>
        </div>
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          className="absolute -inset-2 rounded-2xl border"
          style={{ borderColor: "rgba(255,255,255,0.5)", borderRadius: "20px" }}
        />
      </motion.div>

      {/* Name reveal */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="text-2xl font-bold mb-2"
        style={{ color: "#ffffff", textShadow: "0 2px 12px rgba(151,165,238,0.4)" }}
      >
        SAMEERA T
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="text-sm mb-12"
        style={{ color: "rgba(255,255,255,0.8)" }}
      >
        AI &amp; Data Science · Full Stack Developer
      </motion.p>

      {/* Progress bar */}
      <div className="w-64 space-y-2">
        <div className="h-1 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.25)" }}>
          <motion.div
            className="h-full rounded-full"
            style={{
              width: `${progress}%`,
              background: "linear-gradient(to right, #ffffff, rgba(255,255,255,0.7))",
            }}
            transition={{ ease: "easeOut" }}
          />
        </div>
        <div className="flex justify-between text-xs" style={{ color: "rgba(255,255,255,0.7)" }}>
          <span>Loading portfolio</span>
          <span>{Math.round(progress)}%</span>
        </div>
      </div>
    </motion.div>
  );
}
