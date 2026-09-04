import { describe, expect, it } from 'vitest';
import { PlatformManager } from './PlatformManager';

describe('PlatformManager', () => {
  it('detects installed 1cv8 platform versions on Windows', () => {
    const manager = new PlatformManager({
      platform: 'win32',
      programFilesPath: 'C:\\Program Files\\1cv8',
      directoryExists: (d) => d.includes('1cv8'),
      listDirectories: () => ['8.3.24.1342', '8.3.25.1200', 'conf'],
      fileExists: (f) => f.endsWith('1cv8.exe'),
    });

    const platforms = manager.findInstalledPlatforms();
    expect(platforms.length).toBe(2);
    expect(platforms[0].version).toBe('8.3.25.1200');
    expect(platforms[0].executablePath).toContain('1cv8.exe');
  });

  it('returns empty list when 1C directory does not exist', () => {
    const manager = new PlatformManager({
      platform: 'win32',
      programFilesPath: 'C:\\Program Files\\1cv8',
      directoryExists: () => false,
      listDirectories: () => [],
      fileExists: () => false,
    });

    const platforms = manager.findInstalledPlatforms();
    expect(platforms).toEqual([]);
  });
});
