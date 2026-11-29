import { svelte } from "@sveltejs/vite-plugin-svelte";
import { defineConfig } from "vite";
import { directoryPages } from "./scripts/directory-pages.js";

export default defineConfig({
  plugins: [svelte(), directoryPages()],
});
