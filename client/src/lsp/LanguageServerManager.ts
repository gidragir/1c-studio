export interface LanguageServerManagerOptions {
  javaPath: string;
  jarPath: string;
  jvmArgs?: string[];
}

export interface ExecutableOptions {
  command: string;
  args: string[];
}

export class LanguageServerManager {
  private javaPath: string;
  private jarPath: string;
  private jvmArgs: string[];

  constructor(options: LanguageServerManagerOptions) {
    this.javaPath = options.javaPath;
    this.jarPath = options.jarPath;
    this.jvmArgs = options.jvmArgs || [];
  }

  public getServerExecutableOptions(): ExecutableOptions {
    return {
      command: this.javaPath,
      args: [...this.jvmArgs, '-jar', this.jarPath],
    };
  }
}
