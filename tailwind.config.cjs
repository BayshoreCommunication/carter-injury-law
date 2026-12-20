const { nextui } = require("@nextui-org/react");
const mtBreakpoints = require("@material-tailwind/react/theme/base/breakpoints");

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/seo-service/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./node_modules/@nextui-org/theme/dist/components/(accordion|breadcrumbs|button|card|divider|image|link|spinner).js",
  ],
  darkMode: "class",
  theme: {
    screens: mtBreakpoints,
    extend: {
      colors: {
        primary: "#CE2523",
        secondary: "#1E2538",
        black: "#000000",
        white: "#FFFFFF",
      },
      backgroundImage: {
        heroBg: `url('/assets/homepage/header-bg.webp')`,
      },
    },
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        sm: "2rem",
        lg: "4rem",
        xl: "5rem",
        "2xl": "1rem",
      },
    },
    maxWidth: {
      "2xl": "1536px",
    },
  },
  plugins: [
    nextui({
      addCommonColors: false,
      themes: {
        dark: {},
      },
    }),
  ],
};
