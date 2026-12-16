import * as assert from "node:assert";
import * as vscode from "vscode";

suite("codeWalk extension", () => {
	test("registers the codeWalk.hello command", async () => {
		const ext = vscode.extensions.getExtension("sudarshan233.codewalk");
		assert.ok(ext, "extension not found");
		await ext.activate();
		const commands = await vscode.commands.getCommands(true);
		assert.ok(commands.includes("codeWalk.hello"));
	});
});
