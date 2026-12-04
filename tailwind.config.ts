/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        "on-error": "#ffffff",
        "on-primary-container": "#7c839b",
        "secondary-fixed-dim": "#ffb3af",
        "inverse-primary": "#bec6e0",
        "tertiary-container": "#00201d",
        "surface-dim": "#dcdad5",
        "on-surface-variant": "#45464d",
        "surface-container-high": "#eae8e3",
        "secondary-fixed": "#ffdad7",
        "primary-container": "#131b2e",
        "on-primary": "#ffffff",
        "primary-fixed-dim": "#bec6e0",
        "on-secondary-fixed-variant": "#930017",
        "surface-container": "#f0eee9",
        "surface-variant": "#e4e2dd",
        "on-tertiary-fixed-variant": "#005049",
        "on-primary-fixed": "#131b2e",
        "secondary-container": "#fd5657",
        "tertiary-fixed": "#61f9e9",
        "outline-variant": "#c6c6cd",
        "surface-bright": "#fbf9f4",
        "on-surface": "#1b1c19",
        "on-secondary": "#ffffff",
        "on-secondary-container": "#5c000a",
        "error-container": "#ffdad6",
        "on-error-container": "#93000a",
        "primary": "#0f172a", // Updated Primary
        "tertiary-fixed-dim": "#3adccc",
        "surface": "#fbf9f4",
        "on-tertiary": "#ffffff",
        "secondary": "#960018", // Updated Secondary
        "on-background": "#1b1c19",
        "on-tertiary-container": "#009488",
        "outline": "#76777d",
        "on-secondary-fixed": "#410005",
        "on-tertiary-fixed": "#00201d",
        "primary-fixed": "#dae2fd",
        "tertiary": "#40e0d0", // Updated Tertiary
        "surface-container-highest": "#e4e2dd",
        "inverse-on-surface": "#f3f1eb",
        "surface-container-lowest": "#ffffff",
        "inverse-surface": "#30312d",
        "background": "#f0eee9", // Updated Background (Cloud Dancer)
        "surface-tint": "#565e74",
        "surface-container-low": "#f5f3ee",
        "on-primary-fixed-variant": "#3f465c",
        "error": "#ba1a1a"
      },
      borderRadius: {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "full": "9999px"
      },
      fontFamily: {
        "headline": ["Lexend", "sans-serif"],
        "body": ["Inter", "sans-serif"],
        "label": ["Inter", "sans-serif"]
      }
    },
  },
  plugins: [],
}
