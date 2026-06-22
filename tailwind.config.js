/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./privacy-policy/index.html", "./delete-account/index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#132026",
        muted: "#60737b",
        river: "#0f7f8c",
        deepRiver: "#095c68",
        reed: "#1f6f53",
        mist: "#edf8f8",
        foam: "#f7fbfb",
        sand: "#fff8e9",
        sun: "#f5bd3d",
        line: "#d9e9e9",
      },
      boxShadow: {
        soft: "0 18px 44px rgba(12, 83, 92, 0.12)",
        panel: "0 30px 80px rgba(12, 83, 92, 0.18)",
        phone: "0 30px 80px rgba(9, 92, 104, 0.24)",
      },
    },
  },
  plugins: [],
};
