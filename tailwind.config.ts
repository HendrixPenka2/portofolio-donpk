// tailwind.config.ts — FOTSEU STEVE ULRICH
// Palette : Emerald/Teal — Design unique et moderne
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/sections/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        dark: {
          background: '#0a1428',
          secondary: '#131d2e',
          border: '#1a2d42',
          text: '#e8f4f8',
        },
        light: {
          background: '#f0fdf9',
          secondary: '#ffffff',
          border: '#c2e9e0',
          text: '#0a1428',
        },
        accent: {
          DEFAULT: '#10b981',   // Emerald-500 — vert vif
          light: '#059669',     // Emerald-600 — vert foncé pour hover
          dark: '#047857',      // Emerald-700 — pour accent fort
        },
      },
      fontFamily: {
        sans: ['var(--font-sora)', 'sans-serif'],
        mono: ['var(--font-source-code-pro)', 'monospace'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'gradient-shift': 'gradientShift 6s ease infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
