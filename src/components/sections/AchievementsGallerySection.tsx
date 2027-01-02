"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ImageIcon, X, Trophy, Award } from "lucide-react";
import { hackathonImages, certificateImages } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

type GalleryItem = { id: number; image: string; label?: string };

const TABS = [
  { key: "hackathons",   label: "Hackathons",   icon: Trophy, gradient: "linear-gradient(135deg, #97A5EE, #B795E4)" },
  { key: "certificates", label: "Certificates", icon: Award,  gradient: "linear-gradient(135deg, #95DFF2, #97A5EE)" },
] as const;

type TabKey = (typeof TABS)[number]["key"];

// ── Single image card ─────────────────────────────────────────────────────────
function GalleryCard({ item, index, onClick }: { item: GalleryItem; index: number; onClick: () => void }) {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.35, delay: index * 0.04 }}
      whileHover={{ y: -5, scale: 1.03 }}
      className="glass-card overflow-hidden cursor-pointer group transition-all duration-300 aspect-[4/3]"
      onClick={onClick}
    >
      <div className="relative w-full h-full">
        {(!loaded || errored) && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2"
            style={{ background: "linear-gradient(135deg, rgba(151,165,238,0.1), rgba(183,149,228,0.1))" }}>
            <ImageIcon className="w-8 h-8 text-[rgba(151,165,238,0.4)]" />
            <span className="text-[10px] text-muted-foreground font-mono">[ Add image ]</span>
          </div>
        )}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={item.image}
          alt={item.label || `Gallery image ${item.id}`}
          className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ${
            loaded && !errored ? "opacity-100" : "opacity-0"
          }`}
          onLoad={() => setLoaded(true)}
          onError={() => setErrored(true)}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[rgba(151,165,238,0.3)] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        {item.label && (
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-3 pb-3 pt-8">
            <p className="text-sm font-medium leading-snug text-white drop-shadow-md">{item.label}</p>
          </div>
        )}
      </div>
    </motion.div>
  );
}

// ── Lightbox ──────────────────────────────────────────────────────────────────
function Lightbox({ item, onClose }: { item: GalleryItem; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 backdrop-blur-sm"
      style={{ background: "rgba(149,223,242,0.08)" }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.85, y: 30 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.85, y: 30 }}
        transition={{ ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="glass-card max-w-3xl w-full overflow-hidden"
      >
        <div className="relative" style={{ minHeight: "320px" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={item.image}
            alt={item.label || `Gallery image ${item.id}`}
            className="w-full max-h-[70vh] object-contain"
            onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }}
          />
          <button
            onClick={onClose}
            className="absolute top-3 right-3 w-8 h-8 rounded-lg glass flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        {item.label && <p className="px-4 py-3 text-sm text-foreground">{item.label}</p>}
      </motion.div>
    </motion.div>
  );
}

// ── Main section ──────────────────────────────────────────────────────────────
export function AchievementsGallerySection() {
  const [activeTab, setActiveTab] = useState<TabKey>("hackathons");
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);

  const items = activeTab === "hackathons" ? hackathonImages : certificateImages;
  const gridCols =
    activeTab === "hackathons"
      ? "grid-cols-2 sm:grid-cols-3"
      : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5";

  return (
    <section id="gallery" className="section-padding relative">
      {/* Background glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div
          className="w-[500px] h-[300px] rounded-full blur-3xl opacity-[0.06]"
          style={{ background: "radial-gradient(ellipse, rgba(151,165,238,0.8) 0%, transparent 70%)" }}
        />
      </div>

      <div className="container-max">
        <SectionHeading
          eyebrow="Gallery"
          title="Achievement"
          highlight="Showcase"
          subtitle="Hackathon moments and certifications that mark my journey."
        />

        {/* Tab switcher */}
        <div className="flex justify-center gap-3 mb-10">
          {TABS.map(({ key, label, icon: Icon, gradient }) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                activeTab === key ? "text-white shadow-lg" : "glass text-muted-foreground hover:text-foreground"
              }`}
              style={activeTab === key ? { background: gradient } : {}}
            >
              <Icon className="w-4 h-4" />
              {label}
              <span
                className={`ml-1 text-xs px-1.5 py-0.5 rounded-full ${
                  activeTab === key ? "bg-white/20" : "glass"
                }`}
              >
                {key === "hackathons" ? hackathonImages.length : certificateImages.length}
              </span>
            </button>
          ))}
        </div>

        {/* Gallery grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35 }}
            className={`grid ${gridCols} gap-4`}
          >
            {items.map((item, i) => (
              <GalleryCard
                key={item.id}
                item={item}
                index={i}
                onClick={() => setLightbox(item)}
              />
            ))}
          </motion.div>
        </AnimatePresence>


      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && <Lightbox item={lightbox} onClose={() => setLightbox(null)} />}
      </AnimatePresence>
    </section>
  );
}
