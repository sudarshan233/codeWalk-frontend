import * as vscode from "vscode";

export function activate(context: vscode.ExtensionContext): void {
	context.subscriptions.push(
		vscode.commands.registerCommand("codeWalk.hello", () => {
			vscode.window.showInformationMessage("Hello from codeWalk!");
		}),
	);
}

export function deactivate(): void {}
