"use client";
import { motion } from "framer-motion";
import { Code2, ExternalLink } from "lucide-react";
import { codingPlatforms } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

// Map each platform to a palette-only gradient
const platformGradients: Record<string, string> = {
  GitHub:    "linear-gradient(135deg, #97A5EE, #B795E4)",
  LeetCode:  "linear-gradient(135deg, #95DFF2, #97A5EE)",
  HackerRank:"linear-gradient(135deg, #B795E4, #EFBBF0)",
  SkillRack: "linear-gradient(135deg, #97A5EE, #95DFF2)",
  CodeChef:  "linear-gradient(135deg, #EFBBF0, #B795E4)",
  LinkedIn:  "linear-gradient(135deg, #95DFF2, #97A5EE)",
};

export function CodingProfilesSection() {
  return (
    <section id="coding" className="section-padding relative" aria-labelledby="coding-heading">
      <div className="container-max">
        <SectionHeading
          eyebrow="Coding Platforms"
          title="My Coding"
          highlight="Profiles"
          subtitle="Find me across all major competitive programming and professional platforms."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {codingPlatforms.map((platform, i) => {
            const gradient = platformGradients[platform.name] || platformGradients.GitHub;
            return (
              <motion.div
                key={platform.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="glass-card p-5 hover:neon-glow-sm transition-all duration-300"
              >
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center"
                      style={{ background: gradient }}
                    >
                      <Code2 className="w-5 h-5 text-white" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground text-sm">{platform.name}</h3>
                      <p className="text-xs text-muted-foreground font-mono truncate max-w-[120px]">
                        @{platform.username}
                      </p>
                    </div>
                  </div>

                  <a
                    href={platform.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 rounded-lg glass flex items-center justify-center text-muted-foreground hover:text-[#97A5EE] transition-all duration-200"
                    aria-label={`Visit ${platform.name} profile`}
                  >
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>

                {/* Stats */}
                <div className="space-y-2 mb-4">
                  {platform.stats.map(({ label, value }) => (
                    <div key={label} className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">{label}</span>
                      <span className="text-xs font-semibold text-foreground">{value}</span>
                    </div>
                  ))}
                </div>

                {/* Badges */}
                <div className="flex flex-wrap gap-1.5">
                  {platform.badges.map((badge) => (
                    <span
                      key={badge}
                      className="px-2 py-0.5 rounded-full text-[10px] font-medium text-white"
                      style={{ background: gradient }}
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
