window.tailwind = window.tailwind || {};

tailwind.config = {
  theme: {
    extend: {
      fontFamily: {
        syne: ["Syne", "Noto Sans Bengali", "sans-serif"],
        bangla: ["Noto Sans Bengali", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      colors: {
        bg: "rgb(var(--color-bg) / <alpha-value>)",
        bg2: "rgb(var(--color-bg2) / <alpha-value>)",
        bg3: "rgb(var(--color-bg3) / <alpha-value>)",
        card: "rgb(var(--color-card) / <alpha-value>)",
        line: "rgb(var(--color-line) / <alpha-value>)",
        lineStrong: "rgb(var(--color-line-strong) / <alpha-value>)",
        accent: "rgb(var(--color-accent) / <alpha-value>)",
        accent2: "rgb(var(--color-accent2) / <alpha-value>)",
        accent3: "rgb(var(--color-accent3) / <alpha-value>)",
        accent4: "rgb(var(--color-accent4) / <alpha-value>)",
        textMain: "rgb(var(--color-text-main) / <alpha-value>)",
        textSoft: "rgb(var(--color-text-soft) / <alpha-value>)",
        textMuted: "rgb(var(--color-text-muted) / <alpha-value>)",
        warning: "rgb(var(--color-warning) / <alpha-value>)",
        danger: "rgb(var(--color-danger) / <alpha-value>)",
      },
      borderRadius: { xl2: "12px" },
      keyframes: {
        pulseDot: {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.4", transform: "scale(1.4)" },
        },
        fadeIn: {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        pulseDot: "pulseDot 2s infinite",
        fadeIn: "fadeIn 0.3s ease",
      },
    },
  },
};
