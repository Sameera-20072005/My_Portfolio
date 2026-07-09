"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Award, X, CheckCircle2 } from "lucide-react";
import { certifications } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

const categoryColors: Record<string, string> = {
  DSA:         "linear-gradient(135deg, #95DFF2, #97A5EE)",
  Data:        "linear-gradient(135deg, #97A5EE, #B795E4)",
  Other:       "linear-gradient(135deg, #B795E4, #EFBBF0)",
  Programming: "linear-gradient(135deg, #95DFF2, #B795E4)",
  Tools:       "linear-gradient(135deg, #EFBBF0, #97A5EE)",
  Cloud:       "linear-gradient(135deg, #97A5EE, #95DFF2)",
};

export function CertificationsSection() {
  const [selected, setSelected] = useState<typeof certifications[0] | null>(null);

  return (
    <section id="certifications" className="section-padding relative" style={{ background: "linear-gradient(180deg, rgba(151,165,238,0.04) 0%, rgba(255,255,255,0) 100%)" }} aria-labelledby="certifications-heading">
      <div className="container-max">
        <SectionHeading eyebrow="Certifications" title="Verified" highlight="Expertise" subtitle="Industry-recognized certifications that validate my skills." />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ scale: 1.03, y: -4 }}
              onClick={() => setSelected(cert)}
              className="glass-card p-5 cursor-pointer group transition-all duration-300"
              role="button"
              tabIndex={0}
              onKeyDown={e => e.key === "Enter" && setSelected(cert)}
              aria-label={`View ${cert.name} certificate details`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform"
                  style={{ background: categoryColors[cert.category] || categoryColors.DSA }}>
                  <Award className="w-6 h-6 text-white" aria-hidden="true" />
                </div>
                {cert.verified && (
                  <div className="flex items-center gap-1 text-xs text-[#97A5EE]">
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    Verified
                  </div>
                )}
              </div>

              <h3 className="font-bold text-foreground mb-1 group-hover:text-[#97A5EE] transition-colors">{cert.name}</h3>
              <p className="text-sm text-[#B795E4] mb-3">{cert.issuer}</p>

              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span className="px-2 py-0.5 rounded-full text-white font-medium"
                  style={{ background: categoryColors[cert.category] || categoryColors.DSA }}>
                  {cert.category}
                </span>
                <span>{cert.date}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 backdrop-blur-sm"
            style={{ background: "rgba(149,223,242,0.08)" }}
            onClick={() => setSelected(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${selected.name} details`}
          >
            <motion.div
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 30 }}
              onClick={e => e.stopPropagation()}
              className="glass-card max-w-md w-full p-8 text-center"
            >
              <div className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 neon-glow"
                style={{ background: categoryColors[selected.category] || categoryColors.DSA }}>
                <Award className="w-10 h-10 text-white" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">{selected.name}</h3>
              <p className="text-[#97A5EE] mb-1">{selected.issuer}</p>
              <p className="text-sm text-muted-foreground mb-6">Issued: {selected.date}</p>

              <button
                onClick={() => setSelected(null)}
                className="btn-secondary w-full justify-center"
              >
                <X className="w-4 h-4" aria-hidden="true" /> Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
