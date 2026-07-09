"use client";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { Github, Linkedin, Download, Mail, ArrowDown, MapPin } from "lucide-react";
import { personalInfo } from "@/data/portfolio";
import dynamic from "next/dynamic";

const HeroCanvas = dynamic(
  () => import("./HeroCanvas").then(m => ({ default: m.HeroCanvas })),
  { ssr: false }
);

const socials = [
  { icon: Github,   href: personalInfo.github,   label: "GitHub" },
  { icon: Linkedin, href: personalInfo.linkedin, label: "LinkedIn" },
];

const container = {
  initial: {},
  animate: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
};
const item = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
};

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
      aria-label="Introduction"
    >
      {/* Decorative right side */}
      <div className="absolute right-0 top-0 w-full md:w-1/2 h-full pointer-events-none" aria-hidden="true">
        <HeroCanvas />
      </div>

      {/* Left radial glow */}
      <div
        className="absolute left-[-10%] top-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-3xl opacity-10 pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(151,165,238,0.5) 0%, transparent 65%)" }}
        aria-hidden="true"
      />

      {/* Floating accent dots */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        {[
          { top: "15%", left: "8%",  size: 6,  delay: 0,   color: "#95DFF2" },
          { top: "70%", left: "5%",  size: 4,  delay: 1.5, color: "#97A5EE" },
          { top: "40%", left: "92%", size: 5,  delay: 0.8, color: "#B795E4" },
          { top: "80%", left: "88%", size: 3,  delay: 2.2, color: "#EFBBF0" },
          { top: "25%", left: "75%", size: 4,  delay: 1.1, color: "#FCD1F5" },
        ].map((dot, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              top: dot.top, left: dot.left,
              width: dot.size, height: dot.size,
              background: dot.color,
              opacity: 0.5,
            }}
            animate={{ y: [0, -12, 0], opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 3 + i * 0.5, repeat: Infinity, delay: dot.delay, ease: "easeInOut" }}
          />
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 container-max section-padding w-full">
        <motion.div
          variants={container}
          initial="initial"
          animate="animate"
          className="max-w-2xl"
        >
          {/* Available badge */}
          <motion.div variants={item}>
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-7 text-sm font-medium"
              style={{
                background: "rgba(151,165,238,0.12)",
                border: "1px solid rgba(151,165,238,0.4)",
                color: "#97A5EE",
              }}
            >
              <span className="w-2 h-2 rounded-full bg-[#97A5EE] animate-pulse" aria-hidden="true" />
              Available for opportunities
            </div>
          </motion.div>

          {/* Greeting */}
          <motion.p variants={item} className="text-muted-foreground text-base md:text-lg mb-2 font-mono tracking-wide">
            Hello, I&apos;m
          </motion.p>

          {/* Name */}
          <motion.h1
            variants={item}
            className="text-6xl md:text-8xl font-black mb-4 leading-[0.9] tracking-tight"
          >
            <span className="gradient-text glow-text">{personalInfo.name}</span>
          </motion.h1>

          {/* Typewriter roles */}
          <motion.div
            variants={item}
            className="text-xl md:text-2xl font-semibold text-foreground/75 mb-6 h-8 md:h-9"
            aria-label="Professional roles"
          >
            <TypeAnimation
              sequence={personalInfo.roles.flatMap(role => [role, 2200])}
              wrapper="span"
              cursor
              repeat={Infinity}
            />
          </motion.div>

          {/* Bio */}
          <motion.p
            variants={item}
            className="text-muted-foreground text-base md:text-lg leading-relaxed mb-8 max-w-xl"
          >
            {personalInfo.bio}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div variants={item} className="flex flex-wrap gap-3 mb-10">
            <a
              href={personalInfo.resume}
              download
              className="btn-primary"
              aria-label="Download resume PDF"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              Download Resume
            </a>
            <a
              href="#contact"
              className="btn-secondary"
              aria-label="Go to contact section"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              Contact Me
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium text-muted-foreground hover:text-foreground transition-all duration-300"
              style={{ background: "rgba(151,165,238,0.06)" }}
              aria-label="View my projects"
            >
              View Projects →
            </a>
          </motion.div>

          {/* Social links + location */}
          <motion.div variants={item} className="flex items-center gap-4 flex-wrap">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit my ${label} profile`}
                className="w-10 h-10 rounded-xl glass flex items-center justify-center text-muted-foreground hover:text-[#97A5EE] hover:scale-110 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#97A5EE]"
                style={{ borderColor: "rgba(151,165,238,0.3)" }}
              >
                <Icon className="w-4 h-4" aria-hidden="true" />
              </a>
            ))}
            <div className="h-px w-10 bg-gradient-to-r from-[rgba(151,165,238,0.5)] to-transparent" aria-hidden="true" />
            <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <MapPin className="w-3.5 h-3.5 text-[#97A5EE]" aria-hidden="true" />
              {personalInfo.location}
            </span>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        aria-hidden="true"
      >
        <span className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground/50 font-mono">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          className="w-6 h-10 rounded-full flex items-start justify-center pt-2"
          style={{ border: "1px solid rgba(151,165,238,0.35)" }}
        >
          <div className="w-1 h-2 rounded-full bg-[#97A5EE] opacity-70" />
        </motion.div>
        <ArrowDown className="w-3.5 h-3.5 text-muted-foreground/40" />
      </motion.div>
    </section>
  );
}
