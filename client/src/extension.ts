import * as fs from 'node:fs';
import * as path from 'node:path';
import * as vscode from 'vscode';
import {
  LanguageClient,
  type LanguageClientOptions,
  type ServerOptions,
  TransportKind,
} from 'vscode-languageclient/node';

let client: LanguageClient | undefined;

/**
 * Ищет исполняемый файл Rust LSP-сервера по списку вероятных путей.
 */
export function resolveServerBinary(context: vscode.ExtensionContext): string | undefined {
  const serverBinary = process.platform === 'win32' ? 'server.exe' : 'server';

  // 1. Проверка пользовательской настройки в VS Code
  const config = vscode.workspace.getConfiguration('1c-studio');
  const customPath = config.get<string>('serverPath');
  if (customPath && fs.existsSync(customPath)) {
    return customPath;
  }

  // 2. Проверка переменной окружения
  if (process.env.SERVER_PATH && fs.existsSync(process.env.SERVER_PATH)) {
    return process.env.SERVER_PATH;
  }

  // 3. Список путей-кандидатов в рабочей области
  const isDev = context.extensionMode === vscode.ExtensionMode.Development;
  const preferredTarget = isDev ? 'debug' : 'release';
  const fallbackTarget = isDev ? 'release' : 'debug';

  const candidateRelativePaths = [
    // Стандартные каталоги Cargo
    path.join('..', 'target', preferredTarget, serverBinary),
    path.join('..', 'target', fallbackTarget, serverBinary),
    // Каталоги с target-triple (например, x86_64-pc-windows-gnu)
    path.join('..', 'target', 'x86_64-pc-windows-gnu', preferredTarget, serverBinary),
    path.join('..', 'target', 'x86_64-pc-windows-gnu', fallbackTarget, serverBinary),
    path.join('..', 'target', 'x86_64-unknown-linux-gnu', preferredTarget, serverBinary),
    // Каталог внутри самого бандла расширения (для продакшн сборки)
    path.join('bin', serverBinary),
  ];

  for (const relPath of candidateRelativePaths) {
    const fullPath = context.asAbsolutePath(relPath);
    if (fs.existsSync(fullPath)) {
      return fullPath;
    }
  }

  return undefined;
}

export async function activate(context: vscode.ExtensionContext) {
  const outputChannel = vscode.window.createOutputChannel('1C-Studio');
  outputChannel.appendLine('Activating 1C-Studio extension...');

  const serverPath = resolveServerBinary(context);

  if (!serverPath) {
    const msg = '1C-Studio: Исполняемый файл LSP-сервера не найден. Требуется сборка бэкенда.';
    outputChannel.appendLine(`[ERROR] ${msg}`);

    vscode.window.showErrorMessage(msg, 'Собрать сервер (mise)').then((action) => {
      if (action === 'Собрать сервер (mise)') {
        vscode.commands.executeCommand('workbench.action.tasks.runTask', 'mise: build:server');
      }
    });
    return;
  }

  outputChannel.appendLine(`Resolved language server binary: ${serverPath}`);

  const serverOptions: ServerOptions = {
    run: {
      command: serverPath,
      transport: TransportKind.stdio,
    },
    debug: {
      command: serverPath,
      transport: TransportKind.stdio,
    },
  };

  const clientOptions: LanguageClientOptions = {
    documentSelector: [
      { scheme: 'file', language: 'bsl' },
      { scheme: 'file', language: 'os' },
    ],
    synchronize: {
      fileEvents: vscode.workspace.createFileSystemWatcher('**/*.{bsl,os,xml,mdo}'),
    },
    outputChannel,
  };

  client = new LanguageClient(
    '1c-studio-lsp',
    '1C-Studio Language Server',
    serverOptions,
    clientOptions
  );

  await client.start();
  outputChannel.appendLine('1C-Studio Language Client successfully started.');

  context.subscriptions.push(
    vscode.commands.registerCommand('1c-studio.restartServer', async () => {
      outputChannel.appendLine('Restarting Language Server...');
      if (client) {
        await client.stop();
        await client.start();
        vscode.window.showInformationMessage('1C-Studio: Language Server перезапущен');
      }
    }),
    vscode.commands.registerCommand('1c-studio.refreshMetadata', () => {
      outputChannel.appendLine('Refreshing metadata explorer...');
      vscode.window.showInformationMessage('1C-Studio: Metadata refreshed');
    })
  );
}

export function deactivate(): Thenable<void> | undefined {
  if (!client) {
    return undefined;
  }
  return client.stop();
}
