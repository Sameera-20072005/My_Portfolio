"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon, Menu, X } from "lucide-react";
import { useTheme } from "@/components/layout/ThemeProvider";
import { navLinks } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggle } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setMenuOpen(false); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "py-2.5 border-b"
            : "py-4 bg-transparent"
        )}
        style={scrolled ? { background: "rgba(255,255,255,0.95)", backdropFilter: "blur(20px)", borderBottomColor: "rgba(151,165,238,0.15)", boxShadow: "0 1px 20px rgba(151,165,238,0.1)" } : {}}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="container-max flex items-center justify-between px-4 md:px-8">
          {/* Logo */}
          <a
            href="#home"
            className="flex items-center gap-2.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#97A5EE] rounded-lg"
            aria-label="Sameera T — back to top"
          >
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
              style={{ background: "linear-gradient(135deg, #97A5EE, #B795E4)", boxShadow: "0 4px 12px rgba(151,165,238,0.35)" }}
            >
              <span className="text-white font-black text-sm leading-none">ST</span>
            </div>
            <span className="font-bold text-foreground text-lg hidden sm:block">
              Sameera<span className="gradient-text">.</span>
            </span>
          </a>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-0.5" role="list">
            {navLinks.map(link => (
              <a
                key={link.href}
                href={link.href}
                role="listitem"
                className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground rounded-lg transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#97A5EE]"
                style={{ ["--hover-bg" as string]: "rgba(151,165,238,0.08)" }}
                onMouseEnter={e => (e.currentTarget.style.background = "rgba(151,165,238,0.08)")}
                onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2.5">
            {/* Theme toggle */}
            <button
              onClick={toggle}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              className="w-9 h-9 rounded-xl glass flex items-center justify-center text-muted-foreground hover:text-foreground transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#97A5EE]"
            >
              {theme === "dark"
                ? <Sun className="w-4 h-4" aria-hidden="true" />
                : <Moon className="w-4 h-4" aria-hidden="true" />}
            </button>

            {/* Hire Me CTA */}
            <a
              href="#contact"
              className="hidden md:flex btn-primary text-xs px-4 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#97A5EE]"
            >
              Hire Me
            </a>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMenuOpen(v => !v)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="md:hidden w-9 h-9 rounded-xl glass flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#97A5EE]"
            >
              {menuOpen
                ? <X className="w-4 h-4" aria-hidden="true" />
                : <Menu className="w-4 h-4" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-4 top-[68px] z-40 glass-card p-3 md:hidden"
            role="menu"
            aria-label="Mobile navigation"
          >
            {navLinks.map(link => (
              <a
                key={link.href}
                href={link.href}
                role="menuitem"
                onClick={() => setMenuOpen(false)}
                className="flex items-center py-3 px-4 text-sm text-muted-foreground hover:text-foreground rounded-xl transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#97A5EE]"
                onMouseEnter={e => (e.currentTarget.style.background = "rgba(151,165,238,0.08)")}
                onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 pt-2" style={{ borderTop: "1px solid rgba(151,165,238,0.15)" }}>
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="btn-primary w-full justify-center text-sm"
              >
                Hire Me
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
