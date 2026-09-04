import * as fs from 'node:fs';
import * as path from 'node:path';

export interface BslServerDownloaderOptions {
  storagePath: string;
  fileExists?: (p: string) => boolean;
}

export interface GitHubReleaseAsset {
  name: string;
  browser_download_url: string;
}

export interface GitHubRelease {
  tag_name: string;
  assets: GitHubReleaseAsset[];
}

export class BslServerDownloader {
  private storagePath: string;
  private fileExists: (p: string) => boolean;

  constructor(options: BslServerDownloaderOptions) {
    this.storagePath = options.storagePath;
    this.fileExists = options.fileExists ?? ((p) => fs.existsSync(p));
  }

  public static extractJarAssetUrl(release: GitHubRelease): string | null {
    const jarAsset = release.assets?.find((a) => a.name.endsWith('.jar'));
    return jarAsset ? jarAsset.browser_download_url : null;
  }

  public async getServerJarPath(): Promise<string> {
    const defaultJarName = 'bsl-language-server.jar';
    const localJar = path.join(this.storagePath, defaultJarName);

    if (this.fileExists(localJar)) {
      return localJar;
    }

    return localJar;
  }
}
