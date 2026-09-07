import * as path from 'node:path';
import { describe, expect, it, vi } from 'vitest';
import type * as vscode from 'vscode';
import {
  BslJavaLanguageServerProvider,
  type ILanguageClientLike,
} from './BslJavaLanguageServerProvider';
import type { BslServerDownloader } from './BslServerDownloader';
import type { JavaRuntimeLocator } from './JavaRuntimeLocator';
import type { LanguageServerSettings } from './types';

describe('BslJavaLanguageServerProvider', () => {
  const defaultSettings: LanguageServerSettings = {
    enabled: true,
    backend: 'bsl-language-server',
    jvmArgs: ['-Xmx512m'],
    traceServer: 'off',
  };

  it('fails with JavaNotFound error if Java is missing (TEST-LOCATE-03)', async () => {
    const mockLocator = {
      findJavaExecutable: vi.fn().mockReturnValue(null),
    };
    const mockDownloader = {
      getServerJarPath: vi.fn().mockResolvedValue('/mock/bsl.jar'),
    };

    const provider = new BslJavaLanguageServerProvider({
      settings: defaultSettings,
      javaLocator: mockLocator as unknown as JavaRuntimeLocator,
      downloader: mockDownloader as unknown as BslServerDownloader,
      createLanguageClient: vi.fn(),
    });

    const result = await provider.start();
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.error.kind).toBe('JavaNotFound');
    }
    expect(provider.status).toBe('error');
  });

  it('fails with JarNotFound if JAR is missing', async () => {
    const mockLocator = {
      findJavaExecutable: vi.fn().mockReturnValue('C:\\java\\bin\\java.exe'),
    };
    const mockDownloader = {
      getServerJarPath: vi.fn().mockResolvedValue(null),
    };

    const provider = new BslJavaLanguageServerProvider({
      settings: defaultSettings,
      javaLocator: mockLocator as unknown as JavaRuntimeLocator,
      downloader: mockDownloader as unknown as BslServerDownloader,
      createLanguageClient: vi.fn(),
    });

    const result = await provider.start();
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.error.kind).toBe('JarNotFound');
    }
    expect(provider.status).toBe('error');
  });

  it('successfully starts LanguageClient when Java and JAR are available', async () => {
    const mockLocator = {
      findJavaExecutable: vi.fn().mockReturnValue('C:\\java\\bin\\java.exe'),
    };
    const mockDownloader = {
      getServerJarPath: vi.fn().mockResolvedValue('C:\\cache\\bsl.jar'),
    };

    let clientStarted = false;
    let clientStopped = false;
    const mockClient = {
      start: vi.fn().mockImplementation(async () => {
        clientStarted = true;
      }),
      stop: vi.fn().mockImplementation(async () => {
        clientStopped = true;
      }),
    };

    const provider = new BslJavaLanguageServerProvider({
      settings: defaultSettings,
      javaLocator: mockLocator as unknown as JavaRuntimeLocator,
      downloader: mockDownloader as unknown as BslServerDownloader,
      storagePath: 'C:\\storage',
      writeFile: vi.fn(),
      createLanguageClient: () => mockClient as unknown as ILanguageClientLike,
    });

    const startResult = await provider.start();
    expect(startResult.ok).toBe(true);
    expect(clientStarted).toBe(true);
    expect(provider.status).toBe('running');

    const stopResult = await provider.stop();
    expect(stopResult.ok).toBe(true);
    expect(clientStopped).toBe(true);
    expect(provider.status).toBe('stopped');
  });

  it('starts native binary directly in Zero-Config mode without requiring Java', async () => {
    let startedCommand = '';
    let startedArgs: string[] = [];
    const mockLocator = {
      findJavaExecutable: vi.fn().mockReturnValue(null), // Java отсутствует!
    };
    const mockDownloader = {
      getServerExecutablePath: vi
        .fn()
        .mockResolvedValue('C:\\storage\\bsl-server\\bsl-language-server.exe'),
      getServerJarPath: vi.fn().mockResolvedValue(null),
    };
    const mockClient = {
      start: vi.fn().mockResolvedValue(undefined),
      stop: vi.fn().mockResolvedValue(undefined),
    };

    const provider = new BslJavaLanguageServerProvider({
      settings: defaultSettings,
      javaLocator: mockLocator as unknown as JavaRuntimeLocator,
      downloader: mockDownloader as unknown as BslServerDownloader,
      storagePath: 'C:\\storage',
      fileExists: () => false,
      writeFile: vi.fn(),
      createLanguageClient: (opts) => {
        startedCommand = opts.command;
        startedArgs = opts.args;
        return mockClient as unknown as ILanguageClientLike;
      },
    });

    const startResult = await provider.start();
    expect(startResult.ok).toBe(true);
    expect(startedCommand).toBe('C:\\storage\\bsl-server\\bsl-language-server.exe');
    expect(startedArgs).toEqual([
      '--lsp',
      '--configuration',
      'C:\\storage\\.bsl-language-server.json',
    ]);
    expect(provider.status).toBe('running');
  });

  it('generates default configuration with language: ru and passes --configuration (TEST-LANG-01)', async () => {
    let writtenConfig = '';
    const mockLocator = {
      findJavaExecutable: vi.fn().mockReturnValue(null),
    };
    const mockDownloader = {
      storagePath: 'C:\\storage',
      getServerExecutablePath: vi
        .fn()
        .mockResolvedValue('C:\\storage\\bsl-server\\bsl-language-server.exe'),
    };
    const mockClient = {
      start: vi.fn().mockResolvedValue(undefined),
      stop: vi.fn().mockResolvedValue(undefined),
    };

    const provider = new BslJavaLanguageServerProvider({
      settings: { ...defaultSettings, language: 'ru' },
      javaLocator: mockLocator as unknown as JavaRuntimeLocator,
      downloader: mockDownloader as unknown as BslServerDownloader,
      storagePath: 'C:\\storage',
      fileExists: () => false,
      writeFile: (_p, content) => {
        writtenConfig = content;
      },
      createLanguageClient: () => mockClient as unknown as ILanguageClientLike,
    });

    const args = provider.getConfigurationArgs();
    expect(args).toEqual(['--configuration', 'C:\\storage\\.bsl-language-server.json']);
    const parsed = JSON.parse(writtenConfig);
    expect(parsed.language).toBe('ru');
  });

  it('generates configuration with language: en when configured (TEST-LANG-02)', async () => {
    let writtenConfig = '';
    const mockLocator = {
      findJavaExecutable: vi.fn().mockReturnValue(null),
    };
    const mockDownloader = {
      storagePath: 'C:\\storage',
      getServerExecutablePath: vi
        .fn()
        .mockResolvedValue('C:\\storage\\bsl-server\\bsl-language-server.exe'),
    };
    const mockClient = {
      start: vi.fn().mockResolvedValue(undefined),
      stop: vi.fn().mockResolvedValue(undefined),
    };

    const provider = new BslJavaLanguageServerProvider({
      settings: { ...defaultSettings, language: 'en' },
      javaLocator: mockLocator as unknown as JavaRuntimeLocator,
      downloader: mockDownloader as unknown as BslServerDownloader,
      storagePath: 'C:\\storage',
      fileExists: () => false,
      writeFile: (_p, content) => {
        writtenConfig = content;
      },
      createLanguageClient: () => mockClient as unknown as ILanguageClientLike,
    });

    const args = provider.getConfigurationArgs();
    expect(args).toEqual(['--configuration', 'C:\\storage\\.bsl-language-server.json']);
    const parsed = JSON.parse(writtenConfig);
    expect(parsed.language).toBe('en');
  });

  it('uses workspace root .bsl-language-server.json if present', () => {
    const localConfigPath = path.join(process.cwd(), '.bsl-language-server.json');
    const mockLocator = {
      findJavaExecutable: vi.fn().mockReturnValue(null),
    };
    const mockDownloader = {
      storagePath: 'C:\\storage',
      getServerExecutablePath: vi.fn(),
    };

    const provider = new BslJavaLanguageServerProvider({
      settings: defaultSettings,
      javaLocator: mockLocator as unknown as JavaRuntimeLocator,
      downloader: mockDownloader as unknown as BslServerDownloader,
      storagePath: 'C:\\storage',
      fileExists: (p) => p === localConfigPath,
      createLanguageClient: vi.fn(),
    });

    const args = provider.getConfigurationArgs();
    expect(args).toEqual(['--configuration', localConfigPath]);
  });

  it('passes LogOutputChannel to createLanguageClient without missing method errors', async () => {
    let capturedOptions: unknown;
    const mockLocator = {
      findJavaExecutable: vi.fn().mockReturnValue(null),
    };
    const mockDownloader = {
      storagePath: 'C:\\storage',
      getServerExecutablePath: vi.fn().mockResolvedValue('C:\\storage\\bsl.exe'),
    };
    const mockLogOutputChannel = {
      name: '1C-Studio',
      info: vi.fn(),
      error: vi.fn(),
      warn: vi.fn(),
      debug: vi.fn(),
      trace: vi.fn(),
      append: vi.fn(),
      appendLine: vi.fn(),
      replace: vi.fn(),
      clear: vi.fn(),
      show: vi.fn(),
      hide: vi.fn(),
      dispose: vi.fn(),
    };

    const provider = new BslJavaLanguageServerProvider({
      settings: defaultSettings,
      javaLocator: mockLocator as unknown as JavaRuntimeLocator,
      downloader: mockDownloader as unknown as BslServerDownloader,
      storagePath: 'C:\\storage',
      outputChannel: mockLogOutputChannel as unknown as vscode.OutputChannel,
      createLanguageClient: (opts) => {
        capturedOptions = opts;
        // LanguageClient calls this.outputChannel.error internally during runtime
        const clientOutput = opts.outputChannel as { error?: (msg: string) => void };
        expect(typeof clientOutput?.error).toBe('function');
        return {
          start: vi.fn().mockResolvedValue(undefined),
          stop: vi.fn().mockResolvedValue(undefined),
        };
      },
    });

    const res = await provider.start();
    expect(res.ok).toBe(true);
    expect(capturedOptions).toBeDefined();
  });
});
