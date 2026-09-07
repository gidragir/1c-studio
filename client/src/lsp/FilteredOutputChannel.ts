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
 * Обёртка над vscode.OutputChannel, фильтрующая шумные предупреждения
 * стороннего рантайма JVM и ANTLR (например, Unsafe и ошибки токенизации BOM).
 */
export class FilteredOutputChannel implements vscode.OutputChannel {
  constructor(private readonly target: vscode.OutputChannel) {}

  public get name(): string {
    return this.target.name;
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
