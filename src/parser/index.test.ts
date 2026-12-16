import { expect, test } from "vitest";
import { isSupportedFile } from "./index";

test("accepts JS/TS files outside node_modules", () => {
	expect(isSupportedFile("src/app.ts")).toBe(true);
	expect(isSupportedFile("src/App.jsx")).toBe(true);
	expect(isSupportedFile("README.md")).toBe(false);
	expect(isSupportedFile("node_modules/react/index.js")).toBe(false);
});
