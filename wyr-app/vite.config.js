import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "/wyr/",
  build: {
    outDir: "dist",
    emptyOutDir: true,
  },
});
