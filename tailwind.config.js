/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./mobile.html",
    "./src/**/*.{js,ts,jsx,tsx,css}"
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "on-secondary-fixed-variant": "#004c69",
        "secondary-container": "#00bdfd",
        "success-green": "#25D366",
        "on-error": "#ffffff",
        "on-primary-fixed-variant": "#0e4686",
        "on-error-container": "#93000a",
        "on-primary-fixed": "#001b3d",
        "on-primary-container": "#83aef5",
        "primary-fixed-dim": "#a9c7ff",
        "surface": "#f9f9fc",
        "tertiary-fixed-dim": "#c4c7ca",
        "tertiary-container": "#3e4144",
        "secondary-fixed-dim": "#7ad0ff",
        "on-secondary-container": "#004964",
        "on-tertiary-fixed-variant": "#44474a",
        "on-surface": "#1a1c1e",
        "surface-bright": "#f9f9fc",
        "primary-container": "#004080",
        "surface-tint": "#305ea0",
        "error": "#ba1a1a",
        "outline": "#737781",
        "surface-container-lowest": "#ffffff",
        "surface-variant": "#e2e2e5",
        "inverse-primary": "#a9c7ff",
        "surface-dim": "#dadadc",
        "on-tertiary": "#ffffff",
        "on-primary": "#ffffff",
        "outline-variant": "#c3c6d2",
        "background": "#f9f9fc",
        "secondary": "#00668a",
        "error-container": "#ffdad6",
        "surface-container-high": "#e8e8ea",
        "on-secondary": "#ffffff",
        "inverse-surface": "#2f3133",
        "border-subtle": "#E2E8F0",
        "primary": "#002a58",
        "tertiary-fixed": "#e0e3e6",
        "surface-container": "#eeeef0",
        "on-background": "#1a1c1e",
        "secondary-fixed": "#c3e8ff",
        "surface-container-highest": "#e2e2e5",
        "on-tertiary-fixed": "#191c1e",
        "on-secondary-fixed": "#001e2c",
        "surface-gray": "#F8FAFC",
        "tertiary": "#282b2e",
        "inverse-on-surface": "#f0f0f3",
        "primary-fixed": "#d6e3ff",
        "on-surface-variant": "#424750",
        "on-tertiary-container": "#aaadb0",
        "surface-container-low": "#f3f3f6"
      },
      borderRadius: {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "full": "9999px"
      },
      spacing: {
        "gutter": "24px",
        "unit": "4px",
        "margin-desktop": "64px",
        "margin-mobile": "16px",
        "section-gap": "160px"
      },
      fontFamily: {
        "body-lg": ["Inter"],
        "body-md": ["Inter"],
        "display-lg": ["Montserrat"],
        "headline-lg-mobile": ["Montserrat"],
        "headline-lg": ["Montserrat"],
        "headline-md": ["Montserrat"],
        "label-bold": ["Inter"]
      },
      fontSize: {
        "body-lg": ["18px", { lineHeight: "28px", fontWeight: "400" }],
        "body-md": ["16px", { lineHeight: "24px", fontWeight: "400" }],
        "display-lg": ["64px", { lineHeight: "1.1", letterSpacing: "-0.03em", fontWeight: "800" }],
        "headline-lg-mobile": ["32px", { lineHeight: "38px", fontWeight: "700" }],
        "headline-lg": ["48px", { lineHeight: "1.2", fontWeight: "700" }],
        "headline-md": ["28px", { lineHeight: "36px", fontWeight: "600" }],
        "label-bold": ["14px", { lineHeight: "20px", fontWeight: "600" }]
      }
    }
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/container-queries')
  ]
};
