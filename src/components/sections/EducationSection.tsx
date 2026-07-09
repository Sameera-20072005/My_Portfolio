"use client";
import { motion } from "framer-motion";
import { GraduationCap, Calendar, Star, Trophy } from "lucide-react";
import { education } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function EducationSection() {
  return (
    <section id="education" className="section-padding relative" aria-labelledby="education-heading">
      <div className="container-max">
        <SectionHeading eyebrow="Education" title="Academic" highlight="Foundation" subtitle="The institutions and experiences that shaped my technical thinking." />

        <div className="max-w-3xl mx-auto space-y-6">
          {education.map((edu, i) => (
            <motion.div
              key={edu.institution}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="glass-card p-6 group transition-all duration-300"
            >
              <div className="flex items-start gap-5">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform"
                  style={{ background: "linear-gradient(135deg, #97A5EE, #B795E4)" }}>
                  <GraduationCap className="w-6 h-6 text-white" aria-hidden="true" />
                </div>

                <div className="flex-1">
                  <h3 className="font-bold text-foreground text-lg mb-1">{edu.institution}</h3>
                  <p className="text-[#97A5EE] font-medium mb-2">{edu.degree}</p>

                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-3">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#B795E4]" aria-hidden="true" />
                      {edu.duration}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Star className="w-3.5 h-3.5 text-[#EFBBF0]" aria-hidden="true" />
                      {edu.grade}
                    </span>
                  </div>

                  <p className="text-sm text-muted-foreground mb-4">{edu.description}</p>

                  <div className="flex flex-wrap gap-2">
                    {edu.achievements.map(a => (
                      <span key={a} className="flex items-center gap-1.5 px-3 py-1 rounded-full glass border border-[rgba(151,165,238,0.25)] text-xs text-[#97A5EE]">
                        <Trophy className="w-3 h-3" aria-hidden="true" />
                        {a}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
