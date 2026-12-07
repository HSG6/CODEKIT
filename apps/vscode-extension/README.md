# CodeKit for VS Code

Lightweight companion extension for the CodeKit developer workspace.

## Commands

- `CodeKit: Open Web Workspace`
- `CodeKit: Generate UUID`
- `CodeKit: Encode Selection as Base64`
- `CodeKit: Decode Selection from Base64`
- `CodeKit: Inspect JSON Selection`
- `CodeKit: Generate Commit Message`

The extension does not duplicate the web platform. It focuses on fast local utilities and opening the workspace. API credentials are not stored by the extension. An optional trusted AI endpoint can be configured by the user for future provider integrations.

## Development

```bash
pnpm --filter codekit-vscode build
pnpm --filter codekit-vscode test
pnpm --filter codekit-vscode package
```

Install the generated `.vsix` in VS Code with `code --install-extension codekit-vscode-0.1.0.vsix`.
