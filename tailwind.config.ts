import type { Config } from "tailwindcss";
import colors from "tailwindcss/colors";

const config: Config = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        gradientLight: colors.neutral[800],
        gradientDark: colors.neutral[950],
        primary: colors.orange[600],
        primaryLight: colors.orange[500],
        brand: {
          25: "#fffaf5",
          50: "#fff6ed",
          100: "#ffead5",
          200: "#fddcab",
          300: "#feb273",
          400: "#fd853a",
          500: "#fb6514",
          600: "#ec4a0a",
          700: "#c4320a",
          800: "#9c2a10",
          900: "#7e2410",
          950: "#511c10",
        },
      },

      fontFamily: {
        poppins: ["Poppins400"],
        "poppins-medium": ["Poppins500"],
        "poppins-bold": ["Poppins700"],
      },
    },
  },
  plugins: [],
};

export default config;
