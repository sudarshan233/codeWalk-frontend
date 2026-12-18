// Placeholder until real parsing starts in Nano 1.9.
export function isSupportedFile(path: string): boolean {
	return /\.(ts|tsx|js|jsx)$/.test(path) && !path.includes("node_modules/");
}

export function debugMe(): void {
	debugger;
}
