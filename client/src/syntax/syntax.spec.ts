import * as fs from 'node:fs';
import * as path from 'node:path';
import { describe, expect, it } from 'vitest';

describe('Syntax Grammars', () => {
  const syntaxesDir = path.resolve(__dirname, '../../syntaxes');

  it('validates BSL TextMate grammar structure and keywords (TEST-CLIENT-01)', () => {
    const bslGrammarPath = path.join(syntaxesDir, 'bsl.tmLanguage.json');
    expect(fs.existsSync(bslGrammarPath)).toBe(true);

    const grammarContent = fs.readFileSync(bslGrammarPath, 'utf8');
    const grammar = JSON.parse(grammarContent);

    expect(grammar.scopeName).toBe('source.bsl');
    expect(grammar.patterns).toBeDefined();

    // Verify key BSL keywords exist in regex patterns
    expect(grammarContent).toContain('Процедура');
    expect(grammarContent).toContain('Procedure');
    expect(grammarContent).toContain('Функция');
    expect(grammarContent).toContain('Function');
    expect(grammarContent).toContain('Если');
    expect(grammarContent).toContain('If');
  });

  it('validates 1C Query TextMate grammar structure and keywords (TEST-CLIENT-02)', () => {
    const queryGrammarPath = path.join(syntaxesDir, '1c-query.tmLanguage.json');
    expect(fs.existsSync(queryGrammarPath)).toBe(true);

    const grammarContent = fs.readFileSync(queryGrammarPath, 'utf8');
    const grammar = JSON.parse(grammarContent);

    expect(grammar.scopeName).toBe('source.1c-query');
    expect(grammar.patterns).toBeDefined();

    // Verify key 1C Query keywords exist in regex patterns
    expect(grammarContent).toContain('Выбрать');
    expect(grammarContent).toContain('Select');
    expect(grammarContent).toContain('Где');
    expect(grammarContent).toContain('Where');
  });
});
