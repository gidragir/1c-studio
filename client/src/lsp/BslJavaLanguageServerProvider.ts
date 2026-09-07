import * as fs from 'node:fs';
import * as path from 'node:path';
import type * as vscode from 'vscode';
import type { BslServerDownloader } from './BslServerDownloader';
import type { JavaRuntimeLocator } from './JavaRuntimeLocator';
import { LanguageServerManager } from './LanguageServerManager';
import type {
  ILanguageServerProvider,
  LanguageServerSettings,
  Result,
  ServerStartError,
  ServerStatus,
} from './types';

export interface ILanguageClientLike {
  start(): Promise<void>;
  stop(): Promise<void>;
}

export type LanguageClientFactory = (options: {
  command: string;
  args: string[];
  outputChannel?: vscode.OutputChannel;
}) => ILanguageClientLike;

export interface BslJavaLanguageServerProviderOptions {
  settings: LanguageServerSettings;
  javaLocator: JavaRuntimeLocator;
  downloader: BslServerDownloader;
  outputChannel?: vscode.OutputChannel;
  storagePath?: string;
  createLanguageClient: LanguageClientFactory;
  fileExists?: (p: string) => boolean;
  writeFile?: (p: string, content: string) => void;
  readFile?: (p: string) => string;
}

export class BslJavaLanguageServerProvider implements ILanguageServerProvider {
  public readonly id = 'bsl-language-server';
  private settings: LanguageServerSettings;
  private javaLocator: JavaRuntimeLocator;
  private downloader: BslServerDownloader;
  private outputChannel?: vscode.OutputChannel;
  private storagePath?: string;
  private createLanguageClient: LanguageClientFactory;
  private fileExists: (p: string) => boolean;
  private writeFile: (p: string, content: string) => void;
  private readFile: (p: string) => string;
  private client?: ILanguageClientLike;
  private currentStatus: ServerStatus = 'stopped';

  constructor(options: BslJavaLanguageServerProviderOptions) {
    this.settings = options.settings;
    this.javaLocator = options.javaLocator;
    this.downloader = options.downloader;
    this.outputChannel = options.outputChannel;
    this.storagePath = options.storagePath;
    this.createLanguageClient = options.createLanguageClient;
    this.fileExists = options.fileExists ?? ((p) => fs.existsSync(p));
    this.writeFile = options.writeFile ?? ((p, content) => fs.writeFileSync(p, content, 'utf8'));
    this.readFile = options.readFile ?? ((p) => fs.readFileSync(p, 'utf8'));
  }

  public getConfigurationArgs(): string[] {
    const lang = this.settings.language ?? 'ru';
    if (this.settings.configurationPath && this.fileExists(this.settings.configurationPath)) {
      return ['--configuration', this.settings.configurationPath];
    }

    const localWorkspaceConfig = path.join(process.cwd(), '.bsl-language-server.json');
    if (this.fileExists(localWorkspaceConfig)) {
      return ['--configuration', localWorkspaceConfig];
    }

    const targetDir = this.storagePath ?? this.downloader.storagePath ?? process.cwd();
    const configPath = path.join(targetDir, '.bsl-language-server.json');
    try {
      let shouldWrite = true;
      if (this.fileExists(configPath)) {
        try {
          const current = JSON.parse(this.readFile(configPath));
          if (current.language === lang) {
            shouldWrite = false;
          }
        } catch {
          shouldWrite = true;
        }
      }
      if (shouldWrite) {
        this.writeFile(configPath, JSON.stringify({ language: lang }, null, 2));
      }
      return ['--configuration', configPath];
    } catch {
      return [];
    }
  }

  public get status(): ServerStatus {
    return this.currentStatus;
  }

  public async start(): Promise<Result<void, ServerStartError>> {
    // 1. Если явно задан пользовательский JAR, запускаем через Java
    if (this.settings.jarPath) {
      return this.startWithJava();
    }

    // 2. По умолчанию (Option A): запуск нативного дистрибутива без необходимости Java
    if (this.downloader.getServerExecutablePath) {
      const exePath = await this.downloader.getServerExecutablePath(this.settings.serverPath);
      if (exePath) {
        const configArgs = this.getConfigurationArgs();
        this.client = this.createLanguageClient({
          command: exePath,
          args: ['--lsp', ...configArgs],
          outputChannel: this.outputChannel,
        });

        try {
          await this.client.start();
          this.currentStatus = 'running';
          return { ok: true, value: undefined };
        } catch (err) {
          this.currentStatus = 'error';
          return {
            ok: false,
            error: {
              kind: 'ProcessCrash',
              message: err instanceof Error ? err.message : String(err),
            },
          };
        }
      }
    }

    // 3. Резервный запуск через Java
    return this.startWithJava();
  }

  private async startWithJava(): Promise<Result<void, ServerStartError>> {
    const javaPath = this.javaLocator.findJavaExecutable(this.settings.javaPath);
    if (!javaPath) {
      this.currentStatus = 'error';
      return {
        ok: false,
        error: {
          kind: 'JavaNotFound',
          message:
            'Java Runtime Environment 11+ не найдена. Установите JRE/JDK или укажите 1c-studio.languageServer.javaPath.',
        },
      };
    }

    const jarPath = await this.downloader.getServerJarPath(this.settings.jarPath);
    if (!jarPath) {
      this.currentStatus = 'error';
      return {
        ok: false,
        error: {
          kind: 'JarNotFound',
          message: 'Файл bsl-language-server.jar не найден и не может быть загружен.',
        },
      };
    }

    const manager = new LanguageServerManager({
      javaPath,
      jarPath,
      jvmArgs: this.settings.jvmArgs,
    });

    const execOptions = manager.getServerExecutableOptions();
    const configArgs = this.getConfigurationArgs();

    this.client = this.createLanguageClient({
      command: execOptions.command,
      args: [...execOptions.args, '--lsp', ...configArgs],
      outputChannel: this.outputChannel,
    });

    try {
      await this.client.start();
      this.currentStatus = 'running';
      return { ok: true, value: undefined };
    } catch (err) {
      this.currentStatus = 'error';
      return {
        ok: false,
        error: {
          kind: 'ProcessCrash',
          message: err instanceof Error ? err.message : String(err),
        },
      };
    }
  }

  public async stop(): Promise<Result<void, Error>> {
    if (this.client) {
      try {
        await this.client.stop();
      } catch {
        // Ignore stop error
      }
      this.client = undefined;
    }
    this.currentStatus = 'stopped';
    return { ok: true, value: undefined };
  }

  public async restart(): Promise<Result<void, ServerStartError>> {
    await this.stop();
    return this.start();
  }

  public async dispose(): Promise<void> {
    await this.stop();
  }
}
