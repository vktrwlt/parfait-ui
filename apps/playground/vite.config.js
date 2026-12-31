// Deliberately no vanilla-extract plugin: apps only import the ready-made CSS.
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({ plugins: [react()] });
