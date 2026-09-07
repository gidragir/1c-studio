import * as fs from 'node:fs';
import * as path from 'node:path';
import * as vscode from 'vscode';
import {
  type Executable,
  LanguageClient,
  type LanguageClientOptions,
  type ServerOptions,
} from 'vscode-languageclient/node';
import { BslJavaLanguageServerProvider } from '@/lsp/BslJavaLanguageServerProvider';
import { BslServerDownloader } from '@/lsp/BslServerDownloader';
import { FilteredOutputChannel } from '@/lsp/FilteredOutputChannel';
import { JavaRuntimeLocator } from '@/lsp/JavaRuntimeLocator';
import { LanguageServerController } from '@/lsp/LanguageServerController';
import type { LanguageServerSettings } from '@/lsp/types';

let controller: LanguageServerController | undefined;

/**
 * Ищет исполняемый файл Rust Core Engine по списку вероятных путей.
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
  const rawOutputChannel = vscode.window.createOutputChannel('1C-Studio', { log: true });
  const outputChannel = new FilteredOutputChannel(rawOutputChannel);
  context.subscriptions.push(rawOutputChannel);
  outputChannel.appendLine('Activating 1C-Studio extension...');

  // Чтение настроек Language Server
  const lspConfig = vscode.workspace.getConfiguration('1c-studio.languageServer');
  const settings: LanguageServerSettings = {
    enabled: lspConfig.get<boolean>('enabled', true),
    backend: lspConfig.get<'bsl-language-server' | 'native-rust'>('backend', 'bsl-language-server'),
    serverPath: lspConfig.get<string>('serverPath') || undefined,
    javaPath: lspConfig.get<string>('javaPath') || undefined,
    language: lspConfig.get<'ru' | 'en'>('language', 'ru'),
    configurationPath: lspConfig.get<string>('configurationPath') || undefined,
    jvmArgs: lspConfig.get<string[]>('jvmArgs', [
      '-Xmx512m',
      '-Djava.awt.headless=true',
      '-XX:+TieredCompilation',
      '-XX:+IgnoreUnrecognizedVMOptions',
      '--sun-misc-unsafe-memory-access=allow',
    ]),
    traceServer: 'off',
  };

  // Каталог кэша хранилища расширения
  const storagePath = context.globalStorageUri.fsPath;
  if (!fs.existsSync(storagePath)) {
    fs.mkdirSync(storagePath, { recursive: true });
  }

  const javaLocator = new JavaRuntimeLocator();
  const downloader = new BslServerDownloader({
    storagePath,
    onProgress: (msg) => {
      outputChannel.appendLine(`[BslDownloader] ${msg}`);
      vscode.window.setStatusBarMessage(`1C-Studio: ${msg}`, 4000);
    },
  });

  const provider = new BslJavaLanguageServerProvider({
    settings,
    javaLocator,
    downloader,
    outputChannel,
    storagePath,
    createLanguageClient: (opts) => {
      const executable: Executable = {
        command: opts.command,
        args: opts.args,
      };

      const serverOptions: ServerOptions = {
        run: executable,
        debug: executable,
      };

      const clientOptions: LanguageClientOptions = {
        documentSelector: [
          { scheme: 'file', language: 'bsl' },
          { scheme: 'file', language: 'os' },
        ],
        synchronize: {
          fileEvents: vscode.workspace.createFileSystemWatcher('**/*.{bsl,os,xml,mdo}'),
        },
        outputChannel: opts.outputChannel as vscode.LogOutputChannel,
      };

      return new LanguageClient(
        'bsl-language-server',
        'BSL Language Server',
        serverOptions,
        clientOptions
      );
    },
  });

  controller = new LanguageServerController({
    provider,
    settings,
    outputChannel,
    showWarningMessage: async (msg, ...actions) => {
      const selected = await vscode.window.showWarningMessage(msg, ...actions);
      if (selected === 'Настройки') {
        vscode.commands.executeCommand('workbench.action.openSettings', '1c-studio.languageServer');
      }
      return selected;
    },
  });

  outputChannel.appendLine('Starting Language Server Controller...');
  const startResult = await controller.start();

  if (startResult.ok) {
    outputChannel.appendLine('Language Server Controller started successfully.');
  } else {
    outputChannel.appendLine(
      `Language Server Controller start failed: ${startResult.error.message}`
    );
  }

  context.subscriptions.push(
    vscode.commands.registerCommand('1c-studio.restartServer', async () => {
      outputChannel.appendLine('Restarting Language Server...');
      if (controller) {
        const restartRes = await controller.restart();
        if (restartRes.ok) {
          vscode.window.showInformationMessage('1C-Studio: Language Server перезапущен');
        }
      }
    }),
    vscode.commands.registerCommand('1c-studio.refreshMetadata', () => {
      outputChannel.appendLine('Refreshing metadata explorer...');
      vscode.window.showInformationMessage('1C-Studio: Metadata refreshed');
    })
  );
}

export async function deactivate(): Promise<void> {
  if (controller) {
    await controller.dispose();
    controller = undefined;
  }
}
