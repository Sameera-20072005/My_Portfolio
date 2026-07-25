"use client";
import { motion } from "framer-motion";
import { User, Target, Code2, Trophy } from "lucide-react";
import { personalInfo, aboutContent } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import Image from "next/image";

const highlightIcons = [Code2, Trophy, Target, User];

export function AboutSection() {
  return (
    <section id="about" className="section-padding relative" style={{ background: "linear-gradient(180deg, rgba(149,223,242,0.04) 0%, rgba(255,255,255,0) 100%)" }} aria-labelledby="about-heading">
      {/* Background glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none" aria-hidden="true">
        <div
          className="w-[600px] h-[400px] rounded-full blur-3xl opacity-[0.04]"
          style={{ background: "radial-gradient(ellipse, rgba(151,165,238,0.5) 0%, transparent 70%)" }}
        />
      </div>

      <div className="container-max">
        <SectionHeading
          eyebrow="About Me"
          title="Who I"
          highlight="Am"
          subtitle="A quick introduction to my background, interests, and goals."
        />

        <div className="grid lg:grid-cols-5 gap-10 xl:gap-14 items-center max-w-5xl mx-auto">
          {/* Avatar column */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-2 flex flex-col items-center gap-6"
          >
            {/* Profile image */}
            <div className="relative w-64 h-80 md:w-72 md:h-96">
              <div
                className="absolute inset-0 rounded-[40%] blur-2xl opacity-25 scale-110"
                style={{ background: "radial-gradient(circle, #97A5EE, #B795E4)" }}
                aria-hidden="true"
              />
              <div className="relative w-full h-full rounded-[40%] overflow-hidden border-2 glass" style={{ borderColor: "rgba(151,165,238,0.4)" }}>
                <Image
                  src={personalInfo.avatar}
                  alt={`Profile photo of ${personalInfo.name}`}
                  fill
                  sizes="288px"
                  className="object-cover object-top"
                  priority
                />
              </div>

            </div>

            {/* Highlight stats */}
            <div className="grid grid-cols-2 gap-3 w-full" role="list" aria-label="Key statistics">
              {aboutContent.highlights.map(({ label, value }, i) => {
                const Icon = highlightIcons[i] ?? Code2;
                return (
                  <motion.div
                    key={label}
                    role="listitem"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.08 }}
                    className="glass-card p-3.5 text-center transition-all duration-300"
                  >
                    <Icon className="w-4 h-4 text-[#97A5EE] mx-auto mb-1.5" aria-hidden="true" />
                    <p className="text-lg font-bold text-foreground">{value}</p>
                    <p className="text-[10px] text-muted-foreground leading-tight mt-0.5">{label}</p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Text column */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-3 space-y-5"
          >
            {/* Bio paragraphs */}
            <div className="glass-card p-6 space-y-4">
              <p className="text-foreground/90 leading-relaxed text-sm md:text-base">
                {aboutContent.intro}
              </p>
              <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
                {aboutContent.passion}
              </p>
              <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
                {aboutContent.competitive}
              </p>
            </div>

            {/* Career objective */}
            <div
              className="glass-card p-5"
              style={{ borderColor: "rgba(151,165,238,0.3)" }}
            >
              <div className="flex items-center gap-2 mb-3">
                <Target className="w-4 h-4 text-[#97A5EE]" aria-hidden="true" />
                <span className="text-sm font-semibold text-foreground">Career Objective</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {aboutContent.objective}
              </p>
            </div>

            {/* CTA row */}
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={personalInfo.resume}
                download
                className="btn-primary"
                aria-label="Download resume PDF"
              >
                Download Resume
              </a>
              <a
                href="#contact"
                className="btn-secondary"
                aria-label="Go to contact section"
              >
                Get in Touch
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
