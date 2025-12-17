import tailwindcss from "@tailwindcss/vite"; // BARU: Import Tailwind
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(), // BARU: Masukkan ke dalam daftar plugins
  ],
});
