import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  safelist: [
    {
      // Gradient/color classes for CMS-managed content (categories, features,
      // services, brands) are stored as raw Tailwind fragments in the DB, so
      // they never appear as literal text for the content scanner to find.
      pattern:
        /^(from|via|to)-(brand-navy|brand-navy-light|brand-navy-dark|brand-orange|brand-orange-light|brand-orange-dark|slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)(-(50|100|200|300|400|500|600|700|800|900))?$/,
    },
    {
      pattern:
        /^(from|via|to)-(brand-navy|brand-navy-light|brand-navy-dark|brand-orange|brand-orange-light|brand-orange-dark|slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)(-(50|100|200|300|400|500|600|700|800|900))?\/[0-9]{1,3}$/,
    },
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "sans-serif",
        ],
      },
      colors: {
        brand: {
          navy: {
            DEFAULT: "#1e3a5f",
            dark: "#152d4a",
            light: "#2a4d78",
          },
          orange: {
            DEFAULT: "#e85d26",
            dark: "#d14e1a",
            light: "#f17a4a",
          },
        },
      },
    },
  },
  plugins: [],
};

export default config;
