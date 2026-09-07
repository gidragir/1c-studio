import * as cp from 'node:child_process';
import * as fs from 'node:fs';
import * as http from 'node:http';
import * as https from 'node:https';
import * as path from 'node:path';
import { URL } from 'node:url';

export interface GitHubReleaseAsset {
  name: string;
  browser_download_url: string;
}

export interface GitHubRelease {
  tag_name: string;
  assets: GitHubReleaseAsset[];
}

export interface BslServerDownloaderOptions {
  storagePath: string;
  platform?: NodeJS.Platform;
  fileExists?: (p: string) => boolean;
  fetchRelease?: () => Promise<GitHubRelease | null>;
  downloadFile?: (
    url: string,
    destPath: string,
    onProgress?: (msg: string) => void
  ) => Promise<boolean>;
  extractZip?: (archivePath: string, destDir: string) => Promise<boolean>;
  findExecutable?: (dir: string, binName: string) => string | null;
  readFile?: (p: string) => string;
  writeFile?: (p: string, content: string) => void;
  onProgress?: (message: string) => void;
}

export const FALLBACK_JAR_URL =
  'https://github.com/1c-syntax/bsl-language-server/releases/download/v1.0.7/bsl-language-server-1.0.7-exec.jar';

export function getFallbackZipUrl(platform: NodeJS.Platform = process.platform): string {
  const postfix = BslServerDownloader.getNativeAssetPostfix(platform);
  return `https://github.com/1c-syntax/bsl-language-server/releases/download/v1.0.7/bsl-language-server_${postfix}.zip`;
}

function followRedirectGet(
  targetUrl: string,
  headers: Record<string, string>,
  resolve: (res: http.IncomingMessage) => void,
  reject: (err: Error) => void,
  maxRedirects = 5
): void {
  try {
    const parsed = new URL(targetUrl);
    const client = parsed.protocol === 'http:' ? http : https;
    const req = client.get(
      targetUrl,
      {
        headers: {
          'User-Agent': '1C-Studio',
          ...headers,
        },
      },
      (res) => {
        if (
          res.statusCode &&
          res.statusCode >= 300 &&
          res.statusCode < 400 &&
          res.headers.location
        ) {
          if (maxRedirects <= 0) {
            res.resume();
            reject(new Error('Too many redirects'));
            return;
          }
          res.resume();
          const nextUrl = new URL(res.headers.location, targetUrl).toString();
          followRedirectGet(nextUrl, headers, resolve, reject, maxRedirects - 1);
          return;
        }
        resolve(res);
      }
    );
    req.on('error', reject);
  } catch (err) {
    reject(err instanceof Error ? err : new Error(String(err)));
  }
}

async function defaultFetchRelease(): Promise<GitHubRelease | null> {
  return new Promise<GitHubRelease | null>((resolve) => {
    followRedirectGet(
      'https://api.github.com/repos/1c-syntax/bsl-language-server/releases/latest',
      { Accept: 'application/vnd.github.v3+json' },
      (res) => {
        if (!res.statusCode || res.statusCode < 200 || res.statusCode >= 300) {
          res.resume();
          resolve(null);
          return;
        }
        let data = '';
        res.setEncoding('utf8');
        res.on('data', (chunk) => {
          data += chunk;
        });
        res.on('end', () => {
          try {
            const parsed = JSON.parse(data) as GitHubRelease;
            resolve(parsed);
          } catch {
            resolve(null);
          }
        });
      },
      () => {
        resolve(null);
      }
    );
  });
}

async function defaultDownloadFile(
  url: string,
  destPath: string,
  onProgress?: (msg: string) => void
): Promise<boolean> {
  return new Promise<boolean>((resolve) => {
    followRedirectGet(
      url,
      {},
      (res) => {
        if (!res.statusCode || res.statusCode < 200 || res.statusCode >= 300) {
          res.resume();
          resolve(false);
          return;
        }

        const dir = path.dirname(destPath);
        if (!fs.existsSync(dir)) {
          fs.mkdirSync(dir, { recursive: true });
        }

        const tmpPath = `${destPath}.tmp.${Date.now()}`;
        const fileStream = fs.createWriteStream(tmpPath);

        const totalBytes = Number.parseInt(res.headers['content-length'] || '0', 10);
        let downloadedBytes = 0;
        let lastReport = Date.now();

        res.on('data', (chunk: Buffer) => {
          downloadedBytes += chunk.length;
          const now = Date.now();
          if (totalBytes > 0 && now - lastReport > 1500) {
            lastReport = now;
            const mb = (downloadedBytes / 1024 / 1024).toFixed(1);
            const totalMb = (totalBytes / 1024 / 1024).toFixed(1);
            const pct = Math.round((downloadedBytes * 100) / totalBytes);
            onProgress?.(`Загрузка bsl-language-server: ${pct}% (${mb} MB / ${totalMb} MB)...`);
          }
        });

        res.pipe(fileStream);

        fileStream.on('finish', () => {
          fileStream.close(() => {
            try {
              fs.renameSync(tmpPath, destPath);
              resolve(true);
            } catch {
              resolve(false);
            }
          });
        });

        fileStream.on('error', () => {
          try {
            fs.unlinkSync(tmpPath);
          } catch {
            // ignore
          }
          resolve(false);
        });

        res.on('error', () => {
          try {
            fs.unlinkSync(tmpPath);
          } catch {
            // ignore
          }
          resolve(false);
        });
      },
      () => {
        resolve(false);
      }
    );
  });
}

async function defaultExtractZip(archivePath: string, destDir: string): Promise<boolean> {
  return new Promise<boolean>((resolve) => {
    if (!fs.existsSync(destDir)) {
      fs.mkdirSync(destDir, { recursive: true });
    }
    const isWin = process.platform === 'win32';
    const command = isWin
      ? `powershell.exe -NoProfile -NonInteractive -Command "Expand-Archive -LiteralPath '${archivePath}' -DestinationPath '${destDir}' -Force"`
      : `unzip -q -o "${archivePath}" -d "${destDir}"`;

    cp.exec(command, (err) => {
      if (err) {
        resolve(false);
      } else {
        resolve(true);
      }
    });
  });
}

function defaultFindExecutable(dir: string, binName: string): string | null {
  if (!fs.existsSync(dir)) {
    return null;
  }
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      const found = defaultFindExecutable(fullPath, binName);
      if (found) {
        return found;
      }
    } else if (entry.isFile() && entry.name.toLowerCase() === binName.toLowerCase()) {
      return fullPath;
    }
  }
  return null;
}

export class BslServerDownloader {
  public readonly storagePath: string;
  private platform: NodeJS.Platform;
  private fileExists: (p: string) => boolean;
  private fetchRelease: () => Promise<GitHubRelease | null>;
  private downloadFile: (
    url: string,
    destPath: string,
    onProgress?: (msg: string) => void
  ) => Promise<boolean>;
  private extractZip: (archivePath: string, destDir: string) => Promise<boolean>;
  private findExecutable: (dir: string, binName: string) => string | null;
  private readFile: (p: string) => string;
  private writeFile: (p: string, content: string) => void;
  private onProgress?: (message: string) => void;

  constructor(options: BslServerDownloaderOptions) {
    this.storagePath = options.storagePath;
    this.platform = options.platform ?? process.platform;
    this.fileExists = options.fileExists ?? ((p) => fs.existsSync(p));
    this.fetchRelease = options.fetchRelease ?? defaultFetchRelease;
    this.downloadFile = options.downloadFile ?? defaultDownloadFile;
    this.extractZip = options.extractZip ?? defaultExtractZip;
    this.findExecutable = options.findExecutable ?? defaultFindExecutable;
    this.readFile = options.readFile ?? ((p) => fs.readFileSync(p, 'utf8'));
    this.writeFile = options.writeFile ?? ((p, content) => fs.writeFileSync(p, content, 'utf8'));
    this.onProgress = options.onProgress;
  }

  public static getNativeAssetPostfix(platform: NodeJS.Platform = process.platform): string {
    if (platform === 'win32') {
      return 'win';
    }
    if (platform === 'darwin') {
      return 'mac';
    }
    return 'nix';
  }

  public static extractNativeAssetUrl(
    release: GitHubRelease,
    platform: NodeJS.Platform = process.platform
  ): string | null {
    const postfix = BslServerDownloader.getNativeAssetPostfix(platform);
    const targetName = `bsl-language-server_${postfix}.zip`;
    const asset = release.assets?.find((a) => a.name === targetName);
    return asset ? asset.browser_download_url : null;
  }

  public static extractJarAssetUrl(release: GitHubRelease): string | null {
    const execJar = release.assets?.find(
      (a) => a.name.includes('-exec') && a.name.endsWith('.jar')
    );
    if (execJar) {
      return execJar.browser_download_url;
    }
    const jarAsset = release.assets?.find(
      (a) => !a.name.includes('sources') && !a.name.includes('javadoc') && a.name.endsWith('.jar')
    );
    return jarAsset ? jarAsset.browser_download_url : null;
  }

  public async getServerExecutablePath(customPath?: string): Promise<string | null> {
    if (customPath && this.fileExists(customPath)) {
      return customPath;
    }

    const binName = this.platform === 'win32' ? 'bsl-language-server.exe' : 'bsl-language-server';
    const serverInstallDir = path.join(this.storagePath, 'bsl-server');

    // 1. Проверяем, существует ли уже распакованный бинарник
    const directCandidate = path.join(serverInstallDir, binName);
    if (this.fileExists(directCandidate)) {
      this.ensureJvmConfigOptions(serverInstallDir);
      return directCandidate;
    }
    const existing = this.findExecutable(serverInstallDir, binName);
    if (existing && this.fileExists(existing)) {
      this.ensureJvmConfigOptions(serverInstallDir);
      return existing;
    }

    // 2. Скачивание и распаковка zip-дистрибутива
    this.onProgress?.('Загрузка bsl-language-server с GitHub...');

    let downloadUrl: string | null = null;
    const release = await this.fetchRelease();
    if (release) {
      downloadUrl = BslServerDownloader.extractNativeAssetUrl(release, this.platform);
    }

    if (!downloadUrl) {
      downloadUrl = getFallbackZipUrl(this.platform);
    }

    const tempZip = path.join(this.storagePath, `bsl-server-download-${Date.now()}.zip`);
    const downloaded = await this.downloadFile(downloadUrl, tempZip, this.onProgress);
    if (!downloaded) {
      return null;
    }

    this.onProgress?.('Распаковка bsl-language-server...');
    const extracted = await this.extractZip(tempZip, serverInstallDir);

    try {
      if (fs.existsSync(tempZip)) {
        fs.unlinkSync(tempZip);
      }
    } catch {
      // ignore
    }

    if (!extracted) {
      return null;
    }

    this.ensureJvmConfigOptions(serverInstallDir);

    if (this.fileExists(directCandidate)) {
      return directCandidate;
    }

    const binaryPath = this.findExecutable(serverInstallDir, binName);
    if (binaryPath && this.fileExists(binaryPath)) {
      if (this.platform !== 'win32') {
        try {
          fs.chmodSync(binaryPath, 0o755);
        } catch {
          // ignore
        }
      }
      this.onProgress?.('bsl-language-server готов к запуску.');
      return binaryPath;
    }

    return null;
  }

  private ensureJvmConfigOptions(serverInstallDir: string): void {
    const cfgPath = path.join(serverInstallDir, 'app', 'bsl-language-server.cfg');
    if (!this.fileExists(cfgPath)) {
      return;
    }

    try {
      const content = this.readFile(cfgPath);
      const missingUnsafe = !content.includes('--sun-misc-unsafe-memory-access=allow');
      const missingIgnore = !content.includes('-XX:+IgnoreUnrecognizedVMOptions');

      if (!missingUnsafe && !missingIgnore) {
        return;
      }

      const flagsToAdd: string[] = [];
      if (missingUnsafe) {
        flagsToAdd.push('java-options=--sun-misc-unsafe-memory-access=allow');
      }
      if (missingIgnore) {
        flagsToAdd.push('java-options=-XX:+IgnoreUnrecognizedVMOptions');
      }

      let newContent = content;
      if (newContent.includes('[JavaOptions]')) {
        newContent = newContent.replace('[JavaOptions]', `[JavaOptions]\n${flagsToAdd.join('\n')}`);
      } else {
        newContent += `\n[JavaOptions]\n${flagsToAdd.join('\n')}\n`;
      }

      this.writeFile(cfgPath, newContent);
    } catch {
      // Ignore configuration patching failure to avoid breaking startup
    }
  }

  public async getServerJarPath(customPath?: string): Promise<string | null> {
    if (customPath && this.fileExists(customPath)) {
      return customPath;
    }

    const defaultJarName = 'bsl-language-server.jar';
    const localJar = path.join(this.storagePath, defaultJarName);

    if (this.fileExists(localJar)) {
      return localJar;
    }

    this.onProgress?.('Загрузка bsl-language-server.jar с GitHub...');

    let downloadUrl: string | null = null;
    const release = await this.fetchRelease();
    if (release) {
      downloadUrl = BslServerDownloader.extractJarAssetUrl(release);
    }

    if (!downloadUrl) {
      downloadUrl = FALLBACK_JAR_URL;
    }

    const success = await this.downloadFile(downloadUrl, localJar, this.onProgress);
    if (success && this.fileExists(localJar)) {
      this.onProgress?.('bsl-language-server.jar успешно загружен.');
      return localJar;
    }

    return null;
  }
}
