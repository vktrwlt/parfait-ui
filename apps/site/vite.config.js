// Like any app, it only imports the ready-made CSS, so there is no vanilla-extract plugin.
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { facts } from "./facts.mjs";

export default defineConfig({ plugins: [react(), facts()] });
