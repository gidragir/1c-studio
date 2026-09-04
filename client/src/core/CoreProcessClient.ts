export interface CoreProcessOptions {
  binaryPath: string;
}

export interface JsonRpcRequest {
  jsonrpc: '2.0';
  id: number | string;
  method: string;
  params?: unknown;
}

export interface JsonRpcResponse {
  jsonrpc: '2.0';
  id: number | string;
  result?: unknown;
  error?: {
    code: number;
    message: string;
  };
}

export class CoreProcessClient {
  private binaryPath: string;

  constructor(options: CoreProcessOptions) {
    this.binaryPath = options.binaryPath;
  }

  public getBinaryPath(): string {
    return this.binaryPath;
  }

  public formatRequest(method: string, params: unknown = {}, id: number | string = 1): string {
    const req: JsonRpcRequest = {
      jsonrpc: '2.0',
      id,
      method,
      params,
    };
    return `${JSON.stringify(req)}\n`;
  }

  public parseResponse(rawLine: string): JsonRpcResponse {
    return JSON.parse(rawLine) as JsonRpcResponse;
  }
}
