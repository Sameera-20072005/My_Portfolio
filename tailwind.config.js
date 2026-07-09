/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
      },
      colors: {
        background:  "hsl(var(--background))",
        foreground:  "hsl(var(--foreground))",
        card: {
          DEFAULT:    "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        primary: {
          DEFAULT:    "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT:    "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT:    "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT:    "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        border: "hsl(var(--border))",
        input:  "hsl(var(--input))",
        ring:   "hsl(var(--ring))",
        /* Brand palette */
        brand: {
          blue:   "#95DFF2",
          vista:  "#97A5EE",
          wisteria: "#B795E4",
          plum:   "#EFBBF0",
          pink:   "#FCD1F5",
          white:  "#FFFFFF",
          text:   "#2d3561",
          muted:  "#7a82b0",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      animation: {
        "aurora":       "aurora 10s ease-in-out infinite alternate",
        "float":        "float 6s ease-in-out infinite",
        "pulse-ring":   "pulse-ring 3s ease-in-out infinite",
        "spin-slow":    "spin 20s linear infinite",
        "pulse-slow":   "pulse 4s ease-in-out infinite",
        "gradient-x":   "gradient-x 5s ease infinite",
        "shimmer":      "shimmer 2.5s linear infinite",
        "slide-up":     "slide-up 0.5s ease forwards",
        "fade-in":      "fade-in 0.4s ease forwards",
      },
      keyframes: {
        aurora: {
          "0%":   { backgroundPosition: "0% 50%",   transform: "scale(1) rotate(0deg)" },
          "50%":  { backgroundPosition: "100% 50%", transform: "scale(1.06) rotate(1deg)" },
          "100%": { backgroundPosition: "0% 50%",   transform: "scale(1) rotate(0deg)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%":      { transform: "translateY(-18px)" },
        },
        "pulse-ring": {
          "0%":   { transform: "scale(0.95)", opacity: "0.7" },
          "50%":  { transform: "scale(1.05)", opacity: "0.4" },
          "100%": { transform: "scale(0.95)", opacity: "0.7" },
        },
        "gradient-x": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%":      { backgroundPosition: "100% 50%" },
        },
        shimmer: {
          "0%":   { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition:  "200% 0" },
        },
        "slide-up": {
          from: { opacity: "0", transform: "translateY(24px)" },
          to:   { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to:   { opacity: "1" },
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":  "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "hero-gradient":   "linear-gradient(135deg, #FCD1F5 0%, #EFBBF0 35%, #B795E4 65%, #97A5EE 100%)",
      },
      boxShadow: {
        "brand-sm":  "0 0 8px rgba(151,165,238,0.35), 0 0 20px rgba(183,149,228,0.12)",
        "brand-md":  "0 0 12px rgba(151,165,238,0.4), 0 0 32px rgba(183,149,228,0.15)",
        "brand-lg":  "0 0 20px rgba(151,165,238,0.5), 0 0 60px rgba(183,149,228,0.2)",
        "card":      "0 4px 24px rgba(151,165,238,0.12)",
        "card-hover":"0 8px 32px rgba(151,165,238,0.22)",
      },
    },
  },
  plugins: [],
};
