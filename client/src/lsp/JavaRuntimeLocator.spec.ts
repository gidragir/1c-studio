import { describe, expect, it } from 'vitest';
import { JavaRuntimeLocator } from './JavaRuntimeLocator';

describe('JavaRuntimeLocator', () => {
  it('prioritizes customPath if specified and exists (TEST-LOCATE-01)', () => {
    const locator = new JavaRuntimeLocator({
      fileExists: (p) => p === 'D:\\custom\\bin\\java.exe',
    });

    const javaPath = locator.findJavaExecutable('D:\\custom\\bin\\java.exe');
    expect(javaPath).toBe('D:\\custom\\bin\\java.exe');
  });

  it('locates java executable from JAVA_HOME environment variable (TEST-LOCATE-02)', () => {
    const locator = new JavaRuntimeLocator({
      env: {
        JAVA_HOME: 'C:\\Program Files\\Java\\jdk-17',
      },
      platform: 'win32',
      fileExists: (path) => path.includes('java.exe'),
    });

    const javaPath = locator.findJavaExecutable();
    expect(javaPath).toBe('C:\\Program Files\\Java\\jdk-17\\bin\\java.exe');
  });

  it('locates java on Linux/posix from JAVA_HOME', () => {
    const locator = new JavaRuntimeLocator({
      env: {
        JAVA_HOME: '/usr/lib/jvm/default-java',
      },
      platform: 'linux',
      fileExists: (path) => path === '/usr/lib/jvm/default-java/bin/java',
    });

    const javaPath = locator.findJavaExecutable();
    expect(javaPath).toBe('/usr/lib/jvm/default-java/bin/java');
  });

  it('returns null when java is not found anywhere', () => {
    const locator = new JavaRuntimeLocator({
      env: {},
      platform: 'win32',
      fileExists: () => false,
    });

    const javaPath = locator.findJavaExecutable();
    expect(javaPath).toBeNull();
  });
});
