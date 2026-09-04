import * as fs from 'node:fs';
import * as path from 'node:path';

export interface PlatformInfo {
  version: string;
  executablePath: string;
}

export interface PlatformManagerOptions {
  platform?: NodeJS.Platform;
  programFilesPath?: string;
  directoryExists?: (d: string) => boolean;
  listDirectories?: (d: string) => string[];
  fileExists?: (f: string) => boolean;
}

export class PlatformManager {
  private platform: NodeJS.Platform;
  private basePath: string;
  private directoryExists: (d: string) => boolean;
  private listDirectories: (d: string) => string[];
  private fileExists: (f: string) => boolean;

  constructor(options?: PlatformManagerOptions) {
    this.platform = options?.platform ?? process.platform;
    this.basePath =
      options?.programFilesPath ??
      (this.platform === 'win32' ? 'C:\\Program Files\\1cv8' : '/opt/1cv8');
    this.directoryExists =
      options?.directoryExists ?? ((d) => fs.existsSync(d) && fs.statSync(d).isDirectory());
    this.listDirectories =
      options?.listDirectories ?? ((d) => (fs.existsSync(d) ? fs.readdirSync(d) : []));
    this.fileExists = options?.fileExists ?? ((f) => fs.existsSync(f));
  }

  public findInstalledPlatforms(): PlatformInfo[] {
    if (!this.directoryExists(this.basePath)) {
      return [];
    }

    const p = this.platform === 'win32' ? path.win32 : path.posix;
    const exeName = this.platform === 'win32' ? '1cv8.exe' : '1cv8';

    const entries = this.listDirectories(this.basePath);
    const versionPattern = /^8\.\d+\.\d+\.\d+$/;

    const platforms: PlatformInfo[] = [];

    for (const entry of entries) {
      if (versionPattern.test(entry)) {
        const exePath = p.join(this.basePath, entry, 'bin', exeName);
        if (this.fileExists(exePath)) {
          platforms.push({
            version: entry,
            executablePath: exePath,
          });
        }
      }
    }

    // Sort descending by version
    return platforms.sort((a, b) =>
      b.version.localeCompare(a.version, undefined, { numeric: true })
    );
  }
}
