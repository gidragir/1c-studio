import { describe, expect, it } from 'vitest';
import { LanguageServerManager } from './LanguageServerManager';

describe('LanguageServerManager', () => {
  it('prepares server process arguments with java executable and jar path', () => {
    const manager = new LanguageServerManager({
      javaPath: 'C:\\java\\bin\\java.exe',
      jarPath: 'C:\\cache\\bsl-language-server.jar',
    });

    const execOptions = manager.getServerExecutableOptions();
    expect(execOptions.command).toBe('C:\\java\\bin\\java.exe');
    expect(execOptions.args).toEqual(['-jar', 'C:\\cache\\bsl-language-server.jar']);
  });
});
