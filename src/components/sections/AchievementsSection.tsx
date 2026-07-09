"use client";
import { motion } from "framer-motion";
import { Code2, Award, Brain, Zap, Trophy, Medal } from "lucide-react";
import { achievements } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Code2, Award, Brain, Zap, Trophy, Medal,
};

const glowColors = [
  "rgba(149,223,242,0.45)",
  "rgba(151,165,238,0.45)",
  "rgba(183,149,228,0.45)",
  "rgba(239,187,240,0.45)",
  "rgba(252,209,245,0.45)",
  "rgba(149,223,242,0.4)",
];

const iconColors = ["#95DFF2", "#97A5EE", "#B795E4", "#EFBBF0", "#FCD1F5", "#95DFF2"];

export function AchievementsSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section id="achievements" className="section-padding relative" style={{ background: "linear-gradient(180deg, rgba(183,149,228,0.04) 0%, rgba(255,255,255,0) 100%)" }} aria-labelledby="achievements-heading">
      {/* Background glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none" aria-hidden="true">
        <div
          className="w-[600px] h-[300px] rounded-full blur-3xl opacity-10"
          style={{ background: "radial-gradient(ellipse, rgba(151,165,238,0.6) 0%, transparent 70%)" }}
        />
      </div>

      <div className="container-max">
        <SectionHeading
          eyebrow="Achievements"
          title="Numbers That"
          highlight="Define Me"
          subtitle="Metrics that reflect dedication, consistency, and impact."
        />

        <div ref={ref} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {achievements.map(({ label, value, suffix, icon }, i) => {
            const Icon = iconMap[icon] ?? Code2;
            const glow = glowColors[i] ?? glowColors[0];
            const color = iconColors[i] ?? iconColors[0];
            return (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ scale: 1.05, y: -4 }}
                className="glass-card p-5 text-center group transition-all duration-300"
              >
                <div
                  className="w-12 h-12 rounded-xl mx-auto mb-3 flex items-center justify-center group-hover:scale-110 transition-transform"
                  style={{
                    background: `radial-gradient(circle, ${glow} 0%, transparent 70%)`,
                    border: `1px solid ${glow}`,
                  }}
                  aria-hidden="true"
                >
                  <span style={{ color }}><Icon className="w-5 h-5" /></span>
                </div>
                <div className="text-2xl md:text-3xl font-bold text-foreground mb-1">
                  {inView ? (
                    <CountUp end={value} duration={2} suffix={suffix} delay={i * 0.1} />
                  ) : (
                    `0${suffix}`
                  )}
                </div>
                <div className="text-xs text-muted-foreground leading-tight">{label}</div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
