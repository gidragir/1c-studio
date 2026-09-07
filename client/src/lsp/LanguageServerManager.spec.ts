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

  it('prepends custom jvmArgs before -jar (TEST-JVM-01)', () => {
    const manager = new LanguageServerManager({
      javaPath: 'java',
      jarPath: 'server.jar',
      jvmArgs: ['-Xmx512m', '-Djava.awt.headless=true'],
    });

    const execOptions = manager.getServerExecutableOptions();
    expect(execOptions.command).toBe('java');
    expect(execOptions.args).toEqual([
      '-Xmx512m',
      '-Djava.awt.headless=true',
      '-jar',
      'server.jar',
    ]);
  });
});
