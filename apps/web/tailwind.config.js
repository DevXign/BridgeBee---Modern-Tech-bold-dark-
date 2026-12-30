/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#050507',
        ink: '#09090D',
        line: {
          dark: '#1E1E28',
          light: '#E2E4E9',
        },
        surface: {
          dark: '#0B0B10',
          darkElevated: '#12121A',
          light: '#F4F4F1',
          lightElevated: '#FFFFFF',
        },
        violet: {
          accent: '#7C3AED',
          bright: '#A78BFA',
        },
        cyan: {
          accent: '#00E5FF',
          deep: '#0891B2',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk Variable"', '"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Inter Variable"', '"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono Variable"', '"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        blink: {
          '0%, 49%': { opacity: '1' },
          '50%, 100%': { opacity: '0' },
        },
      },
      animation: {
        marquee: 'marquee 38s linear infinite',
        blink: 'blink 1.1s steps(1, end) infinite',
      },
    },
  },
  plugins: [],
};
