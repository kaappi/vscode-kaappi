# Kaappi Scheme for VS Code

Syntax highlighting, completions, hover info, and diagnostics for [Kaappi Scheme](https://github.com/kaappi/kaappi).

## Features

- **Syntax highlighting** for `.scm`, `.sld`, `.ss`, `.sls` files
- **Auto-completion** of all 600+ built-in procedures and your definitions
- **Hover information** showing type and arity of procedures
- **Real-time diagnostics** for parse and compile errors
- **Bracket matching** and auto-closing for parentheses
- **Comment toggling** (line `;` and block `#| |#`)

## Requirements

Install `kaappi-lsp` (included with Kaappi):

```bash
curl -fsSL https://kaappi.github.io/install.sh | bash
```

Or build from source:

```bash
cd kaappi && zig build
```

The `kaappi-lsp` binary must be in your `PATH`, or configure the path in settings.

## Extension Settings

| Setting | Default | Description |
|---------|---------|-------------|
| `kaappi.lspPath` | `kaappi-lsp` | Path to the kaappi-lsp binary |

## Development

```bash
npm install
npm run compile
```

Press F5 in VS Code to launch an Extension Development Host for testing.

## License

MIT
