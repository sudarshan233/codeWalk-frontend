import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
	root: "src/webview",
	base: "./",
	plugins: [react()],
	build: {
		outDir: "../../dist/webview",
		emptyOutDir: true,
	},
	test: {
		root: ".",
		include: ["src/**/*.test.ts"],
		exclude: ["src/test/**", "node_modules/**"],
	},
});
