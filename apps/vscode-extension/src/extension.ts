import * as vscode from 'vscode';
import { decodeBase64, encodeBase64, formatJson, generateUuid, buildCommitMessage } from './helpers.js';

export function activate(context: vscode.ExtensionContext) {
  const register = (command: string, callback: (...args: unknown[]) => unknown) =>
    context.subscriptions.push(vscode.commands.registerCommand(command, callback));
  register('codekit.openWorkspace', () =>
    vscode.env.openExternal(
      vscode.Uri.parse(vscode.workspace.getConfiguration('codekit').get('workspaceUrl', 'https://codekit.dev'))
    )
  );
  register('codekit.generateUuid', async () => {
    const uuid = generateUuid();
    await vscode.env.clipboard.writeText(uuid);
    vscode.window.showInformationMessage(`CodeKit UUID copied: ${uuid}`);
  });
  register('codekit.encodeBase64', () => replaceSelection('Base64 encoded', (value) => encodeBase64(value)));
  register('codekit.decodeBase64', () => replaceSelection('Base64 decoded', (value) => decodeBase64(value)));
  register('codekit.inspectJson', () => replaceSelection('JSON formatted', (value) => formatJson(value)));
  register('codekit.generateCommitMessage', async () => {
    const diff = await vscode.commands.executeCommand<{ toGitUri?: unknown }>('git.diff');
    const message = buildCommitMessage(typeof diff === 'string' ? diff : '');
    await vscode.env.clipboard.writeText(message);
    vscode.window.showInformationMessage(`CodeKit commit message copied: ${message}`);
  });
}
export function deactivate() {}
async function replaceSelection(label: string, transform: (value: string) => string) {
  const editor = vscode.window.activeTextEditor;
  if (!editor) {
    vscode.window.showWarningMessage('Open a file and select content first.');
    return;
  }
  const selection = editor.selection;
  const value = editor.document.getText(selection);
  if (!value) {
    vscode.window.showWarningMessage('Select content first.');
    return;
  }
  await editor.edit((builder) => builder.replace(selection, transform(value)));
  vscode.window.showInformationMessage(`CodeKit: ${label}`);
}
