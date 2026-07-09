"use client";
import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, ExternalLink, Search, X, ChevronRight, Layers, Zap, BarChart3, ImageIcon } from "lucide-react";
import Image from "next/image";
import { projects } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

const allCategories = ["All", ...Array.from(new Set(projects.map(p => p.category)))];

function ProjectImageOrPlaceholder({ src, alt, fill, sizes, className }: { src: string; alt: string; fill?: boolean; sizes?: string; className?: string }) {
  const isPlaceholder = src.includes("/projects/project");
  if (isPlaceholder) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center gap-2"
        style={{ background: "linear-gradient(135deg, rgba(149,223,242,0.08), rgba(151,165,238,0.08))" }}>
        <ImageIcon className="w-8 h-8 text-[rgba(151,165,238,0.3)]" aria-hidden="true" />
        <span className="text-[10px] text-muted-foreground font-mono">[ Add project image ]</span>
      </div>
    );
  }
  return <Image src={src} alt={alt} fill={fill} sizes={sizes} className={className} />;
}

function ProjectModal({ project, onClose }: { project: typeof projects[0]; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 backdrop-blur-sm"
      style={{ background: "rgba(149,223,242,0.06)" }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} details`}
    >
      <motion.div
        initial={{ scale: 0.9, y: 40 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 40 }}
        transition={{ ease: [0.22, 1, 0.36, 1] }}
        onClick={e => e.stopPropagation()}
        className="glass-card max-w-3xl w-full max-h-[90vh] overflow-y-auto p-8"
      >
        <div className="flex items-start justify-between mb-6">
          <div>
            <span className="text-xs text-[#97A5EE] font-mono mb-1 block">{project.category}</span>
            <h3 className="text-2xl font-bold text-foreground">{project.title}</h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="w-8 h-8 rounded-lg glass flex items-center justify-center text-muted-foreground hover:text-foreground">
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Image */}
        <div className="relative h-48 rounded-xl overflow-hidden mb-6">
          <ProjectImageOrPlaceholder
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, 700px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[rgba(149,223,242,0.3)] to-transparent" aria-hidden="true" />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {[
            { icon: Zap, label: "Problem", content: project.problem },
            { icon: BarChart3, label: "Results", content: project.results },
            { icon: Layers, label: "Architecture", content: project.architecture },
            { icon: ChevronRight, label: "Future Scope", content: project.futureScope },
          ].map(({ icon: Icon, label, content }) => (
            <div key={label} className="glass p-4 rounded-xl">
              <div className="flex items-center gap-2 mb-2">
                <Icon className="w-4 h-4 text-[#97A5EE]" aria-hidden="true" />
                <span className="text-sm font-semibold text-foreground">{label}</span>
              </div>
              <p className="text-sm text-muted-foreground">{content}</p>
            </div>
          ))}
        </div>

        {/* Features */}
        <div className="mt-6">
          <h4 className="text-sm font-semibold text-foreground mb-3">Key Features</h4>
          <div className="flex flex-wrap gap-2">
            {project.features.map(f => (
              <span key={f} className="px-3 py-1 rounded-full glass border border-[rgba(151,165,238,0.25)] text-xs text-[#97A5EE]">{f}</span>
            ))}
          </div>
        </div>

        {/* Tech stack */}
        <div className="mt-4">
          <h4 className="text-sm font-semibold text-foreground mb-3">Tech Stack</h4>
          <div className="flex flex-wrap gap-2">
            {project.tech.map(t => (
              <span key={t} className="skill-tag">{t}</span>
            ))}
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-4 mt-8">
          <a href={project.github} target="_blank" rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl glass text-foreground text-sm font-medium transition-colors">
            <Github className="w-4 h-4" aria-hidden="true" /> GitHub
          </a>
          <a href={project.live} target="_blank" rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-white text-sm font-medium"
            style={{ background: "linear-gradient(135deg, #97A5EE, #B795E4)" }}>
            <ExternalLink className="w-4 h-4" aria-hidden="true" /> Live Demo
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}

function ProjectCard({ project, onClick }: { project: typeof projects[0]; onClick: () => void }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="glass-card overflow-hidden group cursor-pointer transition-all duration-300"
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={e => e.key === "Enter" && onClick()}
      aria-label={`View ${project.title} details`}
    >
      {/* Image */}
      <div className="relative h-44 overflow-hidden">
        <ProjectImageOrPlaceholder
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[rgba(151,165,238,0.5)] via-transparent to-transparent" aria-hidden="true" />
        <div className="absolute top-3 left-3">
          <span className="px-2 py-1 rounded-md glass text-xs text-[#97A5EE] border border-[rgba(151,165,238,0.25)]">{project.category}</span>
        </div>
        {project.featured && (
          <div className="absolute top-3 right-3">
            <span className="px-2 py-1 rounded-md text-white text-xs font-medium"
              style={{ background: "linear-gradient(135deg, #97A5EE, #B795E4)" }}>Featured</span>
          </div>
        )}
        {(project as { placeholder?: boolean }).placeholder && (
          <div className="absolute top-3 right-3">
            <span className="px-2 py-1 rounded-md text-white text-xs"
              style={{ background: "rgba(239,187,240,0.7)" }}>Coming Soon</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-bold text-foreground mb-2 group-hover:text-[#97A5EE] transition-colors">{project.title}</h3>
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{project.description}</p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tech.slice(0, 4).map(t => (
            <span key={t} className="skill-tag">{t}</span>
          ))}
          {project.tech.length > 4 && <span className="skill-tag">+{project.tech.length - 4}</span>}
        </div>

        {/* Footer */}
        <div className="flex items-center gap-3 pt-4 border-t border-[rgba(151,165,238,0.12)]">
          <a href={project.github} onClick={e => e.stopPropagation()} target="_blank" rel="noopener noreferrer"
            aria-label={`${project.title} GitHub repository`}
            className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors">
            <Github className="w-3.5 h-3.5" aria-hidden="true" /> Code
          </a>
          <a href={project.live} onClick={e => e.stopPropagation()} target="_blank" rel="noopener noreferrer"
            aria-label={`${project.title} live demo`}
            className="flex items-center gap-1 text-xs text-muted-foreground hover:text-[#97A5EE] transition-colors">
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" /> Demo
          </a>
          <span className="ml-auto text-xs text-[#97A5EE] group-hover:translate-x-1 transition-transform" aria-hidden="true">View Details →</span>
        </div>
      </div>
    </motion.div>
  );
}

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  const filtered = useMemo(() => projects.filter(p => {
    const matchCat = activeCategory === "All" || p.category === activeCategory;
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  }), [activeCategory, search]);

  return (
    <section id="projects" className="section-padding relative" aria-labelledby="projects-heading">
      <div className="container-max">
        <SectionHeading eyebrow="Projects" title="Things I've" highlight="Built" subtitle="A selection of projects that showcase my skills and passion for building." />

        {/* Search and filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-10">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" aria-hidden="true" />
            <input
              type="text"
              placeholder="Search projects..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              aria-label="Search projects"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl glass border border-[rgba(151,165,238,0.2)] text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-[rgba(151,165,238,0.5)] bg-transparent"
            />
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
            {allCategories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                aria-pressed={activeCategory === cat}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#97A5EE] ${
                  activeCategory === cat
                    ? "text-white"
                    : "glass text-muted-foreground hover:text-foreground"
                }`}
                style={activeCategory === cat ? { background: "linear-gradient(135deg, #97A5EE, #B795E4)" } : {}}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects grid */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filtered.map(project => (
              <ProjectCard key={project.id} project={project} onClick={() => setSelectedProject(project)} />
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-muted-foreground">
            No projects match your search. Try a different query.
          </div>
        )}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedProject && <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />}
      </AnimatePresence>
    </section>
  );
}
