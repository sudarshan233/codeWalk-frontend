import * as esbuild from "esbuild";

const watch = process.argv.includes("--watch");

const shared = {
	bundle: true,
	platform: "node",
	format: "cjs",
	target: "node22",
	external: ["vscode"],
	sourcemap: true,
	logLevel: "info",
};

const builds = [
	{ entryPoints: ["src/extension/extension.ts"], outfile: "dist/extension.js" },
	{ entryPoints: ["src/parser/index.ts"], outfile: "dist/parser.js" },
	{ entryPoints: ["src/test/extension.test.ts"], outfile: "out/test/extension.test.js" },
];

const contexts = await Promise.all(builds.map((b) => esbuild.context({ ...shared, ...b })));

if (watch) {
	await Promise.all(contexts.map((ctx) => ctx.watch()));
} else {
	await Promise.all(contexts.map((ctx) => ctx.rebuild()));
	await Promise.all(contexts.map((ctx) => ctx.dispose()));
}
