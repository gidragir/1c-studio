export interface LanguageServerManagerOptions {
  javaPath: string;
  jarPath: string;
}

export interface ExecutableOptions {
  command: string;
  args: string[];
}

export class LanguageServerManager {
  private javaPath: string;
  private jarPath: string;

  constructor(options: LanguageServerManagerOptions) {
    this.javaPath = options.javaPath;
    this.jarPath = options.jarPath;
  }

  public getServerExecutableOptions(): ExecutableOptions {
    return {
      command: this.javaPath,
      args: ['-jar', this.jarPath],
    };
  }
}
