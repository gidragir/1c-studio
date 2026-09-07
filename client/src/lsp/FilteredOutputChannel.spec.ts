import { describe, expect, it, vi } from 'vitest';
import type * as vscode from 'vscode';
import { FilteredOutputChannel } from './FilteredOutputChannel';

describe('FilteredOutputChannel', () => {
  const createMockChannel = () => {
    const lines: string[] = [];
    const raw: string[] = [];
    const channel: vscode.OutputChannel = {
      name: 'Test Channel',
      append: vi.fn((val: string) => raw.push(val)),
      appendLine: vi.fn((val: string) => lines.push(val)),
      replace: vi.fn(),
      clear: vi.fn(),
      show: vi.fn(),
      hide: vi.fn(),
      dispose: vi.fn(),
    };
    return { channel, lines, raw };
  };

  it('filters out sun.misc.Unsafe deprecation warnings', () => {
    const { channel, lines } = createMockChannel();
    const filtered = new FilteredOutputChannel(channel);

    filtered.appendLine(
      'WARNING: A terminally deprecated method in sun.misc.Unsafe has been called'
    );
    filtered.appendLine(
      'WARNING: sun.misc.Unsafe::objectFieldOffset has been called by org.ehcache.impl.internal.concurrent.ThreadLocalRandomUtil'
    );
    filtered.appendLine(
      'WARNING: Please consider reporting this to the maintainers of class org.ehcache.impl.internal.concurrent.ThreadLocalRandomUtil'
    );
    filtered.appendLine(
      'WARNING: sun.misc.Unsafe::objectFieldOffset will be removed in a future release'
    );

    expect(lines).toHaveLength(0);
  });

  it('filters out ANTLR token recognition errors', () => {
    const { channel, lines } = createMockChannel();
    const filtered = new FilteredOutputChannel(channel);

    filtered.appendLine("line 1:0 token recognition error at: '?'");
    filtered.appendLine("line 1:0 token recognition error at: '\\ufeff'");

    expect(lines).toHaveLength(0);
  });

  it('passes through legitimate logs, errors, and informational messages', () => {
    const { channel, lines } = createMockChannel();
    const filtered = new FilteredOutputChannel(channel);

    filtered.appendLine('Activating 1C-Studio extension...');
    filtered.appendLine('Starting Language Server Controller...');
    filtered.appendLine('[Info - 11:15:27 AM] Loaded 2542 platform contexts from 1C syntax helper');
    filtered.appendLine('Language Server Controller started successfully.');
    filtered.appendLine('Error: Syntax error at line 42');

    expect(lines).toEqual([
      'Activating 1C-Studio extension...',
      'Starting Language Server Controller...',
      '[Info - 11:15:27 AM] Loaded 2542 platform contexts from 1C syntax helper',
      'Language Server Controller started successfully.',
      'Error: Syntax error at line 42',
    ]);
  });

  it('filters out noise when append is called', () => {
    const { channel, raw } = createMockChannel();
    const filtered = new FilteredOutputChannel(channel);

    filtered.append('WARNING: A terminally deprecated method in sun.misc.Unsafe has been called\n');
    filtered.append("line 1:0 token recognition error at: '?'\n");
    filtered.append('Server ready\n');

    expect(raw).toEqual(['Server ready\n']);
  });

  it('delegates control methods to underlying channel', () => {
    const { channel } = createMockChannel();
    const filtered = new FilteredOutputChannel(channel);

    filtered.clear();
    expect(channel.clear).toHaveBeenCalled();

    filtered.show(true);
    expect(channel.show).toHaveBeenCalledWith(true);

    filtered.hide();
    expect(channel.hide).toHaveBeenCalled();

    filtered.dispose();
    expect(channel.dispose).toHaveBeenCalled();

    expect(filtered.name).toBe('Test Channel');
  });

  it('supports LogOutputChannel methods: info, warn, error, debug, trace with filtering', () => {
    const errorFn = vi.fn();
    const warnFn = vi.fn();
    const infoFn = vi.fn();
    const debugFn = vi.fn();
    const traceFn = vi.fn();

    const mockLogChannel: vscode.LogOutputChannel = {
      name: 'Log Channel',
      logLevel: 2 as vscode.LogLevel,
      onDidChangeLogLevel: vi.fn(),
      trace: traceFn,
      debug: debugFn,
      info: infoFn,
      warn: warnFn,
      error: errorFn,
      append: vi.fn(),
      appendLine: vi.fn(),
      replace: vi.fn(),
      clear: vi.fn(),
      show: vi.fn(),
      hide: vi.fn(),
      dispose: vi.fn(),
    };

    const filtered = new FilteredOutputChannel(mockLogChannel);

    filtered.info('Standard info message');
    expect(infoFn).toHaveBeenCalledWith('Standard info message');

    filtered.error('Real error happened');
    expect(errorFn).toHaveBeenCalledWith('Real error happened');

    filtered.error(new Error('Real error object'));
    expect(errorFn).toHaveBeenCalledWith(expect.any(Error));

    // Filtered noise
    filtered.warn('WARNING: A terminally deprecated method in sun.misc.Unsafe has been called');
    expect(warnFn).not.toHaveBeenCalled();

    filtered.error(new Error("line 1:0 token recognition error at: '?'"));
    expect(errorFn).toHaveBeenCalledTimes(2); // Only the 2 real errors, not the filtered one
  });
});

