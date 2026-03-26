/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,jsx}",
    "./src/components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef5ff",
          100: "#d9e8ff",
          200: "#bbd7ff",
          300: "#8cbeff",
          400: "#569aff",
          500: "#2b72ff",
          600: "#1a5cf5",
          700: "#1347e1",
          800: "#163ab6",
          900: "#18358f",
          950: "#142257",
        },
        cyan: {
          400: "#22d3ee",
          500: "#06b6d4",
        },
        slate: {
          50: "#f8fafc",
          100: "#f1f5f9",
          150: "#eaeff5",
          200: "#e2e8f0",
          300: "#cbd5e1",
          400: "#94a3b8",
          500: "#64748b",
          600: "#475569",
          700: "#334155",
          800: "#1e293b",
          900: "#0f172a",
          950: "#020617",
        },
      },
      fontFamily: {
        sans: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      fontSize: {
        "display-xl": ["4.5rem", { lineHeight: "1.05", letterSpacing: "-0.03em", fontWeight: "700" }],
        "display-lg": ["3.5rem", { lineHeight: "1.08", letterSpacing: "-0.025em", fontWeight: "700" }],
        "display-md": ["2.5rem", { lineHeight: "1.12", letterSpacing: "-0.02em", fontWeight: "600" }],
        "display-sm": ["2rem", { lineHeight: "1.15", letterSpacing: "-0.015em", fontWeight: "600" }],
        "heading":    ["1.5rem", { lineHeight: "1.25", letterSpacing: "-0.01em", fontWeight: "600" }],
        "subheading": ["1.125rem", { lineHeight: "1.4", letterSpacing: "-0.005em", fontWeight: "500" }],
        "body-lg":    ["1.125rem", { lineHeight: "1.7", fontWeight: "400" }],
        "body":       ["1rem",     { lineHeight: "1.7", fontWeight: "400" }],
        "body-sm":    ["0.875rem", { lineHeight: "1.6", fontWeight: "400" }],
        "caption":    ["0.8125rem",{ lineHeight: "1.5", fontWeight: "500" }],
        "overline":   ["0.75rem",  { lineHeight: "1.5", letterSpacing: "0.08em", fontWeight: "600" }],
      },
      spacing: {
        18: "4.5rem",
        22: "5.5rem",
        26: "6.5rem",
        30: "7.5rem",
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
        "4xl": "2rem",
      },
      boxShadow: {
        "card": "0 1px 3px rgba(0,0,0,0.04), 0 4px 12px rgba(0,0,0,0.03)",
        "card-hover": "0 4px 16px rgba(0,0,0,0.06), 0 12px 40px rgba(0,0,0,0.04)",
        "elevated": "0 8px 32px rgba(0,0,0,0.08), 0 2px 8px rgba(0,0,0,0.04)",
        "glow-brand": "0 0 48px rgba(27,105,255,0.12), 0 0 96px rgba(27,105,255,0.06)",
        "glow-cyan": "0 0 48px rgba(6,182,212,0.12), 0 0 96px rgba(6,182,212,0.06)",
        "inner-light": "inset 0 1px 0 0 rgba(255,255,255,0.8)",
      },
      animation: {
        "fade-in": "fadeIn 0.8s cubic-bezier(0.16,1,0.3,1) forwards",
        "slide-up": "slideUp 0.8s cubic-bezier(0.16,1,0.3,1) forwards",
        "slide-right": "slideRight 0.8s cubic-bezier(0.16,1,0.3,1) forwards",
        "scale-in": "scaleIn 0.6s cubic-bezier(0.16,1,0.3,1) forwards",
        "float": "float 6s ease-in-out infinite",
        "pulse-soft": "pulseSoft 4s ease-in-out infinite",
        "gradient-shift": "gradientShift 8s ease-in-out infinite",
        "draw-line": "drawLine 1.2s cubic-bezier(0.16,1,0.3,1) forwards",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(32px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideRight: {
          "0%": { opacity: "0", transform: "translateX(-32px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        scaleIn: {
          "0%": { opacity: "0", transform: "scale(0.92)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "0.8" },
        },
        gradientShift: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        drawLine: {
          "0%": { strokeDashoffset: "100" },
          "100%": { strokeDashoffset: "0" },
        },
      },
    },
  },
  plugins: [],
};
