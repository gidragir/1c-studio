import type * as vscode from 'vscode';
import type {
  ILanguageServerProvider,
  LanguageServerSettings,
  Result,
  ServerStartError,
  ServerStatus,
} from './types';

export interface LanguageServerControllerOptions {
  provider: ILanguageServerProvider;
  settings: LanguageServerSettings;
  outputChannel?: vscode.OutputChannel;
  showWarningMessage?: (msg: string, ...actions: string[]) => Promise<string | undefined>;
  shutdownTimeoutMs?: number;
  forceKillHandler?: () => Promise<void>;
}

export class LanguageServerController {
  private provider: ILanguageServerProvider;
  private settings: LanguageServerSettings;
  private currentStatus: ServerStatus;
  private showWarningMessage?: (msg: string, ...actions: string[]) => Promise<string | undefined>;
  private shutdownTimeoutMs: number;
  private forceKillHandler?: () => Promise<void>;

  constructor(options: LanguageServerControllerOptions) {
    this.provider = options.provider;
    this.settings = options.settings;
    this.showWarningMessage = options.showWarningMessage;
    this.shutdownTimeoutMs = options.shutdownTimeoutMs ?? 3000;
    this.forceKillHandler = options.forceKillHandler;

    this.currentStatus = this.settings.enabled ? 'stopped' : 'disabled';
  }

  public get status(): ServerStatus {
    return this.currentStatus;
  }

  public async start(): Promise<Result<void, ServerStartError>> {
    if (!this.settings.enabled) {
      this.currentStatus = 'disabled';
      return { ok: true, value: undefined };
    }

    if (this.currentStatus === 'starting') {
      return {
        ok: false,
        error: {
          kind: 'AlreadyStarting',
          message: 'Language Server is already starting.',
        },
      };
    }

    this.currentStatus = 'starting';

    try {
      const res = await this.provider.start();
      if (res.ok) {
        this.currentStatus = 'running';
        return res;
      }

      this.currentStatus = 'error';
      if (this.showWarningMessage) {
        this.showWarningMessage(`1C-Studio: ${res.error.message}`, 'Настройки', 'Справка');
      }
      return res;
    } catch (err: unknown) {
      this.currentStatus = 'error';
      const error: ServerStartError = {
        kind: 'ProcessCrash',
        message: err instanceof Error ? err.message : String(err),
      };
      return { ok: false, error };
    }
  }

  public async stop(): Promise<Result<void, Error>> {
    if (this.currentStatus === 'stopped' || this.currentStatus === 'disabled') {
      return { ok: true, value: undefined };
    }

    this.currentStatus = 'stopping';

    let timedOut = false;
    const timeoutPromise = new Promise<'timeout'>((resolve) => {
      setTimeout(() => {
        timedOut = true;
        resolve('timeout');
      }, this.shutdownTimeoutMs);
    });

    const stopPromise = this.provider.stop().then((res) => ({ res }));

    const winner = await Promise.race([stopPromise, timeoutPromise]);

    if (winner === 'timeout' || timedOut) {
      if (this.forceKillHandler) {
        await this.forceKillHandler();
      }
    }

    this.currentStatus = this.settings.enabled ? 'stopped' : 'disabled';
    return { ok: true, value: undefined };
  }

  public async restart(): Promise<Result<void, ServerStartError>> {
    if (!this.settings.enabled) {
      this.currentStatus = 'disabled';
      return { ok: true, value: undefined };
    }

    await this.stop();
    return this.start();
  }

  public async dispose(): Promise<void> {
    await this.stop();
    await this.provider.dispose();
  }
}
