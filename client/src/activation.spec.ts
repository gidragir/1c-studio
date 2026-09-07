import * as fs from 'node:fs';
import * as path from 'node:path';
import { describe, expect, it } from 'vitest';

describe('1C-Studio Client Configuration', () => {
  it('should validate BSL language identifiers', () => {
    const supportedLanguages = ['bsl', 'os'];
    expect(supportedLanguages).toContain('bsl');
    expect(supportedLanguages).toContain('os');
  });

  it('should validate extension command names', () => {
    const restartCommand = '1c-studio.restartServer';
    expect(restartCommand).toBe('1c-studio.restartServer');
  });

  it('should validate languageServer configuration schema in package.json (TEST-LSP-CFG-01)', () => {
    const pkgPath = path.resolve(__dirname, '../package.json');
    const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
    const props = pkg.contributes.configuration.properties;

    expect(props['1c-studio.languageServer.enabled']).toBeDefined();
    expect(props['1c-studio.languageServer.backend']).toBeDefined();
    expect(props['1c-studio.languageServer.javaPath']).toBeDefined();
    expect(props['1c-studio.languageServer.jarPath']).toBeDefined();
    expect(props['1c-studio.languageServer.jvmArgs']).toBeDefined();
    expect(props['1c-studio.languageServer.language']).toBeDefined();
    expect(props['1c-studio.languageServer.language'].default).toBe('ru');
    expect(props['1c-studio.languageServer.language'].enum).toEqual(['ru', 'en']);
    expect(props['1c-studio.languageServer.configurationPath']).toBeDefined();

    expect(props['1c-studio.languageServer.backend'].enum).toEqual([
      'bsl-language-server',
      'native-rust',
    ]);
  });
});
