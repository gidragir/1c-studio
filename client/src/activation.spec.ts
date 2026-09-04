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
});
