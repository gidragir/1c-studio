import { execSync } from 'node:child_process';
import * as fs from 'node:fs';
import * as path from 'node:path';

interface RepositoryConfig {
  readonly name: string;
  readonly url: string;
  readonly output: string;
  readonly ignore: string;
}

const REPOSITORIES: readonly RepositoryConfig[] = [
  {
    name: 'md-sparrow',
    url: 'https://github.com/yellow-hammer/md-sparrow.git',
    output: '.references/md-sparrow.md',
    ignore: '**/target/**,**/.git/**,**/*.jar,**/*.png,**/*.zip',
  },
  {
    name: 'vscode-1c-platform-tools',
    url: 'https://github.com/yellow-hammer/vscode-1c-platform-tools.git',
    output: '.references/vscode-1c-platform-tools.md',
    ignore: '**/node_modules/**,**/dist/**,**/.git/**,package-lock.json,pnpm-lock.yaml',
  },
  {
    name: 'mcp-1c-platform-tools',
    url: 'https://github.com/yellow-hammer/mcp-1c-platform-tools.git',
    output: '.references/mcp-1c-platform-tools.md',
    ignore: '**/node_modules/**,**/dist/**,**/.git/**,package-lock.json',
  },
  {
    name: '1c-syntax',
    url: 'https://github.com/1c-syntax/1c-syntax.git',
    output: '.references/1c-syntax.md',
    ignore: '**/.git/**,**/node_modules/**,**/*.png,**/*.zip',
  },
  {
    name: 'vsc-language-1c-bsl',
    url: 'https://github.com/1c-syntax/vsc-language-1c-bsl.git',
    output: '.references/vsc-language-1c-bsl.md',
    ignore: '**/node_modules/**,**/dist/**,**/.git/**,package-lock.json',
  },
  {
    name: 'bsl-language-server',
    url: 'https://github.com/1c-syntax/bsl-language-server.git',
    output: '.references/bsl-language-server.md',
    ignore: '**/build/**,**/.gradle/**,**/.git/**,**/*.jar,**/*.zip',
  },
  {
    name: 'vanessa-runner',
    url: 'https://github.com/vanessa-opensource/vanessa-runner.git',
    output: '.references/vanessa-runner.md',
    ignore: '**/.git/**,**/vendor/**,**/*.zip',
  },
];

function cleanDirectory(dirPath: string): void {
  if (fs.existsSync(dirPath)) {
    try {
      fs.rmSync(dirPath, { recursive: true, force: true });
    } catch {
      // Игнорируем ошибки при очистке временных директорий
    }
  }
}

function main(): void {
  const targetArg = process.argv[2];
  const targets = targetArg
    ? REPOSITORIES.filter((r) => r.name.toLowerCase().includes(targetArg.toLowerCase()))
    : REPOSITORIES;

  if (targets.length === 0) {
    console.error(`[ERROR] Не найден репозиторий по фильтру: ${targetArg}`);
    console.log('Доступные имена:', REPOSITORIES.map((r) => r.name).join(', '));
    process.exit(1);
  }

  const rootDir = process.cwd();
  const referencesDir = path.join(rootDir, '.references');
  const tempBaseDir = path.join(referencesDir, '.tmp');

  if (!fs.existsSync(referencesDir)) {
    fs.mkdirSync(referencesDir, { recursive: true });
  }

  if (!fs.existsSync(tempBaseDir)) {
    fs.mkdirSync(tempBaseDir, { recursive: true });
  }

  for (const repo of targets) {
    const repoTempDir = path.join(tempBaseDir, repo.name);
    console.log('\n======================================================');
    console.log(`Обработка [${repo.name}] -> ${repo.output}`);
    console.log('======================================================');

    try {
      cleanDirectory(repoTempDir);

      console.log(`Клонирование: ${repo.url} ...`);
      execSync(`git clone --depth 1 ${repo.url} "${repoTempDir}"`, { stdio: 'inherit' });

      console.log('Генерация контекста через Repomix...');
      const outputPath = path.join(rootDir, repo.output);
      execSync(
        `npx -y repomix "${repoTempDir}" --output "${outputPath}" --ignore "${repo.ignore}" --style markdown`,
        { stdio: 'inherit' }
      );

      console.log(`[УСПЕХ] Контекст сохранен в ${repo.output}`);
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : String(err);
      console.error(`[ОШИБКА] Не удалось обработать ${repo.name}:`, errorMessage);
    } finally {
      cleanDirectory(repoTempDir);
    }
  }

  // Очистка корневой временной папки
  cleanDirectory(tempBaseDir);

  console.log('\n[ГОТОВО] Все запрошенные контексты успешно выгружены в .references/');
}

main();
