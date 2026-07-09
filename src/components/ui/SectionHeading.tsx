"use client";
import { motion } from "framer-motion";

interface Props {
  eyebrow?: string;
  title: string;
  highlight?: string;
  subtitle?: string;
}

export function SectionHeading({ eyebrow, title, highlight, subtitle }: Props) {
  return (
    <motion.div
      className="text-center mb-16"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {eyebrow && (
        <div className="eyebrow-pill mb-5 mx-auto w-fit">
          <span className="w-1.5 h-1.5 rounded-full bg-[#97A5EE] animate-pulse" aria-hidden="true" />
          {eyebrow}
        </div>
      )}
      <h2 className="text-3xl md:text-5xl font-extrabold text-foreground mb-4 leading-tight tracking-tight">
        {title}{" "}
        {highlight && <span className="gradient-text">{highlight}</span>}
      </h2>
      {subtitle && (
        <p className="text-muted-foreground text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
