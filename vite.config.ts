import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: "index.html",
        privacy: "privacy-policy/index.html",
        deleteAccount: "delete-account/index.html",
      },
    },
  },
  plugins: [react()],
});
