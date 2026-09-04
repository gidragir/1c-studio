import { describe, expect, it } from 'vitest';
import { CoreProcessClient } from './CoreProcessClient';

describe('CoreProcessClient', () => {
  it('formats JSON-RPC requests correctly', () => {
    const client = new CoreProcessClient({ binaryPath: '/path/to/server' });
    const formatted = client.formatRequest('tools/list', {}, 1);

    const parsed = JSON.parse(formatted);
    expect(parsed.jsonrpc).toBe('2.0');
    expect(parsed.id).toBe(1);
    expect(parsed.method).toBe('tools/list');
    expect(formatted.endsWith('\n')).toBe(true);
  });

  it('parses JSON-RPC responses correctly', () => {
    const client = new CoreProcessClient({ binaryPath: '/path/to/server' });
    const rawLine = JSON.stringify({
      jsonrpc: '2.0',
      id: 1,
      result: { tools: [] },
    });

    const parsed = client.parseResponse(rawLine);
    expect(parsed.id).toBe(1);
    expect(parsed.result).toEqual({ tools: [] });
    expect(parsed.error).toBeUndefined();
  });
});
