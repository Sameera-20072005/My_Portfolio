"use client";

export function AuroraBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {/* Base — clean white light mode */}
      <div
        className="absolute inset-0 transition-colors duration-500"
        style={{ background: "#ffffff" }}
      />

      {/* Dark mode overlay */}
      <div
        className="absolute inset-0 opacity-0 dark:opacity-100 transition-opacity duration-500"
        style={{ background: "linear-gradient(160deg, #1a1030 0%, #1c1540 40%, #1a2050 70%, #152030 100%)" }}
      />

      {/* Soft pastel blob 1 — top-left blue */}
      <div
        className="absolute -top-[30%] -left-[15%] w-[70%] h-[70%] rounded-full opacity-25 blur-3xl animate-aurora"
        style={{ background: "radial-gradient(circle, rgba(149,223,242,0.5) 0%, rgba(151,165,238,0.2) 50%, transparent 70%)" }}
      />
      {/* Soft pastel blob 2 — top-right wisteria */}
      <div
        className="absolute -top-[15%] -right-[15%] w-[55%] h-[55%] rounded-full opacity-20 blur-3xl animate-aurora"
        style={{ background: "radial-gradient(circle, rgba(183,149,228,0.35) 0%, rgba(239,187,240,0.15) 50%, transparent 70%)", animationDelay: "-4s" }}
      />
      {/* Soft pastel blob 3 — bottom pink */}
      <div
        className="absolute -bottom-[15%] left-[25%] w-[45%] h-[45%] rounded-full opacity-18 blur-3xl animate-aurora"
        style={{ background: "radial-gradient(circle, rgba(252,209,245,0.35) 0%, rgba(239,187,240,0.15) 50%, transparent 70%)", animationDelay: "-8s" }}
      />

      {/* Subtle dot grid */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: `radial-gradient(circle, rgba(151,165,238,0.8) 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
        }}
      />
    </div>
  );
}
