import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: ['class', '[data-bs-theme="dark"]'],
  corePlugins: {
    preflight: false,
    container: false,
  },
  theme: {
    extend: {
      colors: {
        primary: 'var(--at-theme-primary)',
        neutral: {
          0: 'var(--at-neutral-0)',
          50: 'var(--at-neutral-50)',
          100: 'var(--at-neutral-100)',
          200: 'var(--at-neutral-200)',
          300: 'var(--at-neutral-300)',
          500: 'var(--at-neutral-500)',
          700: 'var(--at-neutral-700)',
          800: 'var(--at-neutral-800)',
          900: 'var(--at-neutral-900)',
          950: 'var(--at-neutral-950)',
        },
      },
      fontFamily: {
        sans: ['var(--font-dm-sans)', 'DM Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
