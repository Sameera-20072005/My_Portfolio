"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { skills } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

const categoryAccents: Record<string, string> = {
  "Programming Languages": "#95DFF2",
  "Web Technologies":      "#97A5EE",
  "Databases":             "#B795E4",
  "AI & Data Science":     "#EFBBF0",
  "Tools & Platforms":     "#FCD1F5",
  "Core Concepts":         "#97A5EE",
};

const categoryGradients: Record<string, string> = {
  "Programming Languages": "from-[#95DFF2] to-[#97A5EE]",
  "Web Technologies":      "from-[#97A5EE] to-[#B795E4]",
  "Databases":             "from-[#B795E4] to-[#EFBBF0]",
  "AI & Data Science":     "from-[#95DFF2] to-[#B795E4]",
  "Tools & Platforms":     "from-[#EFBBF0] to-[#97A5EE]",
  "Core Concepts":         "from-[#97A5EE] to-[#95DFF2]",
};

const categories = Object.keys(skills);

export function SkillsSection() {
  const [active, setActive] = useState<string>("All");
  const allCategories = ["All", ...categories];

  const filtered =
    active === "All"
      ? Object.entries(skills)
      : Object.entries(skills).filter(([k]) => k === active);

  return (
    <section id="skills" className="section-padding relative" style={{ background: "linear-gradient(180deg, rgba(151,165,238,0.04) 0%, rgba(255,255,255,0) 100%)" }} aria-labelledby="skills-heading">
      <div className="container-max">
        <SectionHeading
          eyebrow="Skills"
          title="My Technical"
          highlight="Ecosystem"
          subtitle="Technologies and tools I use to bring ideas to life."
        />

        {/* Filter tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12" role="tablist" aria-label="Skill categories">
          {allCategories.map(cat => (
            <button
              key={cat}
              role="tab"
              aria-selected={active === cat}
              onClick={() => setActive(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#97A5EE] ${
                active === cat
                  ? "text-white"
                  : "glass text-muted-foreground hover:text-foreground"
              }`}
              style={active === cat ? { background: "linear-gradient(135deg, #97A5EE, #B795E4)" } : {}}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skills grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-5"
            role="tabpanel"
          >
            {filtered.map(([category, skillList]) => (
              <motion.div
                key={category}
                layout
                className="glass-card p-6 group"
                whileHover={{ scale: 1.02, y: -4 }}
                transition={{ duration: 0.25 }}
              >
                {/* Category header */}
                <div className="flex items-center gap-3 mb-5">
                  <div
                    className={`w-3 h-3 rounded-full bg-gradient-to-r ${categoryGradients[category] ?? "from-[#46E62F] to-[#42A637]"}`}
                    aria-hidden="true"
                  />
                  <h3 className="font-semibold text-foreground text-sm">{category}</h3>
                  <span className="ml-auto text-xs text-muted-foreground">{skillList.length} skills</span>
                </div>

                {/* Skill tags */}
                <div className="flex flex-wrap gap-2" role="list" aria-label={`${category} skills`}>
                  {skillList.map((skill, i) => (
                    <motion.span
                      key={skill}
                      role="listitem"
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.04 }}
                      className="skill-tag cursor-default"
                      style={{ "--accent-color": categoryAccents[category] } as React.CSSProperties}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Footer note */}
        <div className="mt-14 flex justify-center">
          <p className="text-sm text-muted-foreground flex items-center gap-2">
            And always learning more
            <motion.span
              animate={{ x: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-[#97A5EE]"
              aria-hidden="true"
            >→</motion.span>
          </p>
        </div>
      </div>
    </section>
  );
}
