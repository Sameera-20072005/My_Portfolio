"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Briefcase, FlaskConical, ChevronDown, ChevronUp, MapPin, Calendar } from "lucide-react";
import { experience } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

const typeIcons = { work: Briefcase, internship: Briefcase, research: FlaskConical };
const typeColors = {
  work:       { gradient: "linear-gradient(135deg, #95DFF2, #97A5EE)", text: "#97A5EE", border: "rgba(151,165,238,0.3)" },
  internship: { gradient: "linear-gradient(135deg, #97A5EE, #B795E4)", text: "#B795E4", border: "rgba(183,149,228,0.3)" },
  research:   { gradient: "linear-gradient(135deg, #B795E4, #EFBBF0)", text: "#EFBBF0", border: "rgba(239,187,240,0.3)" },
};

export function ExperienceSection() {
  const [expanded, setExpanded] = useState<number | null>(0);

  return (
    <section id="experience" className="section-padding relative" aria-labelledby="experience-heading">
      <div className="container-max">
        <SectionHeading eyebrow="Experience" title="My Professional" highlight="Journey" subtitle="Places I've worked, shipped code, and grown as an engineer." />

        <div className="relative max-w-3xl mx-auto">
          {/* Timeline line */}
          <div className="absolute left-6 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-[rgba(151,165,238,0.6)] via-[rgba(183,149,228,0.4)] to-transparent" aria-hidden="true" />

          <div className="space-y-6">
            {experience.map((exp, i) => {
              const Icon = typeIcons[exp.type as keyof typeof typeIcons] || Briefcase;
              const colors = typeColors[exp.type as keyof typeof typeColors] || typeColors.work;
              const isOpen = expanded === i;

              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className="relative pl-16 md:pl-20"
                >
                  {/* Timeline dot */}
                  <div className="absolute left-0 top-5 w-12 h-12 md:w-16 md:h-16 flex items-center justify-center" aria-hidden="true">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center neon-glow-sm"
                      style={{ background: colors.gradient }}>
                      <Icon className="w-4 h-4 text-white" />
                    </div>
                  </div>

                  {/* Card */}
                  <div
                    className="glass-card p-5 cursor-pointer transition-all duration-300"
                    onClick={() => setExpanded(isOpen ? null : i)}
                    role="button"
                    aria-expanded={isOpen}
                    tabIndex={0}
                    onKeyDown={e => e.key === "Enter" && setExpanded(isOpen ? null : i)}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <h3 className="font-bold text-foreground">{exp.role}</h3>
                          <span className="text-xs px-2 py-0.5 rounded-full text-white font-medium"
                            style={{ background: colors.gradient }}>
                            {exp.type}
                          </span>
                        </div>
                        <p className="font-medium text-sm mb-2" style={{ color: colors.text }}>{exp.company}</p>
                        <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1"><Calendar className="w-3 h-3" aria-hidden="true" />{exp.duration}</span>
                          <span className="flex items-center gap-1"><MapPin className="w-3 h-3" aria-hidden="true" />{exp.location}</span>
                        </div>
                      </div>
                      <span className="text-muted-foreground hover:text-foreground transition-colors shrink-0 mt-1" aria-hidden="true">
                        {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </span>
                    </div>

                    <motion.div
                      initial={false}
                      animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pt-4 border-t border-[rgba(151,165,238,0.12)] mt-4">
                        <p className="text-sm text-muted-foreground mb-4">{exp.description}</p>
                        <div className="space-y-2 mb-4">
                          {exp.achievements.map(a => (
                            <div key={a} className="flex items-center gap-2 text-sm text-foreground">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#97A5EE] shrink-0" aria-hidden="true" />
                              {a}
                            </div>
                          ))}
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {exp.tech.map(t => (
                            <span key={t} className="skill-tag">{t}</span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
