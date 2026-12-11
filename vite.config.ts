import { defineConfig } from "vite";
import path from "path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  // Served from GitHub Pages subpath (/ncicv2rf/).
  // When a custom domain (public/CNAME) is attached, switch base to "/".
  base: "/ncicv2rf/",
  plugins: [react(), tailwindcss()],
  resolve: { alias: { "@": path.resolve(__dirname, "./src") } },
});
