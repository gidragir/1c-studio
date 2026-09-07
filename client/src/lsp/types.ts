export type ServerStatus = 'disabled' | 'stopped' | 'starting' | 'running' | 'stopping' | 'error';

export type ServerStartErrorKind =
  | 'JavaNotFound'
  | 'JarNotFound'
  | 'JarCorrupted'
  | 'ProcessCrash'
  | 'Timeout'
  | 'AlreadyStarting';

export interface ServerStartError {
  kind: ServerStartErrorKind;
  message: string;
  details?: unknown;
}

export type Result<T, E> = { ok: true; value: T } | { ok: false; error: E };

export interface ILanguageServerProvider {
  readonly id: string;
  readonly status: ServerStatus;
  start(): Promise<Result<void, ServerStartError>>;
  stop(): Promise<Result<void, Error>>;
  restart(): Promise<Result<void, ServerStartError>>;
  dispose(): Promise<void>;
}

export interface LanguageServerSettings {
  enabled: boolean;
  backend: 'bsl-language-server' | 'native-rust';
  serverPath?: string;
  javaPath?: string;
  jarPath?: string;
  jvmArgs: string[];
  traceServer: 'off' | 'messages' | 'verbose';
  language?: 'ru' | 'en';
  configurationPath?: string;
}
