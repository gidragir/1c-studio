import { describe, expect, it } from 'vitest';
import { BslServerDownloader } from './BslServerDownloader';

describe('BslServerDownloader', () => {
  it('returns existing local JAR path if present', async () => {
    const downloader = new BslServerDownloader({
      storagePath: '/mock/storage',
      fileExists: (p) => p.endsWith('.jar'),
    });

    const jarPath = await downloader.getServerJarPath();
    expect(jarPath).toContain('bsl-language-server');
    expect(jarPath.endsWith('.jar')).toBe(true);
  });

  it('generates correct release download url from github release payload', () => {
    const releasePayload = {
      tag_name: 'v0.24.0',
      assets: [
        {
          name: 'bsl-language-server_0.24.0.jar',
          browser_download_url:
            'https://github.com/1c-syntax/bsl-language-server/releases/download/v0.24.0/bsl-language-server_0.24.0.jar',
        },
      ],
    };

    const downloadUrl = BslServerDownloader.extractJarAssetUrl(releasePayload);
    expect(downloadUrl).toBe(
      'https://github.com/1c-syntax/bsl-language-server/releases/download/v0.24.0/bsl-language-server_0.24.0.jar'
    );
  });
});
