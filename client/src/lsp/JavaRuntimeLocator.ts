import * as fs from 'node:fs';
import * as path from 'node:path';

export interface JavaLocatorOptions {
  env?: NodeJS.ProcessEnv;
  platform?: NodeJS.Platform;
  fileExists?: (filePath: string) => boolean;
}

export class JavaRuntimeLocator {
  private env: NodeJS.ProcessEnv;
  private platform: NodeJS.Platform;
  private fileExists: (filePath: string) => boolean;

  constructor(options?: JavaLocatorOptions) {
    this.env = options?.env ?? process.env;
    this.platform = options?.platform ?? process.platform;
    this.fileExists = options?.fileExists ?? ((p: string) => fs.existsSync(p));
  }

  public findJavaExecutable(customPath?: string): string | null {
    if (customPath && this.fileExists(customPath)) {
      return customPath;
    }

    const p = this.platform === 'win32' ? path.win32 : path.posix;
    const javaBinName = this.platform === 'win32' ? 'java.exe' : 'java';

    // 1. Check JAVA_HOME
    const javaHome = this.env.JAVA_HOME;
    if (javaHome) {
      const candidate = p.join(javaHome, 'bin', javaBinName);
      if (this.fileExists(candidate)) {
        return candidate;
      }
    }

    // 2. Check standard system locations on Windows
    if (this.platform === 'win32') {
      const programFiles = this.env.ProgramFiles ?? 'C:\\Program Files';
      const commonDirs = [
        path.join(programFiles, 'Eclipse Adoptium'),
        path.join(programFiles, 'BellSoft'),
        path.join(programFiles, 'Java'),
      ];
      for (const dir of commonDirs) {
        const candidate = path.join(dir, 'bin', javaBinName);
        if (this.fileExists(candidate)) {
          return candidate;
        }
      }
    }

    return null;
  }
}
