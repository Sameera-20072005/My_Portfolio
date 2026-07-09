"use client";
import { useRef, ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

interface Props {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost";
  href?: string;
}

export function MagneticButton({ children, className, onClick, variant = "primary", href }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 20 });
  const springY = useSpring(y, { stiffness: 300, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    x.set((e.clientX - cx) * 0.3);
    y.set((e.clientY - cy) * 0.3);
  };

  const reset = () => { x.set(0); y.set(0); };

  const base = cn(
    "relative inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-medium text-sm transition-all duration-300 overflow-hidden",
    variant === "primary" && "bg-gradient-to-r from-violet-600 to-blue-600 text-white hover:shadow-lg hover:shadow-violet-500/25",
    variant === "secondary" && "glass-card text-foreground hover:border-violet-500/40",
    variant === "ghost" && "text-muted-foreground hover:text-foreground hover:bg-white/5",
    className
  );

  const inner = (
    <motion.div ref={ref} style={{ x: springX, y: springY }} onMouseMove={handleMouseMove} onMouseLeave={reset} className={base} onClick={onClick} data-cursor-hover>
      {variant === "primary" && (
        <span className="absolute inset-0 bg-gradient-to-r from-violet-600 to-blue-600 opacity-0 hover:opacity-100 transition-opacity duration-300 rounded-xl" />
      )}
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </motion.div>
  );

  return href ? <a href={href} target="_blank" rel="noopener noreferrer">{inner}</a> : inner;
}
