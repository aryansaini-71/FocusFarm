/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        sky: "#EAF3DE",
        moss: "#3B6D11",
        leaf: "#639922",
        sprout: "#97C459",
        bark: "#6B4226",
        soil: "#3B2A1A",
        amber: "#BA7517",
        danger: "#D85A30",
        coinText: "#27500A",
        border: "#e0e0e0",
      },
      fontSize: {
        display: ["24px", { lineHeight: "32px" }],
        heading: ["18px", { lineHeight: "24px" }],
        body: ["14px", { lineHeight: "20px" }],
        caption: ["12px", { lineHeight: "16px" }],
        label: ["11px", { lineHeight: "14px" }],
      },
    },
  },
  plugins: [],
};
