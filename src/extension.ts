import { workspace, ExtensionContext } from "vscode";
import {
  LanguageClient,
  LanguageClientOptions,
  ServerOptions,
  TransportKind,
} from "vscode-languageclient/node";

let client: LanguageClient;

export function activate(context: ExtensionContext) {
  const config = workspace.getConfiguration("kaappi");
  const lspPath = config.get<string>("lspPath", "kaappi-lsp");

  const serverOptions: ServerOptions = {
    run: {
      command: lspPath,
      transport: TransportKind.stdio,
    },
    debug: {
      command: lspPath,
      transport: TransportKind.stdio,
    },
  };

  const clientOptions: LanguageClientOptions = {
    documentSelector: [
      { scheme: "file", language: "scheme" },
      { scheme: "untitled", language: "scheme" },
    ],
    synchronize: {
      fileEvents: workspace.createFileSystemWatcher("**/*.{scm,sld,ss,sls}"),
    },
  };

  client = new LanguageClient(
    "kaappiScheme",
    "Kaappi Scheme",
    serverOptions,
    clientOptions
  );

  client.start();
}

export function deactivate(): Thenable<void> | undefined {
  if (!client) {
    return undefined;
  }
  return client.stop();
}
