import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const sourceRoot = `${process.cwd().replace(/\\/g, "/")}/src`;

export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE_PATH || "/",
  resolve: { alias: { "@": sourceRoot } },
});
