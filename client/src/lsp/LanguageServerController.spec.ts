import { describe, expect, it } from 'vitest';
import { LanguageServerController } from './LanguageServerController';
import type {
  ILanguageServerProvider,
  LanguageServerSettings,
  Result,
  ServerStartError,
  ServerStatus,
} from './types';

class MockProvider implements ILanguageServerProvider {
  public id = 'mock-provider';
  public status: ServerStatus = 'stopped';
  public startResult: Result<void, ServerStartError> = { ok: true, value: undefined };
  public stopResult: Result<void, Error> = { ok: true, value: undefined };
  public startCalls = 0;
  public stopCalls = 0;
  public startDelayMs = 0;
  public stopDelayMs = 0;

  async start(): Promise<Result<void, ServerStartError>> {
    this.startCalls++;
    this.status = 'starting';
    if (this.startDelayMs > 0) {
      await new Promise((r) => setTimeout(r, this.startDelayMs));
    }
    if (this.startResult.ok) {
      this.status = 'running';
    } else {
      this.status = 'error';
    }
    return this.startResult;
  }

  async stop(): Promise<Result<void, Error>> {
    this.stopCalls++;
    this.status = 'stopping';
    if (this.stopDelayMs > 0) {
      await new Promise((r) => setTimeout(r, this.stopDelayMs));
    }
    this.status = 'stopped';
    return this.stopResult;
  }

  async restart(): Promise<Result<void, ServerStartError>> {
    await this.stop();
    return this.start();
  }

  async dispose(): Promise<void> {
    await this.stop();
  }
}

describe('LanguageServerController', () => {
  const defaultSettings: LanguageServerSettings = {
    enabled: true,
    backend: 'bsl-language-server',
    jvmArgs: ['-Xmx512m'],
    traceServer: 'off',
  };

  it('transitions starting -> running on successful start (TEST-CTRL-01)', async () => {
    const provider = new MockProvider();
    const controller = new LanguageServerController({
      provider,
      settings: defaultSettings,
    });

    expect(controller.status).toBe('stopped');
    const result = await controller.start();

    expect(result.ok).toBe(true);
    expect(controller.status).toBe('running');
    expect(provider.startCalls).toBe(1);
  });

  it('handles Java missing error with graceful degradation (TEST-CTRL-02)', async () => {
    const provider = new MockProvider();
    provider.startResult = {
      ok: false,
      error: {
        kind: 'JavaNotFound',
        message: 'Java runtime 11+ not found',
      },
    };

    let warningShown = '';
    const controller = new LanguageServerController({
      provider,
      settings: defaultSettings,
      showWarningMessage: async (msg) => {
        warningShown = msg;
        return undefined;
      },
    });

    const result = await controller.start();

    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.error.kind).toBe('JavaNotFound');
    }
    expect(controller.status).toBe('error');
    expect(warningShown).toContain('Java');
  });

  it('prevents race condition when start is called while starting (TEST-CTRL-03)', async () => {
    const provider = new MockProvider();
    provider.startDelayMs = 50;

    const controller = new LanguageServerController({
      provider,
      settings: defaultSettings,
    });

    const firstStart = controller.start();
    const secondStart = await controller.start();

    expect(secondStart.ok).toBe(false);
    if (!secondStart.ok) {
      expect(secondStart.error.kind).toBe('AlreadyStarting');
    }

    const firstResult = await firstStart;
    expect(firstResult.ok).toBe(true);
    expect(controller.status).toBe('running');
    expect(provider.startCalls).toBe(1);
  });

  it('restarts server by stopping previous instance and starting new (TEST-CTRL-04)', async () => {
    const provider = new MockProvider();
    const controller = new LanguageServerController({
      provider,
      settings: defaultSettings,
    });

    await controller.start();
    expect(controller.status).toBe('running');

    const restartResult = await controller.restart();
    expect(restartResult.ok).toBe(true);
    expect(provider.stopCalls).toBe(1);
    expect(provider.startCalls).toBe(2);
    expect(controller.status).toBe('running');
  });

  it('triggers process guard force kill on shutdown timeout (TEST-CTRL-05)', async () => {
    const provider = new MockProvider();
    // Simulate hanging stop
    provider.stopDelayMs = 200;

    let forceKilled = false;
    const controller = new LanguageServerController({
      provider,
      settings: defaultSettings,
      shutdownTimeoutMs: 50, // Short timeout for test
      forceKillHandler: async () => {
        forceKilled = true;
      },
    });

    await controller.start();
    const stopResult = await controller.stop();

    expect(stopResult.ok).toBe(true);
    expect(forceKilled).toBe(true);
    expect(controller.status).toBe('stopped');
  });

  it('stays disabled when languageServer.enabled is false (TEST-CTRL-06)', async () => {
    const provider = new MockProvider();
    const controller = new LanguageServerController({
      provider,
      settings: { ...defaultSettings, enabled: false },
    });

    expect(controller.status).toBe('disabled');
    const result = await controller.start();

    expect(result.ok).toBe(true);
    expect(controller.status).toBe('disabled');
    expect(provider.startCalls).toBe(0);
  });
});
