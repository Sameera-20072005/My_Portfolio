"use client";
import { Github, Linkedin, Mail, Heart, ArrowUp } from "lucide-react";
import { personalInfo, navLinks } from "@/data/portfolio";

const socials = [
  { icon: Github, href: personalInfo.github, label: "GitHub" },
  { icon: Linkedin, href: personalInfo.linkedin, label: "LinkedIn" },
  { icon: Mail, href: `mailto:${personalInfo.email}`, label: "Email" },
];

export function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative mt-20" style={{ borderTop: "1px solid rgba(151,165,238,0.15)", background: "rgba(255,255,255,0.98)" }}>
      {/* Top accent line */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-px"
        style={{ background: "linear-gradient(to right, transparent, rgba(151,165,238,0.5), transparent)" }}
        aria-hidden="true"
      />

      <div className="container-max section-padding py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, #97A5EE, #B795E4)" }}
              >
                <span className="text-white font-black text-xs">ST</span>
              </div>
              <span className="font-bold text-foreground text-lg">ST<span className="gradient-text">.</span></span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs mb-6">
              {personalInfo.tagline} Building beautiful, fast, and intelligent software that makes a difference.
            </p>
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl glass flex items-center justify-center text-muted-foreground hover:text-[#97A5EE] hover:scale-110 transition-all duration-300"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-semibold text-foreground mb-4 text-sm">Navigation</h4>
            <ul className="space-y-2">
              {navLinks.map(link => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-foreground mb-4 text-sm">Contact</h4>
            <ul className="space-y-2">
              <li>
                <a href={`mailto:${personalInfo.email}`} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  {personalInfo.email}
                </a>
              </li>
              <li><span className="text-sm text-muted-foreground">{personalInfo.location}</span></li>
              <li>
                <a href={personalInfo.resume} download className="text-sm text-[#97A5EE] hover:text-[#B795E4] transition-colors">
                  Download Resume →
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col md:flex-row items-center justify-between pt-8 gap-4"
          style={{ borderTop: "1px solid rgba(151,165,238,0.12)" }}
        >
          <p className="text-sm text-muted-foreground flex items-center gap-1.5">
            © {new Date().getFullYear()} {personalInfo.name}. Built with{" "}
            <Heart className="w-3.5 h-3.5 text-[#EFBBF0] fill-[#EFBBF0]" aria-hidden="true" />
            {" "}using Next.js &amp; Framer Motion
          </p>
          <button
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="w-9 h-9 rounded-xl glass flex items-center justify-center text-muted-foreground hover:text-[#97A5EE] hover:scale-110 transition-all duration-300"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
