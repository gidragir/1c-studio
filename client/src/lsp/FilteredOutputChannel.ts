import type * as vscode from 'vscode';

/**
 * Паттерны некритичных системных предупреждений сторонних библиотек и JVM,
 * которые не несут ценности для 1С-разработчика и засоряют консоль расширения.
 */
const IGNORED_LOG_PATTERNS: RegExp[] = [
  /WARNING:.*sun\.misc\.Unsafe/,
  /WARNING: Please consider reporting this to the maintainers of class org\.ehcache/,
  /line \d+:\d+ token recognition error at:/,
];

/**
 * Обёртка над vscode.LogOutputChannel / vscode.OutputChannel, фильтрующая шумные предупреждения
 * стороннего рантайма JVM и ANTLR (например, Unsafe и ошибки токенизации BOM).
 */
export class FilteredOutputChannel implements vscode.LogOutputChannel {
  public readonly onDidChangeLogLevel: vscode.Event<vscode.LogLevel>;

  constructor(private readonly target: vscode.LogOutputChannel | vscode.OutputChannel) {
    this.onDidChangeLogLevel = (
      target && 'onDidChangeLogLevel' in target && typeof target.onDidChangeLogLevel === 'function'
        ? target.onDidChangeLogLevel.bind(target)
        : () => ({ dispose: () => {} })
    ) as vscode.Event<vscode.LogLevel>;
  }

  public get name(): string {
    return this.target.name;
  }

  public get logLevel(): vscode.LogLevel {
    if (this.target && 'logLevel' in this.target) {
      return this.target.logLevel;
    }
    // Default to Info if target is standard OutputChannel
    return 2 as vscode.LogLevel;
  }

  public trace(message: string, ...args: unknown[]): void {
    if (this.shouldFilter(message)) {
      return;
    }
    if ('trace' in this.target) {
      this.target.trace(message, ...args);
    } else {
      this.target.appendLine(`[Trace] ${message}`);
    }
  }

  public debug(message: string, ...args: unknown[]): void {
    if (this.shouldFilter(message)) {
      return;
    }
    if ('debug' in this.target) {
      this.target.debug(message, ...args);
    } else {
      this.target.appendLine(`[Debug] ${message}`);
    }
  }

  public info(message: string, ...args: unknown[]): void {
    if (this.shouldFilter(message)) {
      return;
    }
    if ('info' in this.target) {
      this.target.info(message, ...args);
    } else {
      this.target.appendLine(`[Info] ${message}`);
    }
  }

  public warn(message: string, ...args: unknown[]): void {
    if (this.shouldFilter(message)) {
      return;
    }
    if ('warn' in this.target) {
      this.target.warn(message, ...args);
    } else {
      this.target.appendLine(`[Warn] ${message}`);
    }
  }

  public error(error: string | Error, ...args: unknown[]): void {
    const message = error instanceof Error ? error.message : error;
    if (this.shouldFilter(message)) {
      return;
    }
    if ('error' in this.target) {
      this.target.error(error, ...args);
    } else {
      this.target.appendLine(`[Error] ${message}`);
    }
  }

  public append(value: string): void {
    if (this.shouldFilter(value)) {
      return;
    }
    this.target.append(value);
  }

  public appendLine(value: string): void {
    if (this.shouldFilter(value)) {
      return;
    }
    this.target.appendLine(value);
  }

  public replace(value: string): void {
    this.target.replace(value);
  }

  public clear(): void {
    this.target.clear();
  }

  public show(preserveFocus?: boolean): void;
  public show(column?: vscode.ViewColumn, preserveFocus?: boolean): void;
  public show(columnOrPreserveFocus?: vscode.ViewColumn | boolean, preserveFocus?: boolean): void {
    if (typeof columnOrPreserveFocus === 'boolean') {
      this.target.show(columnOrPreserveFocus);
    } else {
      this.target.show(columnOrPreserveFocus as vscode.ViewColumn, preserveFocus);
    }
  }

  public hide(): void {
    this.target.hide();
  }

  public dispose(): void {
    this.target.dispose();
  }

  private shouldFilter(message: string): boolean {
    return IGNORED_LOG_PATTERNS.some((pattern) => pattern.test(message));
  }
}

