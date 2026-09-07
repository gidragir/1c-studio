import * as path from 'node:path';
import { describe, expect, it } from 'vitest';
import { BslServerDownloader, FALLBACK_JAR_URL } from './BslServerDownloader';

describe('BslServerDownloader', () => {
  it('returns existing local JAR path if present', async () => {
    const downloader = new BslServerDownloader({
      storagePath: '/mock/storage',
      fileExists: (p) => p.endsWith('.jar'),
    });

    const jarPath = await downloader.getServerJarPath();
    expect(jarPath).not.toBeNull();
    expect(jarPath).toContain('bsl-language-server');
    expect(jarPath?.endsWith('.jar')).toBe(true);
  });

  it('generates correct release download url from github release payload', () => {
    const releasePayload = {
      tag_name: 'v1.0.7',
      assets: [
        {
          name: 'bsl-language-server-1.0.7-sources.jar',
          browser_download_url: 'https://example.com/sources.jar',
        },
        {
          name: 'bsl-language-server-1.0.7.jar',
          browser_download_url:
            'https://github.com/1c-syntax/bsl-language-server/releases/download/v1.0.7/bsl-language-server-1.0.7.jar',
        },
      ],
    };

    const downloadUrl = BslServerDownloader.extractJarAssetUrl(releasePayload);
    expect(downloadUrl).toBe(
      'https://github.com/1c-syntax/bsl-language-server/releases/download/v1.0.7/bsl-language-server-1.0.7.jar'
    );
  });

  it('downloads JAR when not present locally and returns path (TEST-JAR-03)', async () => {
    let downloadedUrl = '';
    let filesInStorage = false;
    let progressLogged = '';

    const downloader = new BslServerDownloader({
      storagePath: '/mock/storage',
      fileExists: () => filesInStorage,
      fetchRelease: async () => ({
        tag_name: 'v1.0.7',
        assets: [
          {
            name: 'bsl-language-server-1.0.7.jar',
            browser_download_url: 'https://example.com/bsl.jar',
          },
        ],
      }),
      downloadFile: async (url) => {
        downloadedUrl = url;
        filesInStorage = true;
        return true;
      },
      onProgress: (msg) => {
        progressLogged = msg;
      },
    });

    const jarPath = await downloader.getServerJarPath();
    expect(downloadedUrl).toBe('https://example.com/bsl.jar');
    expect(filesInStorage).toBe(true);
    expect(jarPath).toBe(path.join('/mock/storage', 'bsl-language-server.jar'));
    expect(progressLogged).toContain('успешно');
  });

  it('uses fallback URL when GitHub API fails or rate-limits', async () => {
    let downloadedUrl = '';
    let filesInStorage = false;

    const downloader = new BslServerDownloader({
      storagePath: '/mock/storage',
      fileExists: () => filesInStorage,
      fetchRelease: async () => null,
      downloadFile: async (url) => {
        downloadedUrl = url;
        filesInStorage = true;
        return true;
      },
    });

    const jarPath = await downloader.getServerJarPath();
    expect(downloadedUrl).toBe(FALLBACK_JAR_URL);
    expect(jarPath).not.toBeNull();
  });

  it('returns null when download fails', async () => {
    const downloader = new BslServerDownloader({
      storagePath: '/mock/storage',
      fileExists: () => false,
      fetchRelease: async () => null,
      downloadFile: async () => false,
    });

    const jarPath = await downloader.getServerJarPath();
    expect(jarPath).toBeNull();
  });

  describe('Native distribution (Option A)', () => {
    it('determines correct OS postfix', () => {
      expect(BslServerDownloader.getNativeAssetPostfix('win32')).toBe('win');
      expect(BslServerDownloader.getNativeAssetPostfix('darwin')).toBe('mac');
      expect(BslServerDownloader.getNativeAssetPostfix('linux')).toBe('nix');
    });

    it('extracts native zip url from github release payload', () => {
      const releasePayload = {
        tag_name: 'v1.0.7',
        assets: [
          { name: 'bsl-language-server-1.0.7-exec.jar', browser_download_url: 'jar-url' },
          {
            name: 'bsl-language-server_win.zip',
            browser_download_url: 'https://example.com/bsl_win.zip',
          },
          {
            name: 'bsl-language-server_nix.zip',
            browser_download_url: 'https://example.com/bsl_nix.zip',
          },
        ],
      };

      expect(BslServerDownloader.extractNativeAssetUrl(releasePayload, 'win32')).toBe(
        'https://example.com/bsl_win.zip'
      );
      expect(BslServerDownloader.extractNativeAssetUrl(releasePayload, 'linux')).toBe(
        'https://example.com/bsl_nix.zip'
      );
    });

    it('returns existing native binary path without downloading if present', async () => {
      const downloader = new BslServerDownloader({
        storagePath: '/mock/storage',
        platform: 'win32',
        fileExists: (p) => p.endsWith('bsl-language-server.exe'),
        fetchRelease: async () => null,
      });

      const exePath = await downloader.getServerExecutablePath();
      expect(exePath).not.toBeNull();
      expect(exePath?.endsWith('bsl-language-server.exe')).toBe(true);
    });

    it('downloads and extracts native zip when executable not present', async () => {
      let downloadedUrl = '';
      let extractedArchive = '';
      let filesExtracted = false;

      const downloader = new BslServerDownloader({
        storagePath: '/mock/storage',
        platform: 'win32',
        fileExists: (p) => (filesExtracted ? p.endsWith('bsl-language-server.exe') : false),
        fetchRelease: async () => ({
          tag_name: 'v1.0.7',
          assets: [
            {
              name: 'bsl-language-server_win.zip',
              browser_download_url:
                'https://github.com/1c-syntax/bsl-language-server/releases/download/v1.0.7/bsl-language-server_win.zip',
            },
          ],
        }),
        downloadFile: async (url) => {
          downloadedUrl = url;
          return true;
        },
        extractZip: async (archivePath) => {
          extractedArchive = archivePath;
          filesExtracted = true;
          return true;
        },
      });

      const exePath = await downloader.getServerExecutablePath();
      expect(downloadedUrl).toContain('bsl-language-server_win.zip');
      expect(extractedArchive).toContain('bsl-server-download-');
      expect(extractedArchive.endsWith('.zip')).toBe(true);
      expect(exePath).not.toBeNull();
      expect(exePath?.endsWith('bsl-language-server.exe')).toBe(true);
    });

    it('patches bsl-language-server.cfg with suppression flags if missing', async () => {
      let writtenFile = '';
      let writtenContent = '';
      const initialCfg =
        '[Application]\napp.mainjar=$APPDIR\\bsl.jar\n\n[JavaOptions]\njava-options=-Xmx4g\n';

      const downloader = new BslServerDownloader({
        storagePath: '/mock/storage',
        platform: 'win32',
        fileExists: (p) =>
          p.endsWith('bsl-language-server.exe') || p.endsWith('bsl-language-server.cfg'),
        readFile: () => initialCfg,
        writeFile: (p, content) => {
          writtenFile = p;
          writtenContent = content;
        },
      });

      await downloader.getServerExecutablePath();
      expect(writtenFile).toContain('bsl-language-server.cfg');
      expect(writtenContent).toContain('java-options=--sun-misc-unsafe-memory-access=allow');
      expect(writtenContent).toContain('java-options=-XX:+IgnoreUnrecognizedVMOptions');
    });

    it('does not re-patch bsl-language-server.cfg if flags already present', async () => {
      let written = false;
      const existingCfg =
        '[JavaOptions]\njava-options=--sun-misc-unsafe-memory-access=allow\njava-options=-XX:+IgnoreUnrecognizedVMOptions\n';

      const downloader = new BslServerDownloader({
        storagePath: '/mock/storage',
        platform: 'win32',
        fileExists: (p) =>
          p.endsWith('bsl-language-server.exe') || p.endsWith('bsl-language-server.cfg'),
        readFile: () => existingCfg,
        writeFile: () => {
          written = true;
        },
      });

      await downloader.getServerExecutablePath();
      expect(written).toBe(false);
    });
  });
});
