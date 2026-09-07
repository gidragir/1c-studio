import * as fs from 'node:fs';
import * as path from 'node:path';
import { describe, expect, it } from 'vitest';

describe('BSL Snippets (TEST-SNIPPET-01)', () => {
  const rootDir = path.resolve(__dirname, '..');
  const snippetsPath = path.join(rootDir, 'snippets', 'snippets.json');
  const packageJsonPath = path.join(rootDir, 'package.json');

  it('snippets.json exists, is valid JSON, and contains key Russian 1C constructs', () => {
    expect(fs.existsSync(snippetsPath)).toBe(true);

    const content = fs.readFileSync(snippetsPath, 'utf8');
    const snippets = JSON.parse(content);

    expect(Object.keys(snippets).length).toBeGreaterThanOrEqual(50);

    // Key Russian constructs
    expect(snippets.Если).toBeDefined();
    expect(snippets.Если.body).toContain('Если');
    expect(snippets.Если.body).toContain('КонецЕсли');

    expect(snippets['Для каждого']).toBeDefined();
    expect(snippets['Для каждого'].body).toContain('Для каждого');
    expect(snippets['Для каждого'].body).toContain('КонецЦикла');

    expect(snippets.Процедура).toBeDefined();
    expect(snippets.Процедура.body).toContain('Процедура');
    expect(snippets.Процедура.body).toContain('КонецПроцедуры');

    expect(snippets.Функция).toBeDefined();
    expect(snippets.Функция.body).toContain('Функция');
    expect(snippets.Функция.body).toContain('КонецФункции');

    expect(snippets.Попытка).toBeDefined();
    expect(snippets.Попытка.body).toContain('Попытка');
    expect(snippets.Попытка.body).toContain('Исключение');
    expect(snippets.Попытка.body).toContain('КонецПопытки');
  });

  it('package.json contributes snippets for bsl and os languages', () => {
    const pkg = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));

    expect(pkg.contributes).toBeDefined();
    expect(pkg.contributes.snippets).toBeDefined();
    expect(Array.isArray(pkg.contributes.snippets)).toBe(true);

    const bslSnippet = pkg.contributes.snippets.find(
      (s: { language: string; path: string }) => s.language === 'bsl'
    );
    expect(bslSnippet).toBeDefined();
    expect(bslSnippet.path).toBe('./snippets/snippets.json');

    const osSnippet = pkg.contributes.snippets.find(
      (s: { language: string; path: string }) => s.language === 'os'
    );
    expect(osSnippet).toBeDefined();
    expect(osSnippet.path).toBe('./snippets/snippets.json');
  });
});
