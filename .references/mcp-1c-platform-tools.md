This file is a merged representation of a subset of the codebase, containing files not matching ignore patterns, combined into a single document by Repomix.

# File Summary

## Purpose
This file contains a packed representation of a subset of the repository's contents that is considered the most important context.
It is designed to be easily consumable by AI systems for analysis, code review,
or other automated processes.

## File Format
The content is organized as follows:
1. This summary section
2. Repository information
3. Directory structure
4. Repository files (if enabled)
5. Multiple file entries, each consisting of:
  a. A header with the file path (## File: path/to/file)
  b. The full contents of the file in a code block

## Usage Guidelines
- This file should be treated as read-only. Any changes should be made to the
  original repository files, not this packed version.
- When processing this file, use the file path to distinguish
  between different files in the repository.
- Be aware that this file may contain sensitive information. Handle it with
  the same level of security as you would the original repository.

## Notes
- Some files may have been excluded based on .gitignore rules and Repomix's configuration
- Binary files are not included in this packed representation. Please refer to the Repository Structure section for a complete list of file paths, including binary files
- Files matching these patterns are excluded: **/node_modules/**, **/dist/**, **/.git/**, package-lock.json
- Files matching patterns in .gitignore are excluded
- Files matching default ignore patterns are excluded
- Files are sorted by Git change count (files with more changes are at the bottom)

# Directory Structure
````
.cursor/
  rules/
    code-style.mdc
    evolution-no-legacy.mdc
    jsdoc.mdc
    naming-abbreviations.mdc
    project-context.mdc
  mcp.json.example
.github/
  ISSUE_TEMPLATE/
    bug_report.md
    config.yml
    feature_request.md
  workflows/
    release.yml
  FUNDING.yml
  PULL_REQUEST_TEMPLATE.md
docs/
  examples.md
  tool-parameters.md
resources/
  badges/
    deepwiki-badge.png
    telegram-chat.png
  1c-icon.png
src/
  cursorConfig.ts
  extension.ts
  formatCommandResult.ts
  index.ts
  ipcClient.ts
  logger.ts
  loggerServer.ts
  server.ts
  toolName.ts
  toolParams.ts
test/
  cursorConfig.test.ts
  formatCommandResult.test.ts
  ipcClient.test.ts
  server.test.ts
  toolName.test.ts
  toolParams.test.ts
.gitignore
.vscodeignore
CHANGELOG.md
cliff.toml
CONTRIBUTING.md
esbuild.config.mjs
LICENSE
package.json
README.md
tsconfig.json
````

# Files

## File: .cursor/rules/code-style.mdc
````
---
description: Стиль кода, коммиты и русский язык (как в 1c-platform-tools)
globs: **/*.ts
alwaysApply: false
---

# Стиль кода и коммиты

## Коммиты

- [Conventional Commits](https://www.conventionalcommits.org/ru/v1.0.0/): префиксы `feat:`, `fix:`, `docs:`, `chore:`, `refactor:` и т.д.
- Сообщения коммитов — **на русском**.

## Язык в коде и интерфейсе

- Комментарии в коде: на русском.
- Сообщения пользователю (showInformationMessage, showErrorMessage, текст в UI): на русском.
- Строки для логов: на русском.

## TypeScript

- Строгий режим (tsconfig), импорты Node с префиксом `node:` где уместно.
- Избегать `any`; использовать типы из `@types/vscode`, `@types/node`.

## JSDoc

- Документировать экспортируемые сущности и модули; комментарии на русском.
- Подробные правила — в [jsdoc.mdc](jsdoc.mdc).

## Перед коммитом

- Удалять отладочный вывод и лишние комментарии.

**Эволюция:** `.cursor/rules/evolution-no-legacy.mdc`.
````

## File: .cursor/rules/evolution-no-legacy.mdc
````
---
description: Не плодить обратную совместимость без явного запроса
alwaysApply: true
---

# Эволюция контракта

- **Не** вводить обратную совместимость по собственной инициативе: чтение устаревших имён настроек, параллельные ветки в коде, алиасы, дублирующие пути чтения конфигурации.
- Пока контракт **не зафиксирован** для внешних потребителей — переименовываем и ломаем API прямо, правим документацию и примеры.
- Совместимость и миграции — только по **явному** запросу или при опубликованной версии, которую нельзя сломать без обсуждения.
````

## File: .cursor/rules/jsdoc.mdc
````
---
description: Правила JSDoc для документации кода (mcp-1c-platform-tools)
globs: **/*.ts
alwaysApply: false
---

# JSDoc

## Общие правила

- **Язык комментариев**: русский (как в code-style и project-context).
- Документировать **все экспортируемые** сущности: функции, классы, методы, интерфейсы, типы, константы.
- Для **внутренних** (не экспортируемых) функций и типов — краткий JSDoc при неочевидном назначении.
- Файл: в начале модуля — один блок JSDoc с описанием назначения модуля (если не однострочный комментарий).

## Формат

- **Функция/метод**: описание в одну строку или короткий абзац; при наличии параметров или возвращаемого значения — теги `@param` и `@returns`.
- **Класс**: назначение класса и откуда берутся параметры (например env, конфиг).
- **Интерфейс/тип**: одно предложение о назначении и ключевых полях.
- **Константа/объект**: что представляет (например «Уровни логирования», «Схема параметров инструментов»).

## Теги

- `@param {Type} name — описание` — для параметров (тип опционален при наличии TypeScript).
- `@returns описание` — для возвращаемого значения (при неочевидном или важном).
- Не использовать `@description` отдельно — описание пишется в теле блока.

## Примеры

```ts
/**
 * Преобразует commandId расширения в имя MCP-инструмента (укладывается в лимит длины).
 *
 * @param commandId — полный идентификатор команды
 * @returns имя инструмента для MCP
 */
export function commandIdToToolName(commandId: string): string { ... }
```

```ts
/** Настройки подключения к IPC-серверу (хост, порт, токен, таймаут). */
export interface IpcClientConfig { ... }
```

```ts
/**
 * Выполняет JSON-RPC запрос к IPC-серверу.
 *
 * @param method — имя метода (например listCommands, executeCommand)
 * @param params — опциональные параметры
 * @returns результат из response.result (при ошибке — reject с сообщением сервера)
 */
public async request<T = unknown>(method: string, params?: Record<string, unknown>): Promise<T> { ... }
```

## Что не дублировать

- Не повторять в JSDoc то, что уже однозначно видно из сигнатуры и имени (например «возвращает Promise» для async-функции), если нет уточнений.
- Тесты: достаточно файлового JSDoc при необходимости; описание сценария оставлять в `describe`/`it`.

**Эволюция:** `.cursor/rules/evolution-no-legacy.mdc`.
````

## File: .cursor/rules/naming-abbreviations.mdc
````
---
description: Допустимые сокращения и лимит длины идентификаторов (1c-platform-tools, MCP)
alwaysApply: true
---

# Сокращения

## 1c-platform-tools

Разрешённые сокращения названия расширения и бренда **1c-platform-tools** (только латиница):

- **1Cpt**
- **1cpt**

Использовать в коде, комментариях, именах MCP-инструментов, документации и правилах, когда нужно уложиться в лимит длины или для краткости.

## Длина идентификаторов

Совместная длина **«имя MCP-сервера» + «имя инструмента»** не должна превышать **60 символов** (ограничение платформы MCP/Cursor). Иначе инструменты могут быть отфильтрованы и станут недоступны.

При формировании имён инструментов из commandId проверять итоговую длину и при необходимости применять сокращения (например, префикс 1cpt, сокращение длинных слов) так, чтобы лимит не превышался.

**Эволюция:** не вводить дубли имён/алиасов инструментов для «совместимости» без явного запроса — `.cursor/rules/evolution-no-legacy.mdc`.
````

## File: .cursor/rules/project-context.mdc
````
---
description: Контекст расширения 1C: Platform Tools MCP и регистрация инструментов
alwaysApply: true
---

# Контекст проекта

Расширение VS Code, которое предоставляет **MCP-сервер** (Model Context Protocol), чтобы агенты Cursor/VS Code могли вызывать команды 1c-platform-tools по IPC. Зависит от **yellow-hammer.1c-platform-tools**; расширение должно быть установлено, IPC включён (`1c-platform-tools.ipc.enabled`).

## Архитектура

- **Точка входа**: `src/extension.ts` регистрирует определение MCP-сервера и передаёт настройки IPC (порт, токен) через переменные окружения; процесс MCP запускает хост (Cursor/VS Code), выполняется `out/index.js` (Node).
- **MCP-сервер (standalone)**: `src/index.ts` — создаёт McpServer (версия из package.json), получает список команд расширения по IPC (`listCommands()`), регистрирует один инструмент на команду. Транспорт: stdio.
- **IPC-клиент**: `src/ipcClient.ts` — TCP-клиент к IPC-серверу расширения (хост/порт из env или по умолчанию). Методы: `listCommands()`, `executeCommand(commandId, args, projectPath)`.
- **Имена инструментов**: `src/toolName.ts` — `commandIdToToolName(commandId)` преобразует command ID расширения (например `1c-platform-tools.configuration.loadFromSrc`) в имена MCP-инструментов с сокращениями так, чтобы **суммарная длина «имя сервера + имя инструмента» не превышала 60 символов** (ограничение платформы). Допустимые сокращения (1Cpt, 1cpt) и правило 60 символов — в `.cursor/rules/naming-abbreviations.mdc`.
- **Логирование**: `src/logger.ts` — собственный `LogOutputChannel` расширения (канал «1C: Platform Tools MCP»; уровень, таймстемп и фильтрацию задаёт VS Code); `src/loggerServer.ts` — вывод в stderr для standalone-процесса MCP (уровень из env `MCP_1C_LOG_LEVEL`).
- **Иконка**: `resources/1c-icon.png` — иконка расширения, указывается в package.json.

## Динамическая регистрация инструментов

Инструменты **не** захардкожены. При старте MCP-сервер вызывает `ipcClient.listCommands()`, получает список command ID от расширения (IPC-метод `listCommands`). Для каждого ID регистрирует `server.tool(toolName, baseParamsShape, handler)`. Имя инструмента вычисляется из commandId через `commandIdToToolName()`. Добавление новой команды в 1c-platform-tools (и её отдача в listCommands) автоматически добавляет новый MCP-инструмент; в mcp-1c-platform-tools менять ничего не нужно, кроме возможного обновления сокращений в toolName.ts при превышении лимита длины.

## Параметры

У всех инструментов общая схема ввода (baseParamsShape): `projectPath` (обязательный), опционально `settingsFile`, `ibConnection`, `pathsOverride`. Расширение получает их и выполняет команду в контексте указанного проекта.

## Когда расширение недоступно

Если `listCommands` не удаётся (расширение не запущено, IPC выключен, таймаут), сервер регистрирует один инструмент (например `onec_platform_tools_status`) с сообщением, что нужно открыть проект 1С и включить IPC в настройках 1c-platform-tools.

## Ключевые соглашения

- **Коммиты**: [Conventional Commits](https://www.conventionalcommits.org/ru/v1.0.0/), сообщения на русском.
- **Комментарии и сообщения пользователю**: на русском.
- Типы: из `@types/node`, `@types/vscode`, избегать `any`.
- Логирование: в расширении — `src/logger.ts`; в процессе MCP — `src/loggerServer.ts` (stderr). Не использовать `console.log`/`console.error` в продакшн-коде.
- **Эволюция без самодельной совместимости**: см. `.cursor/rules/evolution-no-legacy.mdc`.
````

## File: .cursor/mcp.json.example
````
{
  "mcpServers": {
    "mcp-1c-platform-tools": {
      "command": "npx",
      "args": ["-y", "tsx", "../mcp-1c-platform-tools/src/index.ts"],
      "env": {
        "ONEC_IPC_HOST": "127.0.0.1",
        "ONEC_IPC_PORT": "40241"
      }
    }
  }
}
````

## File: .github/ISSUE_TEMPLATE/bug_report.md
````markdown
---
name: Сообщение об ошибке
about: Сообщить об ошибке в MCP-расширении
title: '[BUG] '
labels: 'bug'
assignees: ''
---

## Описание

Кратко: что не так.

## Как воспроизвести

1. …
2. Вызвать инструмент / действие …
3. Ошибка: …

## Ожидалось / произошло

- Ожидалось: …
- Произошло: …

## Окружение

- **VS Code / Cursor**: …
- **mcp-1c-platform-tools**, **1c-platform-tools**: …
- **ОС**: …
- **IPC включён**: да / нет

## Логи

При необходимости — Output, Developer Tools.

```txt

```
````

## File: .github/ISSUE_TEMPLATE/config.yml
````yaml
blank_issues_enabled: true
contact_links:
  - name: "\U0001F4AC Обсуждения"
    url: https://github.com/yellow-hammer/mcp-1c-platform-tools/discussions
    about: Задайте вопрос или поделитесь идеями в обсуждениях
  - name: "\U0001F4DA Документация"
    url: https://github.com/yellow-hammer/mcp-1c-platform-tools#readme
    about: Прочитайте документацию проекта
````

## File: .github/ISSUE_TEMPLATE/feature_request.md
````markdown
---
name: Предложение функции
about: Предложить новую функцию или улучшение
title: '[FEATURE] '
labels: 'enhancement'
assignees: ''
---

## Связано ли предложение с проблемой?

Опишите проблему. Например: "Мне всегда неудобно, когда [...]"

## Описание желаемого решения

Четкое и понятное описание того, что вы хотите видеть.

## Описание альтернатив

Опишите альтернативные решения или функции, которые вы рассматривали.

## Дополнительная информация

Добавьте любую другую информацию, скриншоты или примеры.
````

## File: .github/workflows/release.yml
````yaml
# Публикует VSIX MCP-сервера в GitHub Release, VS Code Marketplace и Open VSX Registry; обновляет CHANGELOG.
# Запуск: пуш тега v* или вручную (workflow_dispatch) с вводом версии.
name: Release

on:
  push:
    tags:
      - 'v*'
  workflow_dispatch:
    inputs:
      version:
        description: 'Версия релиза (например, v0.1.0 или v0.1.0-rc.1)'
        required: true
        type: string
      skip_publish:
        description: 'Пропустить публикацию в маркетплейсы (только GitHub Release)'
        required: false
        type: boolean
        default: false
      draft:
        description: 'Создать черновик релиза (не публикуется публично)'
        required: false
        type: boolean
        default: false
      prerelease:
        description: 'Пометить релиз как предварительный (alpha/beta/rc)'
        required: false
        type: boolean
        default: false

concurrency:
  group: release-${{ github.ref }}
  cancel-in-progress: false

jobs:
  release:
    runs-on: ubuntu-latest
    env:
      OVSX_TOKEN: ${{ secrets.OVSX_TOKEN }}
      VSCE_PAT: ${{ secrets.VSCE_PAT }}
    permissions:
      contents: write # создание релизов
      packages: write # публикация в VS Code Marketplace

    steps:
      - name: Получить код
        uses: actions/checkout@v7
        with:
          fetch-depth: 0 # нужно для git-cliff

      - name: Установить Node.js 20
        uses: actions/setup-node@v7
        with:
          node-version: '20'
          cache: 'npm'

      - name: Установить зависимости
        run: npm ci

      - name: Скомпилировать TypeScript
        run: npm run build

      - name: Определить версию (из тега или ввода)
        id: ver
        run: |
          if [ "${{ github.event_name }}" = "workflow_dispatch" ]; then
            VERSION="${{ github.event.inputs.version }}"
            VERSION=${VERSION#v}
          else
            VERSION=${GITHUB_REF#refs/tags/v}
          fi
          echo "version=$VERSION" >> "$GITHUB_OUTPUT"
          echo "Версия: $VERSION"

      - name: Обновить версию в package.json
        run: |
          git config --local user.email "action@github.com"
          git config --local user.name "GitHub Action"
          # Определяем основную ветку (main или master)
          if git show-ref --verify --quiet refs/remotes/origin/main; then
            BRANCH="main"
          elif git show-ref --verify --quiet refs/remotes/origin/master; then
            BRANCH="master"
          else
            BRANCH=$(git ls-remote --heads origin | grep -E '(main|master)' | head -1 | sed 's/.*refs\/heads\///' || echo "main")
          fi
          echo "Ветка: $BRANCH"
          git checkout $BRANCH
          VERSION="${{ steps.ver.outputs.version }}"
          # Обновляем версию в package.json и package-lock.json (ошибка игнорируется, если версия уже совпадает)
          npm version $VERSION --no-git-tag-version || echo "Версия уже совпадает — пропуск"
          git add package.json package-lock.json
          if git diff --staged --quiet; then
            echo "Версия уже совпадает — коммит не нужен"
          else
            git commit -m "chore(release): prepare for v$VERSION"
            git push origin $BRANCH
          fi

      - name: Создать и отправить тег, если его нет (workflow_dispatch)
        if: github.event_name == 'workflow_dispatch'
        run: |
          TAG="v${{ steps.ver.outputs.version }}"
          if git rev-parse "$TAG" >/dev/null 2>&1; then
            echo "Тег $TAG уже существует — пропуск"
          else
            git config --local user.email "action@github.com"
            git config --local user.name "GitHub Action"
            git tag -a "$TAG" -m "Release $TAG"
            git push origin "$TAG"
          fi

      - name: Установить Rust toolchain
        uses: dtolnay/rust-toolchain@stable
        with:
          toolchain: stable

      - name: Кэшировать cargo
        uses: actions/cache@v6
        with:
          path: |
            ~/.cargo/bin/
            ~/.cargo/registry/index/
            ~/.cargo/registry/cache/
            ~/.cargo/git/db/
          key: ${{ runner.os }}-cargo-git-cliff-${{ hashFiles('**/Cargo.lock') }}
          restore-keys: |
            ${{ runner.os }}-cargo-git-cliff-

      - name: Установить git-cliff
        run: |
          if ! command -v git-cliff &> /dev/null; then
            cargo install git-cliff --locked
          fi
          git-cliff --version

      - name: Сгенерировать CHANGELOG
        id: changelog
        run: |
          # --tag помечает версией релиза коммиты, которые ещё не покрыты тегом:
          # без него шаг «Обновить версию» уводит main вперёд тега, и первой
          # секцией журнала становится [Unreleased], попадая в описание релиза
          git-cliff --config cliff.toml --tag "v${{ steps.ver.outputs.version }}" --output CHANGELOG.md

          if [ -f CHANGELOG.md ]; then
            # Извлекаем только последний релиз (первый ## [version] до следующего ##)
            CHANGELOG=$(awk '
              /^## \[/ {
                if (found) exit
                found = 1
              }
              found { print }
            ' CHANGELOG.md)

            # Удаляем пустые строки в конце
            CHANGELOG=$(echo "$CHANGELOG" | sed -e :a -e '/^\n*$/{$d;N;ba' -e '}')

            # Секция [Unreleased] в описании релиза означает, что версия не
            # определилась: лучше ссылка на историю коммитов, чем такой заголовок
            if echo "$CHANGELOG" | head -n1 | grep -q 'Unreleased'; then
              CHANGELOG=""
            fi

            # Если changelog пустой или слишком короткий — fallback на историю коммитов
            if [ -z "$CHANGELOG" ] || [ ${#CHANGELOG} -lt 20 ]; then
              CHANGELOG="## Изменения\n\nСм. [историю коммитов](https://github.com/${{ github.repository }}/compare/${{ github.event.before }}...${{ github.ref }})"
            fi
          else
            CHANGELOG="## Изменения\n\nСм. [историю коммитов](https://github.com/${{ github.repository }}/compare/${{ github.event.before }}...${{ github.ref }})"
          fi

          # Многострочный вывод в GitHub Actions
          {
            echo 'changelog<<EOF'
            echo "$CHANGELOG"
            echo EOF
          } >> $GITHUB_OUTPUT
        continue-on-error: true

      - name: Закоммитить CHANGELOG
        run: |
          git config --local user.email "action@github.com"
          git config --local user.name "GitHub Action"
          if git show-ref --verify --quiet refs/remotes/origin/main; then
            BRANCH="main"
          elif git show-ref --verify --quiet refs/remotes/origin/master; then
            BRANCH="master"
          else
            BRANCH=$(git ls-remote --heads origin | grep -E '(main|master)' | head -1 | sed 's/.*refs\/heads\///' || echo "main")
          fi
          if [ -f CHANGELOG.md ]; then
            git add CHANGELOG.md
            if git diff --staged --quiet; then
              echo "CHANGELOG.md без изменений — коммит не нужен"
            else
              git commit -m "chore(deps): update changelog"
              git push origin $BRANCH
            fi
          fi
        continue-on-error: true

      - name: Собрать VSIX
        run: npm run package

      - name: Создать GitHub Release
        uses: softprops/action-gh-release@v3
        with:
          tag_name: v${{ steps.ver.outputs.version }}
          files: |
            *.vsix
          body: |
            ## Версия ${{ steps.ver.outputs.version }}

            ${{ steps.changelog.outputs.changelog }}

            ### Установка

            Скачайте файл `.vsix` и установите через VS Code:
            - `Ctrl+Shift+P` → `Extensions: Install from VSIX...`
          draft: ${{ github.event_name == 'workflow_dispatch' && github.event.inputs.draft == 'true' || false }}
          prerelease: ${{ github.event_name == 'workflow_dispatch' && github.event.inputs.prerelease == 'true' || false }}

      - name: Опубликовать в Open VSX Registry
        if: github.event_name != 'workflow_dispatch' || github.event.inputs.skip_publish != 'true'
        uses: HaaLeo/publish-vscode-extension@v2
        id: publishToOpenVSX
        with:
          pat: ${{ env.OVSX_TOKEN }}
          skipDuplicate: true

      - name: Опубликовать в VS Code Marketplace
        if: github.event_name != 'workflow_dispatch' || github.event.inputs.skip_publish != 'true'
        uses: HaaLeo/publish-vscode-extension@v2
        with:
          pat: ${{ env.VSCE_PAT }}
          registryUrl: https://marketplace.visualstudio.com
          extensionFile: ${{ steps.publishToOpenVSX.outputs.vsixPath }}
          skipDuplicate: true
````

## File: .github/FUNDING.yml
````yaml
github: yellow-hammer
custom: ['https://pay.cloudtips.ru/p/d752cb43', 'https://boosty.to/1carlo/donate']
````

## File: .github/PULL_REQUEST_TEMPLATE.md
````markdown
# Описание

Краткое описание изменений и цели PR.

Закрывает #

## Что сделано

<!-- Перечислите пункты -->

## Чек-лист

- [ ] Заголовок PR соответствует [Conventional Commits](https://www.conventionalcommits.org/ru/v1.0.0/) (например: `feat(scope): описание`)
- [ ] Проект успешно собирается (`npm run build`)
- [ ] Изменения протестированы вручную (при необходимости)
- [ ] Обновлена документация (README, CONTRIBUTING), если это необходимо
````

## File: docs/examples.md
````markdown
# Что писать агенту

Фразы для чата с агентом и что произойдёт. Технические параметры вызовов — в [tool-parameters.md](tool-parameters.md).

Агент ждёт завершения операции и показывает результат — отдельно просить об этом не нужно. Если хочется смотреть ход выполнения в терминале, скажите «запусти в терминале, не жди результата».

## Окружение и профили запуска

| Что написать | Что произойдёт |
|---|---|
| Покажи состояние окружения 1С | Версия vanessa-runner, активный профиль, файл настроек, база, временные параметры |
| Переключись на профиль test | Профиль станет активным для всех следующих команд, статус-бар обновится |
| Переключись на профиль qa | Если такого нет — ответ со списком доступных профилей |

## Тесты

| Что написать | Что произойдёт |
|---|---|
| Запусти vanessa-тесты | Прогон сценариев активного профиля, в ответе счётчики и упавшие тесты |
| Запусти vanessa-тесты с файлом настроек tools/vrunner.init.json | Прогон под другим файлом настроек, активный профиль не меняется |
| Запусти xunit-тесты | Сборка тестовых обработок и прогон |
| Запусти yaxunit-тесты | Прогон модулей тестового расширения |
| Проверь синтаксис конфигурации | Синтаксическая проверка; в ответе список ошибок с путями к модулям |
| Построй Allure-отчёт | Отчёт откроется в браузере |
| Настрой тестовые фреймворки: включи vanessa и yaxunit | В панели тестирования останутся только они |

Упавшие тесты, отсутствие отчёта и ошибки синтаксической проверки приходят с признаком неудачи: «успешно» только когда проверка действительно прошла.

Длинный лог в ответе обрезается до последних строк, целиком он остаётся в панели расширения.

## Конфигурация

| Что написать | Что произойдёт |
|---|---|
| Загрузи конфигурацию из исходников | Конфигурация базы обновится из src/cf |
| Загрузи изменения конфигурации от коммита HEAD~1 | Загрузятся только изменённые объекты |
| Выгрузи конфигурацию в исходники | Обновятся файлы в src/cf |
| Собери 1Cv8.cf из исходников | Файл конфигурации появится в build/out |

## Расширения

| Что написать | Что произойдёт |
|---|---|
| Загрузи расширения из исходников | Загрузятся все расширения решения из src/cfe |
| Загрузи расширение _ДемоРасширение | Загрузится только оно |
| Выгрузи расширение _ДемоРасширение в исходники | Обновятся файлы расширения в src/cfe |
| Загрузи тестовые расширения | YAxUnit и расширение с тестами уйдут в базу из tests/cfe |
| Собери тестовые расширения | *.cfe соберутся в build/out/tests/cfe |

## Информационная база

| Что написать | Что произойдёт |
|---|---|
| Создай пустую информационную базу | Файловая база в build/ib |
| Обнови конфигурацию информационной базы | Конфигурация базы приводится к исходникам |
| Обнови базу данных | Обновится структура базы |

## Обработки и отчёты

| Что написать | Что произойдёт |
|---|---|
| Собери внешние обработки | Обработки из src/epf соберутся в build/out/epf |
| Собери внешние отчёты | Отчёты из src/erf соберутся в build/out/erf |
| Запусти обработку build/out/epf/_ДемоЗаполнениеКонтрагентов.epf в Предприятии | Обработка выполнится в базе активного профиля |

## Сценарий: инициализация и прогон

Сценарии инициализации помечены тегом и живут в отдельном файле настроек, основной набор их исключает.

1. Покажи состояние окружения 1С
2. Запусти vanessa-тесты с файлом настроек tools/vrunner.init.json
3. Запусти vanessa-тесты

Шаг 2 выполнит только сценарии инициализации, шаг 3 — основной набор без них.

## Сценарий: работа под другим профилем

1. Переключись на профиль test
2. Обнови конфигурацию информационной базы
3. Запусти vanessa-тесты
4. Переключись на профиль default

Команды между шагами 1 и 4 выполняются в базе профиля test.

## Сценарий: база с нуля

1. Создай пустую информационную базу
2. Загрузи конфигурацию из исходников
3. Загрузи расширения yaxunit и yaxunit-test
4. Обнови базу данных
5. Запусти yaxunit-тесты

## Сценарий: правки под контролем проверок

1. Проверь синтаксис конфигурации
2. Загрузи изменения конфигурации от коммита HEAD~1
3. Проверь синтаксис конфигурации
4. Запусти yaxunit-тесты
````

## File: docs/tool-parameters.md
````markdown
# Параметры инструментов

`projectPath` и `wait` принимает каждый инструмент, остальные параметры появляются только у тех команд, к которым применимы: у прогона тестов нет `sha`, у настройки тестов нет `pathsOverride`.

| Параметр | Назначение |
|---|---|
| `projectPath` | Корень проекта 1С (папка с `packagedef`/`env.json`). Можно не передавать, если в VS Code открыт один проект |
| `settingsFile` | Файл настроек vanessa-runner относительно `projectPath`. По умолчанию активный профиль проекта (`env.json`) |
| `ibConnection` | Явная строка подключения к ИБ. Без неё берётся значение из файла настроек, иначе `/F./build/ib` |
| `pathsOverride` | Переопределение стандартных каталогов проекта (см. ниже) |
| `sha` | SHA коммита для `cf_loadInc`; пустая строка — полная загрузка |
| `extensions` | Явный список имён расширений для `cfe_*` и тестовых `test_*Exts`; без него — сохранённый выбор проекта |
| `updateDb` | Обновить конфигурацию БД (UpdateDBCfg) тем же запуском после загрузки: `cf_load`, `cf_loadFile`, `cf_loadByList`, `cf_loadInc`, `cfe_load`. Без параметра загрузка идёт без обновления, если в настройках проекта не задано иное |
| `profile` | Имя env-профиля для `env_selectProfile` (id, имя файла или подпись) |
| `frameworks` | Включаемые тестовые фреймворки для `test_configure` (vanessa, xunit, yaxunit, onescript, onebdd) |
| `execute`, `command` | Путь к EPF/ERF и строка `/C` для `epf_run` |
| `wait` | Ждать завершения и вернуть `{ success, exitCode, stdout, stderr, tests, artifact, durationMs }`. По умолчанию `true`: без ожидания исход операции неизвестен. `false` — команда уходит в UI-терминал, управление возвращается сразу |

Синхронный вызов ждёт до 30 минут; предел меняется переменной окружения `MCP_1C_WAIT_TIMEOUT_MS` в конфиге MCP. У самого агента бывает свой предел ожидания: если он обрывает долгую операцию, запускайте её с `wait: false` и смотрите ход выполнения в терминале VS Code.

## Профили запуска и settingsFile

`settingsFile` перекрывает активный профиль для конкретного вызова. Так выбирается нужный набор сценариев, не переключая профиль в статус-баре:

```jsonc
// прогон init-сценариев вместо основного набора
{ "projectPath": "C:/work/erp", "settingsFile": "tools/vrunner.init.json" }
```

## Каталоги проекта и pathsOverride

Инструменты работают по конвенции каталогов расширения. Если исходники лежат в другом месте, каталог указывается через `pathsOverride`, иначе они не попадут в сборку.

| Ключ | Каталог по умолчанию | Содержимое |
|---|---|---|
| `cf` | `src/cf` | Исходники конфигурации |
| `cfe` | `src/cfe` | Исходники расширений |
| `epf` | `src/epf` | Исходники внешних обработок |
| `erf` | `src/erf` | Исходники внешних отчётов |
| `out` | `build/out` | Результаты сборки; собранные `.epf` попадают в `build/out/epf` |

Пути указываются относительно `projectPath`:

```jsonc
// обработки лежат в tools/epf, а не в src/epf
{ "projectPath": "C:/work/erp", "pathsOverride": { "epf": "tools/epf" } }

// внешние отчёты в каталоге src/ert (историческое имя вместо src/erf)
{ "projectPath": "C:/work/erp", "pathsOverride": { "erf": "src/ert" } }
```

## Состояние окружения и контекст выполнения

- `env_status` — read-only инструмент: возвращает JSON с версией vanessa-runner, схемой настроек (v2/v3), активным профилем и файлом настроек, списком профилей, временными параметрами (пароль замаскирован) и итоговой строкой подключения. Вызывайте его перед операциями, когда важно, в каком окружении они выполнятся.
- Явно переданные `settingsFile` / `ibConnection` имеют приоритет над временными параметрами активного профиля; применение или отбрасывание временных параметров отражается строками `[контекст] ...` в stdout результата.
- Тестовые инструменты (`test_vanessa`, `test_xunit`, `test_yaxunit`) при `wait: true` возвращают фактический результат тестов по jUnit-отчёту: счётчики, путь к отчёту и упавшие тесты; упавшие тесты и отсутствующий отчёт дают `success: false`.
- `test_syntaxCheck` при `wait: true` возвращает список ошибок с путём к файлу модуля, путём по метаданным и текстом сообщения.
- Неудачный вызов помечается признаком ошибки: упавшие тесты, ошибки синтаксического контроля, ненулевой код возврата и обрыв связи с расширением.
- Длинный вывод процесса обрезается: в ответе остаётся хвост с пометкой о пропущенном начале, полный лог доступен в панели расширения.
````

## File: src/cursorConfig.ts
````typescript
/**
 * Конфиг MCP для агентов, которые не поддерживают провайдер MCP-серверов VS Code
 * (Cursor): путь к серверу прописывается в `.cursor/mcp.json` проекта.
 *
 * Путь к расширению содержит его версию, поэтому после обновления конфиг
 * указывает на несуществующий каталог и сервер падает с MODULE_NOT_FOUND.
 * Модуль пишет актуальный путь и чинит устаревший при запуске.
 */
import * as fs from "node:fs/promises";
import * as path from "node:path";

/** Имя сервера в конфиге агента. */
export const SERVER_NAME = "mcp-1c-platform-tools";

/** Признак записи, созданной этим расширением: каталог установленного расширения. */
const EXTENSION_DIR_MARKER = "yellow-hammer.mcp-1c-platform-tools";

/** Параметры записи о сервере. */
export interface CursorServerConfig {
	/** Абсолютный путь к запускаемому файлу сервера. */
	serverPath: string;
	/** Порт IPC расширения 1c-platform-tools. */
	port: number;
	/** Токен IPC (пустая строка — без токена). */
	token: string;
}

/** Результат обновления конфига. */
export type CursorConfigOutcome = "created" | "updated" | "unchanged";

/**
 * Строит запись о сервере для `.cursor/mcp.json`.
 *
 * @param config - Путь к серверу и параметры IPC
 * @returns Объект записи сервера
 */
export function buildServerEntry(config: CursorServerConfig): Record<string, unknown> {
	return {
		// Новый сервер Cursor добавляет выключенным; поле понимают не все
		// версии, поэтому пользователю о тумблере сообщается и текстом
		disabled: false,
		command: "node",
		args: [config.serverPath.replaceAll("\\", "/")],
		env: {
			ONEC_IPC_HOST: "127.0.0.1",
			ONEC_IPC_PORT: String(config.port),
			ONEC_IPC_TOKEN: config.token,
		},
	};
}

/**
 * Указывает ли запись на другую установку этого же расширения.
 *
 * Только такие записи обновляются автоматически: путь, заданный пользователем
 * вручную (например, на сборку из исходников), не трогаем.
 *
 * @param entry - Запись сервера из конфига
 * @param serverPath - Актуальный путь к серверу
 * @returns true, если запись устарела и создана этим расширением
 */
export function isStaleExtensionEntry(entry: unknown, serverPath: string): boolean {
	if (typeof entry !== "object" || entry === null) {
		return false;
	}
	const args = (entry as { args?: unknown }).args;
	if (!Array.isArray(args) || args.length === 0 || typeof args[0] !== "string") {
		return false;
	}
	const current = args[0].replaceAll("\\", "/");
	const actual = serverPath.replaceAll("\\", "/");
	return current !== actual && current.includes(EXTENSION_DIR_MARKER);
}

/**
 * Создаёт или обновляет `.cursor/mcp.json` проекта.
 *
 * Другие серверы в конфиге сохраняются. При `onlyIfStale` запись обновляется
 * только когда она указывает на другую установку этого расширения — так
 * автозапуск не перетирает ручную настройку и не создаёт файл без спроса.
 *
 * @param workspaceRoot - Корень проекта
 * @param config - Путь к серверу и параметры IPC
 * @param onlyIfStale - Обновлять только устаревшую запись, файл не создавать
 * @returns Что было сделано с конфигом
 */
export async function writeCursorConfig(
	workspaceRoot: string,
	config: CursorServerConfig,
	onlyIfStale = false
): Promise<CursorConfigOutcome> {
	const configPath = path.join(workspaceRoot, ".cursor", "mcp.json");

	let parsed: Record<string, unknown> = {};
	let existed = false;
	try {
		const raw = await fs.readFile(configPath, "utf8");
		const content = JSON.parse(raw.charCodeAt(0) === 0xfeff ? raw.slice(1) : raw);
		if (typeof content === "object" && content !== null && !Array.isArray(content)) {
			parsed = content as Record<string, unknown>;
			existed = true;
		}
	} catch {
		// файла нет или он повреждён — создаём заново
	}

	const servers =
		typeof parsed.mcpServers === "object" && parsed.mcpServers !== null
			? (parsed.mcpServers as Record<string, unknown>)
			: {};
	const current = servers[SERVER_NAME];

	if (onlyIfStale && !isStaleExtensionEntry(current, config.serverPath)) {
		return "unchanged";
	}

	servers[SERVER_NAME] = buildServerEntry(config);
	parsed.mcpServers = servers;

	await fs.mkdir(path.dirname(configPath), { recursive: true });
	await fs.writeFile(configPath, JSON.stringify(parsed, null, "\t") + "\n", "utf8");
	return existed ? "updated" : "created";
}
````

## File: src/extension.ts
````typescript
/**
 * Точка входа расширения VS Code: регистрирует MCP-сервер 1C Platform Tools (stdio).
 * Настройки IPC (порт, токен) передаются в процесс MCP через переменные окружения.
 */
import * as fs from "node:fs";
import * as path from "node:path";
import * as vscode from "vscode";
import { logger } from "./logger.js";
import { writeCursorConfig, CursorServerConfig } from "./cursorConfig.js";

const MCP_PROVIDER_ID = "mcp-1c-platform-tools";

/**
 * Активирует расширение: регистрирует провайдер определений MCP-сервера и подписывается на очистку логгера.
 *
 * @param context — контекст расширения VS Code
 */
export function activate(context: vscode.ExtensionContext): void {
	const pkg = JSON.parse(fs.readFileSync(path.join(context.extensionPath, "package.json"), "utf8"));
	const version = pkg.version;

	const serverPath = path.join(context.extensionPath, "out", "src", "index.js");
	const server = new vscode.McpStdioServerDefinition(
		"mcp-1c-platform-tools",
		"node",
		[serverPath],
		{ MCP_1C_SERVER_VERSION: version },
		version
	);
	(server as { cwd?: vscode.Uri }).cwd = vscode.Uri.file(context.extensionPath);

	context.subscriptions.push(
		vscode.lm.registerMcpServerDefinitionProvider(MCP_PROVIDER_ID, {
			provideMcpServerDefinitions: async () => [server],
		}),
		vscode.commands.registerCommand("mcp-1c-platform-tools.configureCursor", () =>
			configureCursor(serverPath, false)
		),
		{ dispose: () => logger.dispose() }
	);
	logger.info("1C: Platform Tools MCP: провайдер зарегистрирован");

	// Путь к серверу содержит версию расширения: после обновления запись в
	// .cursor/mcp.json указывает на несуществующий каталог — чиним молча
	void configureCursor(serverPath, true);
	void offerIpc();
}

/**
 * Предлагает включить IPC, без которого сервер не видит расширение 1c-platform-tools.
 *
 * Настройка чужая, поэтому при обычном запуске её не меняем молча: показываем
 * предложение с кнопкой.
 */
async function offerIpc(): Promise<void> {
	if (isIpcEnabled()) {
		return;
	}
	const enable = "Включить";
	const answer = await vscode.window.showInformationMessage(
		"MCP-серверу нужен IPC расширения 1c-platform-tools: без него инструменты недоступны.",
		enable
	);
	if (answer === enable) {
		await enableIpc();
	}
}

/**
 * Проверяет, включён ли IPC расширения 1c-platform-tools.
 *
 * @returns true, если настройка включена
 */
function isIpcEnabled(): boolean {
	return vscode.workspace.getConfiguration("1c-platform-tools").get<boolean>("ipc.enabled") === true;
}

/**
 * Включает IPC расширения 1c-platform-tools.
 *
 * @returns true, если настройка включена или уже была включена
 */
async function enableIpc(): Promise<boolean> {
	try {
		await vscode.workspace
			.getConfiguration("1c-platform-tools")
			.update("ipc.enabled", true, vscode.ConfigurationTarget.Global);
		logger.info("Включена настройка 1c-platform-tools.ipc.enabled");
		return true;
	} catch (err) {
		const message = err instanceof Error ? err.message : String(err);
		logger.warn(`Не удалось включить 1c-platform-tools.ipc.enabled: ${message}`);
		void vscode.window.showWarningMessage(
			"Не удалось включить 1c-platform-tools.ipc.enabled. Проверьте, что расширение 1c-platform-tools установлено."
		);
		return false;
	}
}

/**
 * Параметры IPC из настроек расширения 1c-platform-tools.
 *
 * @returns Порт и токен для передачи серверу
 */
function readIpcSettings(): { port: number; token: string } {
	const config = vscode.workspace.getConfiguration("1c-platform-tools");
	return {
		port: config.get<number>("ipc.port", 40241),
		token: config.get<string>("ipc.token") ?? "",
	};
}

/**
 * Записывает конфиг MCP для Cursor в открытые проекты.
 *
 * @param serverPath — путь к запускаемому файлу сервера
 * @param onlyIfStale — только починка устаревшего пути, без создания файла
 */
async function configureCursor(serverPath: string, onlyIfStale: boolean): Promise<void> {
	const folders = vscode.workspace.workspaceFolders ?? [];
	if (folders.length === 0) {
		if (!onlyIfStale) {
			void vscode.window.showWarningMessage(
				"Откройте проект 1С: конфиг записывается в .cursor/mcp.json проекта."
			);
		}
		return;
	}

	// Настройку MCP запросил сам пользователь: IPC входит в неё, отдельного
	// вопроса не задаём
	if (!onlyIfStale && !isIpcEnabled()) {
		await enableIpc();
	}

	const { port, token } = readIpcSettings();
	const config: CursorServerConfig = { serverPath, port, token };

	for (const folder of folders) {
		try {
			const outcome = await writeCursorConfig(folder.uri.fsPath, config, onlyIfStale);
			if (outcome === "unchanged") {
				continue;
			}
			logger.info(`Конфиг Cursor ${outcome === "created" ? "создан" : "обновлён"}: ${folder.name}`);
			if (!onlyIfStale) {
				void vscode.window.showInformationMessage(
					`Конфиг MCP для Cursor записан в ${folder.name}/.cursor/mcp.json. ` +
					"Перезагрузите окно, а затем включите сервер mcp-1c-platform-tools в настройках MCP: новый сервер Cursor добавляет выключенным."
				);
			} else {
				void vscode.window.showInformationMessage(
					`Путь к MCP-серверу в ${folder.name}/.cursor/mcp.json обновлён после обновления расширения. Перезагрузите окно.`
				);
			}
		} catch (err) {
			const message = err instanceof Error ? err.message : String(err);
			logger.error(`Не удалось записать конфиг Cursor (${folder.name}): ${message}`);
			if (!onlyIfStale) {
				void vscode.window.showErrorMessage(`Не удалось записать .cursor/mcp.json: ${message}`);
			}
		}
	}
}

/**
 * Деактивация расширения: освобождение ресурсов логгера.
 */
export function deactivate(): void {
	logger.dispose();
}
````

## File: src/formatCommandResult.ts
````typescript
/**
 * Преобразование результата команды расширения в строку для ответа MCP-инструмента.
 */

/**
 * Структурированный результат синхронного выполнения команды (wait: true).
 * Возвращается расширением 1c-platform-tools при выполнении операций в синхронном режиме.
 */
export interface StructuredCommandResult {
	/** Признак успешного завершения (exitCode === 0). */
	success: boolean;
	/** Код возврата процесса (0 = успех). */
	exitCode: number;
	/** Стандартный вывод процесса. */
	stdout?: string;
	/** Стандартный вывод ошибок процесса. */
	stderr?: string;
	/** Путь к итоговому артефакту (.epf, .cf, .cfe, отчёту и т.п.). */
	artifact?: string;
	/** ISO-строка времени начала операции. */
	startedAt?: string;
	/** ISO-строка времени окончания операции. */
	finishedAt?: string;
	/** Продолжительность операции в миллисекундах. */
	durationMs?: number;
	/** Ошибки синтакс-проверки (только для test_syntaxCheck). */
	errors?: StructuredSyntaxError[];
	/** Сводка прогона тестов по jUnit-отчёту (тестовые команды). */
	tests?: TestRunStats;
}

/**
 * Сводка прогона тестов, которую возвращает расширение по jUnit-отчёту.
 */
export interface TestRunStats {
	/** Всего тестов в отчёте. */
	total: number;
	/** Успешно пройдено. */
	passed: number;
	/** Упало (failure). */
	failed: number;
	/** Ошибки выполнения (error). */
	errors: number;
	/** Пропущено. */
	skipped: number;
	/** Файл или каталог отчёта. */
	reportPath: string;
	/** Имена упавших тестов (с ограничением количества). */
	failedTests: string[];
}

/**
 * Одна ошибка синтакс-проверки с привязкой к файлу и строке.
 */
export interface StructuredSyntaxError {
	/** Путь к файлу с ошибкой. */
	filepath: string;
	/** Путь по метаданным из отчёта (ОбщийМодуль.Имя.Модуль). */
	metadataPath?: string;
	/** Номер строки (если доступен). */
	line?: number;
	/** Номер столбца (если доступен). */
	column?: number;
	/** Уровень серьёзности. */
	severity?: "error" | "warning";
	/** Текст сообщения. */
	message: string;
	/** Режим проверки (ThinClient, Server, …). */
	mode?: string;
}

/**
 * Предел вывода процесса в ответе инструмента (символов на поток).
 * Лог сборки или прогона тестов доходит до сотен килобайт: целиком он вытесняет
 * из контекста агента всё остальное, а нужен из него хвост с ошибкой.
 */
const OUTPUT_LIMIT = 12_000;

/**
 * Обрезает длинный вывод процесса, оставляя хвост.
 *
 * @param text — вывод процесса
 * @returns вывод не длиннее предела, с пометкой об обрезке
 */
export function clampOutput(text: string): string {
	if (text.length <= OUTPUT_LIMIT) {
		return text;
	}
	const dropped = text.length - OUTPUT_LIMIT;
	const tail = text.slice(-OUTPUT_LIMIT);
	const fromLineBreak = tail.indexOf("\n");
	const aligned = fromLineBreak === -1 ? tail : tail.slice(fromLineBreak + 1);
	return `[начало вывода пропущено: ${dropped} символов]\n${aligned}`;
}

/**
 * Определяет, является ли значение структурированным результатом команды.
 *
 * @param value — произвольное значение
 * @returns true, если value содержит поля success (boolean) и exitCode (number)
 */
function isStructuredResult(value: unknown): value is StructuredCommandResult {
	if (typeof value !== "object" || value === null) {
		return false;
	}
	const o = value as Record<string, unknown>;
	return typeof o.success === "boolean" && typeof o.exitCode === "number";
}

/**
 * Форматирует структурированный результат в читаемую строку для агента.
 *
 * @param r — структурированный результат выполнения команды
 * @returns многострочная строка с итогом, артефактом, выводом и ошибками
 */
function formatStructured(r: StructuredCommandResult): string {
	const lines: string[] = [];

	// Для прогонов тестов итог формируется по фактическому результату тестов,
	// а не по коду возврата процесса: «Успех» без данных о тестах вводил
	// агента в заблуждение.
	if (r.tests) {
		const t = r.tests;
		const green = t.failed === 0 && t.errors === 0 && t.total > 0;
		lines.push(
			green
				? `Тесты пройдены: ${t.passed} из ${t.total}${t.skipped > 0 ? ` (пропущено: ${t.skipped})` : ""}`
				: `Тесты не пройдены: упало ${t.failed}, ошибок ${t.errors}, успешно ${t.passed} из ${t.total}`
		);
		lines.push(`Отчёт: ${t.reportPath}`);
		if (t.failedTests.length > 0) {
			lines.push("Упавшие тесты:");
			for (const name of t.failedTests) {
				lines.push(`  - ${name}`);
			}
		}
	} else if (r.success) {
		lines.push("Успех");
	} else {
		lines.push(`Ошибка (exitCode: ${r.exitCode})`);
	}

	if (r.artifact) {
		lines.push(`Артефакт: ${r.artifact}`);
	}

	if (r.durationMs != null) {
		lines.push(`Время выполнения: ${(r.durationMs / 1000).toFixed(1)} с`);
	}

	const stdout = r.stdout?.trim();
	if (stdout) {
		lines.push(`\nВывод:\n${clampOutput(stdout)}`);
	}

	const stderr = r.stderr?.trim();
	if (stderr) {
		lines.push(`\nСтандартный вывод ошибок:\n${clampOutput(stderr)}`);
	}

	if (r.errors && r.errors.length > 0) {
		lines.push(`\nОшибки (${r.errors.length}):`);
		for (const e of r.errors) {
			const loc = e.line != null
				? `:${e.line}${e.column != null ? `:${e.column}` : ""}`
				: "";
			const mode = e.mode ? ` [${e.mode}]` : "";
			lines.push(`  ${e.filepath}${loc} — ${e.message}${mode}`);
		}
	}

	return lines.join("\n");
}

/**
 * Определяет, закончилась ли команда неудачей.
 *
 * Ответ с таким признаком помечается isError, иначе клиент считает провал
 * обычным ответом: «Тесты не пройдены» ничем не отличается от «Успех».
 *
 * @param result — значение, возвращённое executeCommand
 * @returns true, если команда или прогон тестов завершились неудачей
 */
export function isFailedResult(result: unknown): boolean {
	if (!isStructuredResult(result)) {
		return false;
	}
	if (result.errors && result.errors.length > 0) {
		return true;
	}
	if (result.tests) {
		const t = result.tests;
		return t.failed > 0 || t.errors > 0 || t.total === 0;
	}
	return !result.success;
}

/**
 * Преобразует результат команды расширения в строку для ответа инструмента.
 *
 * Поддерживает три формата результата:
 * - структурированный { success, exitCode, stdout, stderr, artifact, errors } — возвращается при wait: true;
 * - строка — возвращается некоторыми командами напрямую;
 * - null/undefined — команда выполнена в UI-терминале без возврата данных.
 *
 * @param result — значение, возвращённое executeCommand
 * @returns читаемая строка для агента
 */
export function formatCommandResult(result: unknown): string {
	if (result === undefined || result === null) {
		return "Команда запущена в UI-терминале. Результат выполнения отображается в панели 1C: Platform Tools. Для получения структурированного вывода используйте параметр wait: true.";
	}

	if (typeof result === "string") {
		return result.trim() === "" ? "Выполнено." : clampOutput(result.trim());
	}

	if (isStructuredResult(result)) {
		return formatStructured(result);
	}

	if (typeof result === "object") {
		const o = result as Record<string, unknown>;
		if (typeof o.stdout === "string" && o.stdout.trim() !== "") {
			return o.stdout.trim();
		}
		if (typeof o.stderr === "string" && o.stderr.trim() !== "") {
			return o.stderr.trim();
		}
		if (typeof o.message === "string" && o.message.trim() !== "") {
			return o.message.trim();
		}
	}

	return "Выполнено.";
}
````

## File: src/index.ts
````typescript
/**
 * Точка входа MCP-сервера (stdio): подключает клиента IPC к сборке сервера.
 * Список инструментов и обработка вызовов живут в server.ts.
 */
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { IpcClient } from "./ipcClient.js";
import { logger } from "./loggerServer.js";
import { createMcpServer } from "./server.js";

/**
 * Возвращает версию MCP-сервера из переменной окружения или «0.0.0».
 *
 * @returns строка версии
 */
function getServerVersion(): string {
	return process.env.MCP_1C_SERVER_VERSION ?? "0.0.0";
}

/**
 * Поднимает сервер и подключает stdio-транспорт.
 */
async function main(): Promise<void> {
	const server = await createMcpServer(new IpcClient(), getServerVersion());
	await server.connect(new StdioServerTransport());
	logger.info("MCP-сервер 1C Platform Tools запущен (stdio)");
}

try {
	await main();
} catch (err) {
	logger.error(`MCP main: ${err instanceof Error ? err.message : String(err)}`);
	process.exitCode = 1;
}
````

## File: src/ipcClient.ts
````typescript
/**
 * TCP-клиент к IPC-серверу расширения 1c-platform-tools (JSON-RPC over newline-delimited JSON).
 * Используется standalone MCP-процессом для listCommands и executeCommand.
 */
import * as net from "node:net";
import { randomUUID } from "node:crypto";
import { logger } from "./loggerServer.js";

/** Команда расширения с заголовком: из неё строится описание инструмента. */
export interface CommandDescriptor {
	/** Идентификатор команды (1c-platform-tools.test.runAll). */
	id: string;
	/** Заголовок команды из package.json расширения. */
	title?: string;
	/** Категория команды из package.json расширения. */
	category?: string;
	/** Команда выполняется синхронно и возвращает результат. */
	supportsWait?: boolean;
}

/** Предел длины подробностей ошибки в сообщении (символов). */
const DETAILS_LIMIT = 500;

/**
 * Дополняет сообщение об ошибке подробностями от расширения.
 *
 * Расширение сообщает, например, какие каталоги открыты в VS Code при
 * несовпадении projectPath: без этого агент не знает, что исправить.
 *
 * @param details — поле details из ответа IPC
 * @returns строка для добавления к сообщению (пустая, если подробностей нет)
 */
function formatErrorDetails(details: unknown): string {
	if (details === undefined || details === null) {
		return "";
	}
	try {
		const text = JSON.stringify(details);
		if (!text || text === "{}" || text === "[]") {
			return "";
		}
		return `. Подробности: ${text.length > DETAILS_LIMIT ? `${text.slice(0, DETAILS_LIMIT)}…` : text}`;
	} catch {
		return "";
	}
}

/** Настройки подключения к IPC-серверу (хост, порт, токен, таймаут). */
export interface IpcClientConfig {
	host: string;
	port: number;
	token: string | null;
	timeoutMs: number;
}

/** Тело запроса к IPC-серверу. */
interface IpcRequestPayload {
	id: string;
	method: string;
	params?: Record<string, unknown>;
	token?: string;
}

/** Тело ответа IPC-сервера (result или error). */
interface IpcResponsePayload {
	id: string | null;
	result?: unknown;
	error?: {
		message: string;
		code?: string;
		details?: unknown;
	};
}

/**
 * Клиент для вызова методов расширения 1c-platform-tools по TCP (IPC).
 * Параметры по умолчанию берутся из env: ONEC_IPC_HOST, ONEC_IPC_PORT, ONEC_IPC_TOKEN.
 */
export class IpcClient {
	private readonly config: IpcClientConfig;

	/**
	 * Создаёт клиент с переданной конфигурацией или значениями из переменных окружения.
	 *
	 * @param config — частичная конфигурация (хост, порт, токен, timeoutMs)
	 */
	constructor(config?: Partial<IpcClientConfig>) {
		const portEnv = Number.parseInt(process.env.ONEC_IPC_PORT ?? "", 10);
		let port: number;
		const configPort = config?.port;
		if (Number.isFinite(configPort) && (configPort ?? 0) > 0) {
			port = configPort as number;
		} else if (Number.isFinite(portEnv) && portEnv > 0) {
			port = portEnv;
		} else {
			port = 40241;
		}
		this.config = {
			host: config?.host ?? process.env.ONEC_IPC_HOST ?? "127.0.0.1",
			port,
			token: config?.token ?? process.env.ONEC_IPC_TOKEN ?? null,
			timeoutMs: config?.timeoutMs ?? 60_000,
		};
	}

	/**
	 * Выполняет JSON-RPC запрос к IPC-серверу.
	 *
	 * @param method — имя метода (например listCommands, executeCommand)
	 * @param params — опциональные параметры
	 * @param timeoutMs — таймаут ожидания ответа; если не задан, используется значение из конфига
	 * @returns результат из response.result (при ошибке — reject с сообщением сервера)
	 */
	public async request<T = unknown>(
		method: string,
		params?: Record<string, unknown>,
		timeoutMs?: number
	): Promise<T> {
		const id = randomUUID();
		const payload: IpcRequestPayload = {
			id,
			method,
			params,
		};

		if (this.config.token) {
			payload.token = this.config.token;
		}

		const message = `${JSON.stringify(payload)}\n`;
		const effectiveTimeout = timeoutMs ?? this.config.timeoutMs;
		logger.debug(`IPC: запрос ${method} (id ${id}) → ${this.config.host}:${this.config.port} (таймаут ${effectiveTimeout} мс)`);

		return new Promise<T>((resolve, reject) => {
			const socket = new net.Socket();
			let buffer = "";
			let finished = false;

			const cleanup = (): void => {
				if (!socket.destroyed) {
					socket.destroy();
				}
			};

			const onError = (error: unknown): void => {
				if (finished) {
					return;
				}
				finished = true;
				cleanup();
				const err =
					error instanceof Error
						? error
						: new Error("Неизвестная ошибка IPC-клиента");
				logger.error(`IPC: подключение ${this.config.host}:${this.config.port} — ${err.message}`);
				reject(
					new Error(
						`Не удалось подключиться к расширению 1c-platform-tools по IPC: ${err.message}`
					)
				);
			};

			const timeout = setTimeout(() => {
				if (finished) {
					return;
				}
				finished = true;
				cleanup();
				logger.error(`IPC: таймаут ${effectiveTimeout} мс при вызове ${method}`);
				reject(
					new Error(
						`Таймаут ожидания ответа от расширения 1c-platform-tools по IPC (${effectiveTimeout} мс)`
					)
				);
			}, effectiveTimeout);

			socket.on("error", onError);

			socket.on("data", (data: Buffer) => {
				if (finished) {
					return;
				}

				buffer += data.toString("utf8");
				const index = buffer.indexOf("\n");

				if (index === -1) {
					return;
				}

				const line = buffer.slice(0, index).trim();
				buffer = buffer.slice(index + 1);

				if (line === "") {
					return;
				}

				let response: IpcResponsePayload;
				try {
					response = JSON.parse(line) as IpcResponsePayload;
				} catch (error) {
					finished = true;
					clearTimeout(timeout);
					cleanup();
					const cause =
						error instanceof Error
							? error.message
							: "Некорректный JSON-ответ от IPC-сервера";
					logger.error(`IPC: некорректный ответ — ${cause}`);
					reject(
						new Error(
							`Некорректный ответ от расширения 1c-platform-tools по IPC: ${cause}`
						)
					);
					return;
				}

				if (response.error) {
					finished = true;
					clearTimeout(timeout);
					cleanup();
					const msg =
						response.error.message || "Неизвестная ошибка IPC-сервера";
					const code = response.error.code;
					const details = formatErrorDetails(response.error.details);
					const fullMessage =
						(code && code !== "" ? `${msg} (код: ${code})` : msg) + details;
					logger.error(`IPC: ошибка сервера — ${fullMessage}`);
					reject(new Error(fullMessage));
					return;
				}

				finished = true;
				clearTimeout(timeout);
				cleanup();
				resolve(response.result as T);
			});

			socket.connect(this.config.port, this.config.host, () => {
				socket.write(message);
			});
		});
	}

	/**
	 * Вызывает команду расширения в контексте указанного проекта.
	 *
	 * @param commandId — идентификатор команды (например 1c-platform-tools.cf.load)
	 * @param args — аргументы команды; первым элементом рекомендуется передавать объект с флагами (wait, settingsFile и т.д.)
	 * @param projectPath — корень проекта 1С; без него расширение работает
	 *   с открытой папкой VS Code
	 * @param timeoutMs — таймаут ожидания; при wait: true рекомендуется 300 000 мс
	 * @returns commandResult от сервера; при ok === false выбрасывает Error
	 */
	public async executeCommand(
		commandId: string,
		args: unknown[] | undefined,
		projectPath: string | undefined,
		timeoutMs?: number
	): Promise<unknown> {
		const result = await this.request<{
			ok?: boolean;
			commandResult?: unknown;
			message?: string;
		}>("executeCommand", {
			commandId,
			args,
			projectPath,
		}, timeoutMs);

		if (result?.ok === false) {
			throw new Error(
				result.message ??
					`Команда ${commandId} вернула ok = false без сообщения`
			);
		}

		return result?.commandResult;
	}

	/**
	 * Запрашивает у расширения список зарегистрированных command ID.
	 *
	 * @returns массив command ID (пустой при недоступности расширения/IPC)
	 */
	public async listCommands(): Promise<string[]> {
		const res = await this.request<{ commands?: string[] }>("listCommands");
		return res?.commands ?? [];
	}

	/**
	 * Запрашивает список команд с заголовками для описаний инструментов.
	 *
	 * Расширения прошлых версий отдают только идентификаторы: тогда описание
	 * инструмента строится из одного идентификатора.
	 *
	 * @returns описания команд (id, заголовок, категория)
	 */
	public async listCommandDescriptors(): Promise<CommandDescriptor[]> {
		const res = await this.request<{
			commands?: string[];
			descriptors?: CommandDescriptor[];
		}>("listCommands");
		if (res?.descriptors && res.descriptors.length > 0) {
			return res.descriptors;
		}
		return (res?.commands ?? []).map((id) => ({ id }));
	}
}
````

## File: src/logger.ts
````typescript
/**
 * Логгер расширения: пишет в собственный LogOutputChannel VS Code
 * («1C: Platform Tools MCP»). Уровень, таймстемп и фильтрацию по уровню
 * обеспечивает сам VS Code (селектор уровня у канала Output / «Developer: Set Log Level…»).
 */
import * as vscode from "vscode";

const OUTPUT_CHANNEL_NAME = "1C: Platform Tools MCP";

let outputChannel: vscode.LogOutputChannel | undefined;

/** Возвращает или создаёт канал вывода с поддержкой уровней. */
function getChannel(): vscode.LogOutputChannel {
	outputChannel ??= vscode.window.createOutputChannel(OUTPUT_CHANNEL_NAME, { log: true });
	return outputChannel;
}

/** Объект логгера: error, warn, info, debug, show, dispose. */
export const logger = {
	/** Лог уровня error. */
	error(message: string): void {
		getChannel().error(message);
	},

	/** Лог уровня warning. */
	warn(message: string): void {
		getChannel().warn(message);
	},

	/** Лог уровня info. */
	info(message: string): void {
		getChannel().info(message);
	},

	/** Лог уровня debug. */
	debug(message: string): void {
		getChannel().debug(message);
	},

	/** Показывает панель вывода в UI. */
	show(): void {
		getChannel().show();
	},

	/** Освобождает канал вывода. */
	dispose(): void {
		outputChannel?.dispose();
		outputChannel = undefined;
	},
};
````

## File: src/loggerServer.ts
````typescript
/**
 * Логгер для MCP-сервера (процесс stdio без VS Code API).
 * Пишет в stderr с тем же форматом, что и logger в расширении.
 * Уровень: переменная окружения MCP_1C_LOG_LEVEL (error | warnings | info | debug), по умолчанию info.
 */

/** Уровни логирования: чем больше число, тем подробнее вывод. */
const LOG_LEVELS = {
	error: 0,
	warnings: 1,
	info: 2,
	debug: 3,
} as const;

type LogLevelName = keyof typeof LOG_LEVELS;

/** Читает уровень из MCP_1C_LOG_LEVEL. */
function getConfiguredLevel(): number {
	const name = (process.env.MCP_1C_LOG_LEVEL ?? "info").toLowerCase() as LogLevelName;
	return LOG_LEVELS[name] ?? LOG_LEVELS.info;
}

/** Форматирует строку лога: [ISO-time] [level] message */
function formatMessage(level: string, message: string): string {
	const time = new Date().toISOString();
	return `[${time}] [${level}] ${message}`;
}

/** Пишет в stderr, если уровень сообщения не выше настроенного. */
function log(level: LogLevelName, message: string): void {
	const configured = getConfiguredLevel();
	const currentLevel = LOG_LEVELS[level];
	if (currentLevel > configured) {
		return;
	}
	process.stderr.write(formatMessage(level, message) + "\n");
}

/** Объект логгера для standalone-процесса (error, warn, info, debug). */
export const logger = {
	error(message: string): void {
		log("error", message);
	},

	warn(message: string): void {
		log("warnings", message);
	},

	info(message: string): void {
		log("info", message);
	},

	debug(message: string): void {
		log("debug", message);
	},
};
````

## File: src/server.ts
````typescript
/**
 * Сборка MCP-сервера: список команд расширения превращается в инструменты.
 *
 * Модуль не знает ни про stdio, ни про сокеты: команды приходят через
 * CommandGateway. Так сборку списка инструментов можно поднять в тестах и
 * проверить то, что видит агент, а не только отдельные функции.
 */
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import type { CommandDescriptor } from "./ipcClient.js";
import { formatCommandResult, isFailedResult } from "./formatCommandResult.js";
import { logger } from "./loggerServer.js";
import { describeCommand, uniqueToolName } from "./toolName.js";
import { paramsForCommand } from "./toolParams.js";

/**
 * Таймаут для команд без ожидания (мс).
 * Команда уходит в терминал VS Code и возвращает управление сразу.
 */
export const TIMEOUT_DEFAULT_MS = 60_000;

/**
 * Таймаут синхронных команд (мс).
 *
 * Полный прогон тестов или сборка большой конфигурации идут дольше нескольких
 * минут, поэтому предел поднимается переменной MCP_1C_WAIT_TIMEOUT_MS.
 */
export function readWaitTimeout(): number {
	const raw = Number.parseInt(process.env.MCP_1C_WAIT_TIMEOUT_MS ?? "", 10);
	return Number.isFinite(raw) && raw > 0 ? raw : 1_800_000;
}

/** Источник команд расширения: в работе это IPC-клиент, в тестах подделка. */
export interface CommandGateway {
	/** Список команд расширения с заголовками. */
	listCommandDescriptors(): Promise<CommandDescriptor[]>;
	/** Выполняет команду расширения и возвращает её результат. */
	executeCommand(
		commandId: string,
		args: unknown[] | undefined,
		projectPath: string | undefined,
		timeoutMs?: number
	): Promise<unknown>;
}

/**
 * Параметры вызова инструмента: набор полей зависит от команды.
 *
 * Поля, кроме projectPath и wait, уходят команде расширения как есть, поэтому
 * новый параметр в схеме инструмента ({@link paramsForCommand}) начинает работать
 * без правок здесь.
 */
export interface ToolParams {
	projectPath?: string;
	wait?: boolean;
	[option: string]: unknown;
}

/** Ответ инструмента MCP. */
type ToolResult = { content: Array<{ type: "text"; text: string }>; isError?: boolean };

/**
 * Что агенту полезно знать до первого вызова: клиент получает этот текст при
 * инициализации сервера. Без него правила приходится выяснять по ошибкам.
 */
export const SERVER_INSTRUCTIONS = [
	"Инструменты выполняют команды расширения 1C: Platform Tools в открытом VS Code: тесты, сборка конфигурации и расширений, работа с информационной базой, профили запуска.",
	"",
	"Начинайте с onec_env_status: он покажет активный профиль запуска, файл настроек, версию vanessa-runner и строку подключения к ИБ. От окружения зависит, куда попадут изменения.",
	"",
	"projectPath указывает корень проекта 1С (каталог с packagedef или env.json). Если в VS Code открыт один проект, параметр можно не передавать.",
	"",
	"По умолчанию инструмент ждёт завершения операции и возвращает исход: сводку прогона тестов, ошибки синтаксического контроля, код возврата и хвост вывода. Ожидание длится до получаса. Передавайте wait: false, только если пользователь хочет смотреть выполнение в терминале сам: тогда ответ подтверждает лишь запуск.",
	"",
	"Неуспех приходит с признаком ошибки: упавшие тесты, ошибки проверки, ненулевой код возврата, обрыв связи с расширением. Такой ответ нельзя считать выполненной работой.",
	"",
	"Разовый прогон под другим файлом настроек задаётся параметром settingsFile, он не меняет активный профиль. Переключение профиля целиком - onec_env_selectProfile.",
	"",
	"Повторяющуюся последовательность шагов запускают одной цепочкой: onec_pipelines_run с параметром pipeline. Цепочки лежат в .1cpt/pipelines.json проекта, их можно править файлом по схеме pipelines.schema.json. Ответ - пошаговый отчёт: что выполнено, что упало, сколько попыток. Шаг с подтверждением в таком запуске завершается ошибкой: подтверждать некому.",
].join("\n");

/**
 * Выполняет команду расширения и превращает её результат в ответ инструмента.
 *
 * @param gateway — источник команд расширения
 * @param commandId — идентификатор команды
 * @param params — параметры вызова инструмента
 * @returns текстовый ответ; неуспех помечается isError
 */
export async function runTool(
	gateway: CommandGateway,
	commandId: string,
	params: ToolParams
): Promise<ToolResult> {
	const wait = params.wait ?? true;
	const timeoutMs = wait ? readWaitTimeout() : TIMEOUT_DEFAULT_MS;
	// projectPath адресует проект, wait управляет ожиданием; остальное - параметры
	// самой команды, и они уходят расширению без перечисления по именам.
	const { projectPath, wait: _wait, ...commandOptions } = params;

	try {
		const result = await gateway.executeCommand(
			commandId,
			[{ wait, ...commandOptions }],
			projectPath,
			timeoutMs
		);
		const text = formatCommandResult(result);
		return isFailedResult(result)
			? { content: [{ type: "text", text }], isError: true }
			: { content: [{ type: "text", text }] };
	} catch (err) {
		const message = err instanceof Error ? err.message : String(err);
		logger.error(`runTool ${commandId}: ${message}`);
		return {
			content: [{ type: "text", text: `Не удалось выполнить команду: ${message}` }],
			isError: true,
		};
	}
}

/**
 * Собирает MCP-сервер с инструментами по списку команд расширения.
 *
 * Если расширение недоступно, вместо инструментов регистрируется заглушка:
 * она повторяет подключение и добавляет инструменты на месте, поэтому список
 * не остаётся пустым до перезапуска сервера.
 *
 * @param gateway — источник команд расширения
 * @param version — версия сервера для ответа initialize
 * @returns готовый сервер (транспорт подключает вызывающая сторона)
 */
export async function createMcpServer(gateway: CommandGateway, version: string): Promise<McpServer> {
	const server = new McpServer(
		{ name: "mcp-1c-platform-tools", version },
		{ capabilities: { tools: { listChanged: true } }, instructions: SERVER_INSTRUCTIONS }
	);

	const registered = new Set<string>();
	const usedNames = new Set<string>();

	const registerTools = (descriptors: CommandDescriptor[]): number => {
		let added = 0;
		for (const descriptor of descriptors) {
			if (registered.has(descriptor.id)) {
				continue;
			}
			registered.add(descriptor.id);
			try {
				server.registerTool(
					uniqueToolName(descriptor.id, usedNames),
					{
						description: describeCommand(descriptor),
						inputSchema: paramsForCommand(descriptor.id),
					},
					async (input) => runTool(gateway, descriptor.id, input as unknown as ToolParams)
				);
				added += 1;
			} catch (err) {
				// Одна проблемная команда не должна оставлять агента совсем без
				// инструментов: пропускаем её и регистрируем остальные
				const message = err instanceof Error ? err.message : String(err);
				logger.error(`Инструмент для команды ${descriptor.id} не зарегистрирован: ${message}`);
			}
		}
		return added;
	};

	let descriptors: CommandDescriptor[] = [];
	try {
		descriptors = await gateway.listCommandDescriptors();
	} catch (err) {
		const message = err instanceof Error ? err.message : String(err);
		logger.warn(
			`Не удалось получить список команд по IPC: ${message}. ` +
			"Включите расширение 1c-platform-tools и настройку 1c-platform-tools.ipc.enabled."
		);
		registerPlaceholder(server, gateway, registerTools, usedNames);
	}

	const count = registerTools(descriptors);
	if (count > 0) {
		logger.info(`MCP-сервер: зарегистрировано ${count} инструментов`);
	}

	return server;
}

/**
 * Регистрирует заглушку, которая повторяет подключение к расширению.
 *
 * @param server — собираемый сервер
 * @param gateway — источник команд расширения
 * @param registerTools — регистрация инструментов по описаниям команд
 * @param usedNames — занятые имена инструментов
 */
function registerPlaceholder(
	server: McpServer,
	gateway: CommandGateway,
	registerTools: (descriptors: CommandDescriptor[]) => number,
	usedNames: Set<string>
): void {
	usedNames.add("onec_platform_tools_status");
	const placeholder = server.registerTool(
		"onec_platform_tools_status",
		{
			description:
				"Состояние подключения к расширению 1C: Platform Tools. " +
				"Вызовите, если инструментов 1С не видно: сервер повторит подключение.",
		},
		async (): Promise<ToolResult> => {
			try {
				const late = await gateway.listCommandDescriptors();
				const added = registerTools(late);
				if (added > 0) {
					placeholder.remove();
					logger.info(`MCP-сервер: зарегистрировано ${added} инструментов после повторного подключения`);
					return {
						content: [
							{
								type: "text",
								text: `Расширение отозвалось, доступно инструментов: ${added}. Повторите вызов нужного инструмента.`,
							},
						],
					};
				}
			} catch (retryError) {
				const retryMessage = retryError instanceof Error ? retryError.message : String(retryError);
				logger.warn(`Повторное подключение по IPC не удалось: ${retryMessage}`);
			}
			return {
				content: [
					{
						type: "text",
						text: "Расширение 1c-platform-tools недоступно по IPC. Откройте VS Code с проектом 1С и включите настройку 1c-platform-tools.ipc.enabled.",
					},
				],
				isError: true,
			};
		}
	);
}
````

## File: src/toolName.ts
````typescript
import type { CommandDescriptor } from "./ipcClient.js";

/**
 * Формирование имён MCP-инструментов из commandId с учётом лимита длины (60 символов).
 * См. .cursor/rules/naming-abbreviations.mdc
 */

export const MCP_SERVER_NAME = "mcp-1c-platform-tools";
export const MAX_COMBINED_LENGTH = 60;

const PREFIX = "1c-platform-tools.";
const MAX_TOOL_NAME_LENGTH = MAX_COMBINED_LENGTH - MCP_SERVER_NAME.length - 2; // ": " = 2

const ABBREVIATIONS: [string, string][] = [
	["initializeProjectStructure", "initProjStruct"],
	["loadIncrementFromSrc", "loadIncFromSrc"],
	["loadFromFilesByList", "loadFromFiles"],
	["dumpIncrementToSrc", "dumpIncToSrc"],
	["blockExternalResources", "blockExtRes"],
	["decompileConfiguration", "decompileCfg"],
	["decompileExtension", "decompileExt"],
	["decompileProcessor", "decompileProc"],
	["fromEditor", "FromEd"],
	["initialize", "init"],
	["Configuration", "Cfg"],
	["Extension", "Ext"],
	["Processor", "Proc"],
	["Project", "Proj"],
	["Structure", "Struct"],
	["dependencies", "deps"],
	["External", "Ext"],
	["Resources", "Res"],
	["Database", "Db"],
	["Increment", "Inc"],
	["Artifacts", "Art"],
];

/**
 * Заменяет длинные подстроки в shortId на сокращения из ABBREVIATIONS.
 *
 * @param shortId — часть commandId без префикса 1c-platform-tools.
 * @returns строка с применёнными сокращениями
 */
function abbreviate(shortId: string): string {
	let s = shortId;
	for (const [long, short] of ABBREVIATIONS) {
		s = s.replaceAll(long, short);
	}
	return s;
}

/**
 * Преобразует commandId расширения в имя MCP-инструмента (укладывается в лимит длины).
 */
export function commandIdToToolName(commandId: string): string {
	const shortId = commandId.startsWith(PREFIX)
		? commandId.slice(PREFIX.length)
		: commandId;
	let toolName = abbreviate(shortId).replaceAll(".", "_");
	if (toolName.length > MAX_TOOL_NAME_LENGTH) {
		toolName = "1cpt_" + toolName.slice(0, MAX_TOOL_NAME_LENGTH - 5);
	}
	return toolName;
}

/**
 * Совместная длина «сервер: инструмент» для проверки лимита.
 */
export function getCombinedLength(toolName: string): number {
	return MCP_SERVER_NAME.length + 2 + toolName.length;
}

/**
 * Строит описание инструмента из заголовка команды расширения.
 *
 * Без описания агент выбирает инструмент по одному имени и промахивается:
 * заголовок и категория из package.json объясняют, что команда делает.
 *
 * @param descriptor — команда с заголовком и категорией
 * @returns описание для схемы инструмента
 */
export function describeCommand(descriptor: CommandDescriptor): string {
	const title = descriptor.title?.trim();
	const category = descriptor.category?.trim();
	// Команды, открывающие окна VS Code, исход операции не возвращают: без
	// пометки агент ждёт от них результата и считает вызов неудачным
	const uiOnly = descriptor.supportsWait === false
		? " Исход операции не возвращается: ответ подтверждает только запуск."
		: "";
	if (!title) {
		return `Команда расширения 1C: Platform Tools (${descriptor.id}).${uiOnly}`;
	}
	const scope = category ? `${category}: ` : "";
	return `${scope}${title}. Команда расширения ${descriptor.id}.${uiOnly}`;
}

/**
 * Подбирает имя инструмента, не занятое другой командой.
 *
 * Сокращения имён теоретически могут совпасть у двух команд. Повторная
 * регистрация имени в SDK бросает исключение, и без запасного имени сервер
 * остался бы вовсе без инструментов.
 *
 * @param commandId — идентификатор команды расширения
 * @param used — уже занятые имена (пополняется выбранным)
 * @returns уникальное имя инструмента
 */
export function uniqueToolName(commandId: string, used: Set<string>): string {
	const base = commandIdToToolName(commandId);
	if (!used.has(base)) {
		used.add(base);
		return base;
	}
	for (let suffix = 2; ; suffix++) {
		const trimmed = base.slice(0, MAX_TOOL_NAME_LENGTH - String(suffix).length - 1);
		const candidate = `${trimmed}_${suffix}`;
		if (!used.has(candidate)) {
			used.add(candidate);
			return candidate;
		}
	}
}
````

## File: src/toolParams.ts
````typescript
/**
 * Схемы параметров инструментов: набор полей зависит от команды.
 *
 * Единая схема на все инструменты давала агенту одиннадцать параметров даже
 * там, где применим один: sha у прогона тестов, frameworks у сборки. Лишние
 * поля не только занимают контекст, но и провоцируют неверные вызовы.
 */
import { z } from "zod";

/** Параметры, общие для всех инструментов. */
const commonShape = {
	projectPath: z
		.string()
		.optional()
		.describe(
			"Корень проекта 1С: каталог с packagedef или env.json. " +
			"Можно не передавать, если в VS Code открыт один проект"
		),
	wait: z
		.boolean()
		.optional()
		.default(true)
		.describe(
			"Ждать завершения операции и вернуть результат: успех, вывод, сводку тестов. " +
			"По умолчанию true. wait: false запускает команду в терминале VS Code и " +
			"возвращает управление сразу, исход остаётся неизвестен."
		),
} as const;

/** Настройки прогона: применимы к командам, которые запускают vanessa-runner. */
const settingsShape = {
	settingsFile: z
		.string()
		.optional()
		.describe("Путь к файлу настроек vanessa-runner относительно projectPath. По умолчанию: env.json"),
	ibConnection: z
		.string()
		.optional()
		.describe("Явная строка подключения к ИБ. Если не задана, берётся из настроек проекта"),
} as const;

const shaShape = {
	sha: z
		.string()
		.describe("SHA коммита для инкрементальной загрузки. Пустая строка — полная загрузка"),
} as const;

/** Команды тестовых расширений: отбор такой же, как у расширений решения. */
const TEST_EXTENSION_COMMANDS = [
	"1c-platform-tools.test.loadExtensions",
	"1c-platform-tools.test.buildExtensions",
	"1c-platform-tools.test.dumpExtensions",
	"1c-platform-tools.test.decompileExtensions",
];

const extensionsShape = {
	extensions: z
		.array(z.string())
		.optional()
		.describe("Имена расширений: каталоги в исходниках расширений, а для команд тестовых расширений - в их каталоге. Без параметра берётся сохранённый выбор проекта"),
} as const;

const profileShape = {
	profile: z
		.string()
		.optional()
		.describe("Профиль запуска: идентификатор (dev), имя файла настроек (env.dev.json) или подпись"),
} as const;

const frameworksShape = {
	frameworks: z
		.array(z.string())
		.optional()
		.describe(
			"Включаемые тестовые фреймворки: vanessa, xunit, yaxunit, onescript, onebdd. " +
			"Остальные выключаются"
		),
} as const;

const enterpriseShape = {
	execute: z
		.string()
		.optional()
		.describe("Путь к внешней обработке или отчёту (.epf, .erf) для запуска в Предприятии"),
	command: z
		.string()
		.optional()
		.describe("Строка параметров запуска /C для внешней обработки"),
} as const;

/** Управление сеансами: параметры разового вызова, подключение берётся из профиля. */
const sessionShape = {
	lockMessage: z
		.string()
		.optional()
		.describe("Сообщение пользователю при попытке начать сеанс в заблокированной базе"),
	accessCode: z
		.string()
		.optional()
		.describe("Код допуска: с ним можно войти в базу, где начало сеансов запрещено"),
	lockStart: z
		.string()
		.optional()
		.describe("Время начала блокировки, например 2040-12-31T23:59:59 (только vanessa-runner 2.x)"),
	lockEnd: z
		.string()
		.optional()
		.describe("Время окончания блокировки (только vanessa-runner 2.x)"),
} as const;

/** Отбор сеансов: общий для завершения, проверки отсутствия и списка. */
const sessionFilterShape = {
	sessionFilter: z
		.string()
		.optional()
		.describe("Отбор сеансов, например appid=Designer|name=Администратор; значения через точку с запятой"),
	sessionFilterMode: z
		.string()
		.optional()
		.describe("Режим отбора: ONLY, OFF, EXCEPT; DEFAULT и ALL - только vanessa-runner 2.x"),
} as const;

/** Завершение сеансов: блокировка и ожидание завершения. */
const sessionKillShape = {
	...sessionFilterShape,
	keepSessionsUnlocked: z
		.boolean()
		.optional()
		.describe("Не запрещать начало новых сеансов при их завершении"),
	sessionRetry: z
		.number()
		.optional()
		.describe("Число попыток добить зависшие сеансы, по умолчанию 3 (только vanessa-runner 3.x)"),
	sessionTimeout: z
		.number()
		.optional()
		.describe("Ожидание завершения сеансов в секундах; при нём число попыток не используется (только vanessa-runner 3.x)"),
} as const;

/** Проверка отсутствия сеансов: отбор и ожидание. */
const sessionClosedShape = {
	...sessionFilterShape,
	sessionTimeout: z
		.number()
		.optional()
		.describe("Ждать освобождения базы столько секунд, проверяя каждые 3 секунды (только vanessa-runner 3.x)"),
} as const;

/** Список сеансов: отбор и вывод соединений. */
const sessionListShape = {
	...sessionFilterShape,
	sessionConnections: z
		.boolean()
		.optional()
		.describe("Дополнительно показать соединения информационной базы, включая зависшие без сеанса"),
} as const;

/** Запуск цепочки шагов из .1cpt/pipelines.json. */
const pipelineShape = {
	pipeline: z
		.string()
		.describe(
			"Идентификатор или название цепочки из .1cpt/pipelines.json. " +
			"Без него команда не выполняется: выбирать цепочку за пользователя нельзя"
		),
} as const;

/** Команды загрузки: применение загруженного к конфигурации БД задаётся вызовом. */
const LOAD_COMMANDS = [
	"1c-platform-tools.cf.load",
	"1c-platform-tools.cf.loadFile",
	"1c-platform-tools.cf.loadByList",
	"1c-platform-tools.cf.loadIncrement",
	"1c-platform-tools.cfe.load",
];

const updateDbShape = {
	updateDb: z
		.boolean()
		.optional()
		.describe(
			"Обновить конфигурацию БД (UpdateDBCfg) тем же запуском после загрузки. " +
			"Без параметра загрузка выполняется без обновления, если в настройках проекта не задано иное"
		),
} as const;

/** Команды, которым не нужны настройки vanessa-runner. */
const WITHOUT_SETTINGS = [
	"1c-platform-tools.env.",
	"1c-platform-tools.launch.",
	"1c-platform-tools.dependencies.",
	"1c-platform-tools.oscript.",
	"1c-platform-tools.components.",
	"1c-platform-tools.pipelines.",
];

/** Команды, которым нужны каталоги проекта. */

/** Схема параметров инструмента: общие поля плюс применимые к команде. */
export type ToolParamsShape = Record<string, z.ZodTypeAny>;

/**
 * Собирает схему параметров под конкретную команду расширения.
 *
 * @param commandId — идентификатор команды (1c-platform-tools.test.runXUnit)
 * @returns поля схемы инструмента
 */
export function paramsForCommand(commandId: string): ToolParamsShape {
	const shape: ToolParamsShape = { ...commonShape };

	if (!WITHOUT_SETTINGS.some((prefix) => commandId.startsWith(prefix))) {
		Object.assign(shape, settingsShape);
	}
	if (commandId === "1c-platform-tools.cf.loadIncrement") {
		Object.assign(shape, shaShape);
	}
	if (LOAD_COMMANDS.includes(commandId)) {
		Object.assign(shape, updateDbShape);
	}
	if (
		commandId.startsWith("1c-platform-tools.cfe.") ||
		TEST_EXTENSION_COMMANDS.includes(commandId)
	) {
		Object.assign(shape, extensionsShape);
	}
	if (commandId === "1c-platform-tools.env.selectProfile") {
		Object.assign(shape, profileShape);
	}
	if (commandId === "1c-platform-tools.test.configure") {
		Object.assign(shape, frameworksShape);
	}
	if (commandId === "1c-platform-tools.run.enterprise") {
		Object.assign(shape, enterpriseShape);
	}
	if (commandId.startsWith("1c-platform-tools.session.")) {
		Object.assign(shape, sessionShape);
	}
	if (commandId === "1c-platform-tools.session.kill") {
		Object.assign(shape, sessionKillShape);
	}
	if (commandId === "1c-platform-tools.session.checkClosed") {
		Object.assign(shape, sessionClosedShape);
	}
	if (commandId === "1c-platform-tools.session.list") {
		Object.assign(shape, sessionListShape);
	}
	if (commandId === "1c-platform-tools.pipelines.run") {
		Object.assign(shape, pipelineShape);
	}

	return shape;
}
````

## File: test/cursorConfig.test.ts
````typescript
/**
 * Тесты конфига MCP для Cursor: запись, обновление устаревшего пути и
 * сохранение чужих серверов.
 */
import { describe, it } from "node:test";
import assert from "node:assert";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import {
	writeCursorConfig,
	isStaleExtensionEntry,
	buildServerEntry,
	SERVER_NAME,
} from "../src/cursorConfig.js";

const EXT_DIR = "C:/Users/u/.cursor/extensions/yellow-hammer.mcp-1c-platform-tools-0.1.9-universal";
const SERVER_PATH = `${EXT_DIR}/out/src/index.js`;
const OLD_SERVER_PATH =
	"C:/Users/u/.cursor/extensions/yellow-hammer.mcp-1c-platform-tools-0.1.8-universal/out/src/index.js";

function tempProject(): string {
	return fs.mkdtempSync(path.join(os.tmpdir(), "cursor-config-"));
}

function readConfig(root: string): Record<string, unknown> {
	return JSON.parse(fs.readFileSync(path.join(root, ".cursor", "mcp.json"), "utf8"));
}

describe("cursorConfig", () => {
	it("создаёт конфиг с путём к серверу и параметрами IPC", async () => {
		const root = tempProject();
		const outcome = await writeCursorConfig(root, { serverPath: SERVER_PATH, port: 40245, token: "" });

		assert.strictEqual(outcome, "created");
		const servers = readConfig(root).mcpServers as Record<string, { args: string[]; env: Record<string, string> }>;
		assert.deepStrictEqual(servers[SERVER_NAME].args, [SERVER_PATH]);
		assert.strictEqual(servers[SERVER_NAME].env.ONEC_IPC_PORT, "40245");
	});

	it("обновляет устаревший путь и сохраняет чужие серверы", async () => {
		const root = tempProject();
		fs.mkdirSync(path.join(root, ".cursor"));
		fs.writeFileSync(
			path.join(root, ".cursor", "mcp.json"),
			JSON.stringify({
				mcpServers: {
					"other-server": { command: "node", args: ["other.js"] },
					[SERVER_NAME]: buildServerEntry({ serverPath: OLD_SERVER_PATH, port: 40241, token: "" }),
				},
			}),
			"utf8"
		);

		const outcome = await writeCursorConfig(root, { serverPath: SERVER_PATH, port: 40241, token: "" }, true);

		assert.strictEqual(outcome, "updated");
		const servers = readConfig(root).mcpServers as Record<string, { args: string[] }>;
		assert.deepStrictEqual(servers[SERVER_NAME].args, [SERVER_PATH]);
		assert.deepStrictEqual(servers["other-server"].args, ["other.js"], "чужой сервер сохранён");
	});

	it("не трогает конфиг с ручным путём", async () => {
		const root = tempProject();
		fs.mkdirSync(path.join(root, ".cursor"));
		const manual = {
			mcpServers: {
				[SERVER_NAME]: { command: "node", args: ["D:/dev/mcp/out/src/index.js"] },
			},
		};
		fs.writeFileSync(path.join(root, ".cursor", "mcp.json"), JSON.stringify(manual), "utf8");

		const outcome = await writeCursorConfig(root, { serverPath: SERVER_PATH, port: 40241, token: "" }, true);

		assert.strictEqual(outcome, "unchanged");
		assert.deepStrictEqual(readConfig(root), manual);
	});

	it("не создаёт конфиг в режиме починки", async () => {
		const root = tempProject();
		const outcome = await writeCursorConfig(root, { serverPath: SERVER_PATH, port: 40241, token: "" }, true);

		assert.strictEqual(outcome, "unchanged");
		assert.strictEqual(fs.existsSync(path.join(root, ".cursor", "mcp.json")), false);
	});

	it("isStaleExtensionEntry: только другая установка этого расширения", () => {
		const stale = buildServerEntry({ serverPath: OLD_SERVER_PATH, port: 40241, token: "" });
		const actual = buildServerEntry({ serverPath: SERVER_PATH, port: 40241, token: "" });
		const foreign = { command: "node", args: ["D:/dev/mcp/out/src/index.js"] };

		assert.strictEqual(isStaleExtensionEntry(stale, SERVER_PATH), true);
		assert.strictEqual(isStaleExtensionEntry(actual, SERVER_PATH), false);
		assert.strictEqual(isStaleExtensionEntry(foreign, SERVER_PATH), false);
		assert.strictEqual(isStaleExtensionEntry(undefined, SERVER_PATH), false);
	});
});
````

## File: test/formatCommandResult.test.ts
````typescript
/**
 * Тесты formatCommandResult: преобразование результата команды в строку ответа инструмента.
 */
import { describe, it } from "node:test";
import assert from "node:assert";
import { formatCommandResult, clampOutput, isFailedResult } from "../src/formatCommandResult.js";

describe("formatCommandResult", () => {
	it("null/undefined → сообщение о UI-режиме с подсказкой wait: true", () => {
		const msgNull = formatCommandResult(null);
		assert.ok(
			msgNull.includes("UI-терминале"),
			`ожидалось упоминание UI-терминала, получено: "${msgNull}"`
		);
		assert.ok(
			formatCommandResult(undefined).includes("wait: true"),
			"ожидалась подсказка wait: true для undefined"
		);
	});

	it("строка: пустая → 'Выполнено.', непустая → trim без префикса", () => {
		assert.strictEqual(formatCommandResult(""), "Выполнено.");
		assert.strictEqual(formatCommandResult("   "), "Выполнено.");
		assert.strictEqual(formatCommandResult("ok"), "ok");
		assert.strictEqual(formatCommandResult("  msg  "), "msg");
	});

	describe("структурированный результат (wait: true)", () => {
		it("успех: содержит 'Успех' и не содержит 'Ошибка'", () => {
			const result = formatCommandResult({ success: true, exitCode: 0 });
			assert.ok(result.includes("Успех"), `ожидалось 'Успех', получено: "${result}"`);
			assert.ok(!result.includes("Ошибка"), `не ожидалось 'Ошибка', получено: "${result}"`);
		});

		it("ошибка: содержит 'Ошибка' и exitCode", () => {
			const result = formatCommandResult({ success: false, exitCode: 1 });
			assert.ok(result.includes("Ошибка"), `ожидалось 'Ошибка', получено: "${result}"`);
			assert.ok(result.includes("exitCode: 1"), `ожидалось 'exitCode: 1', получено: "${result}"`);
		});

		it("включает путь к артефакту", () => {
			const result = formatCommandResult({
				success: true,
				exitCode: 0,
				artifact: "build/out/epf/Test.epf",
			});
			assert.ok(
				result.includes("build/out/epf/Test.epf"),
				`артефакт не найден в выводе: "${result}"`
			);
		});

		it("включает время выполнения", () => {
			const result = formatCommandResult({
				success: true,
				exitCode: 0,
				durationMs: 5500,
			});
			assert.ok(result.includes("5.5 с"), `время не найдено в выводе: "${result}"`);
		});

		it("включает stdout и stderr", () => {
			const result = formatCommandResult({
				success: false,
				exitCode: 1,
				stdout: "ИНФОРМАЦИЯ - Собирали: QWEP",
				stderr: "ОШИБКА - Модуль не найден",
			});
			assert.ok(
				result.includes("ИНФОРМАЦИЯ - Собирали"),
				`stdout не найден в выводе: "${result}"`
			);
			assert.ok(
				result.includes("ОШИБКА - Модуль не найден"),
				`stderr не найден в выводе: "${result}"`
			);
		});

		it("включает список ошибок синтакс-проверки с позицией и режимом", () => {
			const result = formatCommandResult({
				success: false,
				exitCode: 1,
				errors: [
					{
						filepath: "src/CommonModules/МодульМенеджера.bsl",
						line: 42,
						column: 10,
						severity: "error" as const,
						message: "Переменная не определена",
						mode: "Server",
					},
					{
						filepath: "src/Documents/Заказ/ДокументМодуль.bsl",
						line: 7,
						severity: "warning" as const,
						message: "Неиспользуемая переменная",
					},
				],
			});
			assert.ok(result.includes("Ошибки (2)"), `счётчик ошибок не найден: "${result}"`);
			assert.ok(result.includes(":42:10"), `позиция :42:10 не найдена: "${result}"`);
			assert.ok(result.includes("[Server]"), `режим [Server] не найден: "${result}"`);
			assert.ok(
				result.includes("Переменная не определена"),
				`сообщение не найдено: "${result}"`
			);
			assert.ok(result.includes(":7"), `строка второй ошибки не найдена: "${result}"`);
		});

		it("пустые stdout/stderr не добавляются в вывод", () => {
			const result = formatCommandResult({
				success: true,
				exitCode: 0,
				stdout: "",
				stderr: "   ",
			});
			assert.ok(!result.includes("Вывод:"), `пустой stdout не должен добавляться: "${result}"`);
			assert.ok(
				!result.includes("вывод ошибок:"),
				`пустой stderr не должен добавляться: "${result}"`
			);
		});
	});

	describe("объект без success/exitCode (старый формат)", () => {
		it("приоритет: stdout → stderr → message", () => {
			assert.strictEqual(formatCommandResult({ stdout: "out" }), "out");
			assert.strictEqual(formatCommandResult({ stderr: "err" }), "err");
			assert.strictEqual(formatCommandResult({ message: "msg" }), "msg");
			assert.strictEqual(
				formatCommandResult({ stdout: "a", stderr: "b", message: "c" }),
				"a"
			);
		});

		it("пустые поля → 'Выполнено.'", () => {
			assert.strictEqual(formatCommandResult({ stdout: "" }), "Выполнено.");
			assert.strictEqual(formatCommandResult({ stderr: "  " }), "Выполнено.");
			assert.strictEqual(formatCommandResult({}), "Выполнено.");
		});
	});

	it("примитивы (не строки) → 'Выполнено.'", () => {
		assert.strictEqual(formatCommandResult(42), "Выполнено.");
		assert.strictEqual(formatCommandResult(true), "Выполнено.");
	});

	it("тестовая сводка: не пройдено и упавшие в ответе", () => {
		const text = formatCommandResult({
			success: true,
			exitCode: 0,
			stdout: "",
			stderr: "",
			tests: {
				total: 3, passed: 1, failed: 2, errors: 0, skipped: 0,
				reportPath: "build/out/junit", failedTests: ["Смоук: Красный"],
			},
		});
		assert.match(text, /Тесты не пройдены: упало 2/);
		assert.match(text, /Смоук: Красный/);
		assert.doesNotMatch(text, /^Успех/m);
	});

	it("тестовая сводка: зелёный прогон с количеством", () => {
		const text = formatCommandResult({
			success: true,
			exitCode: 0,
			stdout: "",
			stderr: "",
			tests: {
				total: 5, passed: 5, failed: 0, errors: 0, skipped: 0,
				reportPath: "build/out/junit", failedTests: [],
			},
		});
		assert.match(text, /Тесты пройдены: 5 из 5/);
	});
});

describe("clampOutput", () => {
	it("короткий вывод не меняется", () => {
		assert.strictEqual(clampOutput("две строки\nтекста"), "две строки\nтекста");
	});

	it("длинный вывод обрезается с начала, хвост сохраняется", () => {
		const text = `${"строка лога\n".repeat(4000)}последняя строка`;
		const clamped = clampOutput(text);

		assert.ok(clamped.length < text.length, "вывод должен стать короче");
		assert.ok(clamped.endsWith("последняя строка"), "хвост вывода сохраняется");
		assert.match(clamped, /^\[начало вывода пропущено: \d+ символов\]/);
	});

	it("длинный stdout в ответе инструмента обрезан", () => {
		const text = formatCommandResult({
			success: true,
			exitCode: 0,
			stdout: "x".repeat(50_000),
		});
		assert.ok(text.length < 20_000, `ожидался обрезанный вывод, длина ${text.length}`);
		assert.match(text, /начало вывода пропущено/);
	});
});

describe("isFailedResult", () => {
	it("неструктурированный результат не считается провалом", () => {
		assert.strictEqual(isFailedResult(null), false);
		assert.strictEqual(isFailedResult("готово"), false);
	});

	it("success: false — провал, success: true — нет", () => {
		assert.strictEqual(isFailedResult({ success: false, exitCode: 1 }), true);
		assert.strictEqual(isFailedResult({ success: true, exitCode: 0 }), false);
	});

	it("упавшие тесты — провал даже при нулевом коде возврата", () => {
		const result = {
			success: true,
			exitCode: 0,
			tests: {
				total: 3, passed: 1, failed: 2, errors: 0, skipped: 0,
				reportPath: "build/out/junit", failedTests: ["Тест"],
			},
		};
		assert.strictEqual(isFailedResult(result), true);
	});

	it("пустой отчёт — провал: тестов не было", () => {
		const result = {
			success: true,
			exitCode: 0,
			tests: {
				total: 0, passed: 0, failed: 0, errors: 0, skipped: 0,
				reportPath: "build/out/junit", failedTests: [],
			},
		};
		assert.strictEqual(isFailedResult(result), true);
	});
});
````

## File: test/ipcClient.test.ts
````typescript
/**
 * Тесты IpcClient: конфигурация и вызов request через фейковый TCP-сервер.
 */
import * as net from "node:net";
import { describe, it, before, after } from "node:test";
import assert from "node:assert";
import { IpcClient, type IpcClientConfig } from "../src/ipcClient.js";

describe("IpcClient", () => {
	describe("constructor", () => {
		it("использует переданную конфигурацию", () => {
			const config: IpcClientConfig = {
				host: "10.0.0.1",
				port: 9999,
				token: "secret",
				timeoutMs: 1000,
			};
			const client = new IpcClient(config);
			assert.ok(client instanceof IpcClient);
		});

		it("принимает частичную конфигурацию (порт по умолчанию 40241)", () => {
			const client = new IpcClient({ host: "127.0.0.1" });
			assert.ok(client instanceof IpcClient);
		});
	});

	describe("request (с фейковым TCP-сервером)", () => {
		let server: net.Server;
		let serverPort: number;

		before(() => {
			return new Promise<void>((resolve) => {
				server = net.createServer((socket) => {
					socket.on("data", (data: Buffer) => {
						const payload = JSON.stringify({
							id: null,
							result: { value: 42 },
						});
						socket.write(payload + "\n");
						socket.end();
					});
				});
				server.listen(0, "127.0.0.1", () => {
					const addr = server.address();
					serverPort = typeof addr === "object" && addr?.port ? addr.port : 0;
					resolve();
				});
			});
		});

		after(() => {
			return new Promise<void>((resolve) => {
				server.close(() => resolve());
			});
		});

		it("возвращает result из ответа сервера", async () => {
			const client = new IpcClient({
				host: "127.0.0.1",
				port: serverPort,
				timeoutMs: 5000,
			});
			const result = await client.request<{ value: number }>("test", {});
			assert.strictEqual(result?.value, 42);
		});
	});

	describe("request — ответ с error", () => {
		let server: net.Server;
		let serverPort: number;

		before(() => {
			return new Promise<void>((resolve) => {
				server = net.createServer((socket) => {
					socket.on("data", () => {
						const payload = JSON.stringify({
							id: null,
							error: { message: "Ошибка сервера", code: "ERR" },
						});
						socket.write(payload + "\n");
						socket.end();
					});
				});
				server.listen(0, "127.0.0.1", () => {
					const addr = server.address();
					serverPort = typeof addr === "object" && addr?.port ? addr.port : 0;
					resolve();
				});
			});
		});

		after(() => {
			return new Promise<void>((resolve) => {
				server.close(() => resolve());
			});
		});

		it("отклоняет промис с сообщением и кодом ошибки", async () => {
			const client = new IpcClient({
				host: "127.0.0.1",
				port: serverPort,
				timeoutMs: 5000,
			});
			await assert.rejects(
				async () => client.request("test"),
				(err: Error) => err.message.includes("Ошибка сервера") && err.message.includes("ERR")
			);
		});
	});

	describe("executeCommand и listCommands (через фейковый сервер)", () => {
		let server: net.Server;
		let serverPort: number;

		before(() => {
			return new Promise<void>((resolve) => {
				server = net.createServer((socket) => {
					socket.on("data", (data: Buffer) => {
						const req = JSON.parse(data.toString().split("\n")[0]);
						const method = req.method;
						const id = req.id;
						let result: unknown;
						if (method === "listCommands") {
							result = { commands: ["cmd.a", "cmd.b"] };
						} else if (method === "executeCommand") {
							result = { ok: true, commandResult: "done" };
						} else {
							result = null;
						}
						socket.write(JSON.stringify({ id, result }) + "\n");
						socket.end();
					});
				});
				server.listen(0, "127.0.0.1", () => {
					const addr = server.address();
					serverPort = typeof addr === "object" && addr?.port ? addr.port : 0;
					resolve();
				});
			});
		});

		after(() => {
			return new Promise<void>((resolve) => {
				server.close(() => resolve());
			});
		});

		it("listCommands возвращает массив command ID", async () => {
			const client = new IpcClient({
				host: "127.0.0.1",
				port: serverPort,
				timeoutMs: 5000,
			});
			const commands = await client.listCommands();
			assert.deepStrictEqual(commands, ["cmd.a", "cmd.b"]);
		});

		it("executeCommand возвращает commandResult при ok: true", async () => {
			const client = new IpcClient({
				host: "127.0.0.1",
				port: serverPort,
				timeoutMs: 5000,
			});
			const result = await client.executeCommand("cmd.a", [], "/path");
			assert.strictEqual(result, "done");
		});

		it("executeCommand принимает явный timeoutMs", async () => {
			const client = new IpcClient({
				host: "127.0.0.1",
				port: serverPort,
				timeoutMs: 5000,
			});
			// Увеличенный таймаут для wait-сценария — команда должна выполниться штатно
			const result = await client.executeCommand("cmd.a", [{ wait: true }], "/path", 300_000);
			assert.strictEqual(result, "done");
		});
	});

	describe("executeCommand — ok: false", () => {
		let server: net.Server;
		let serverPort: number;

		before(() => {
			return new Promise<void>((resolve) => {
				server = net.createServer((socket) => {
					socket.on("data", (data: Buffer) => {
						const req = JSON.parse(data.toString().split("\n")[0]);
						const payload = JSON.stringify({
							id: req.id,
							result: {
								ok: false,
								message: "Команда не выполнена",
							},
						});
						socket.write(payload + "\n");
						socket.end();
					});
				});
				server.listen(0, "127.0.0.1", () => {
					const addr = server.address();
					serverPort = typeof addr === "object" && addr?.port ? addr.port : 0;
					resolve();
				});
			});
		});

		after(() => {
			return new Promise<void>((resolve) => {
				server.close(() => resolve());
			});
		});

		it("выбрасывает Error с сообщением сервера", async () => {
			const client = new IpcClient({
				host: "127.0.0.1",
				port: serverPort,
				timeoutMs: 5000,
			});
			await assert.rejects(
				async () => client.executeCommand("x", [], "/p"),
				(err: Error) => err.message === "Команда не выполнена"
			);
		});
	});
});

describe("request — подробности ошибки", () => {
	let server: net.Server;
	let serverPort: number;

	before(() => {
		return new Promise<void>((resolve) => {
			server = net.createServer((socket) => {
				socket.on("data", () => {
					socket.write(
						JSON.stringify({
							id: null,
							error: {
								message: "Путь projectPath не совпадает с текущей рабочей областью VS Code",
								code: "WORKSPACE_MISMATCH",
								details: { projectPath: "C:/wrong", workspaceRoots: ["C:/work/erp"] },
							},
						}) + "\n"
					);
					socket.end();
				});
			});
			server.listen(0, "127.0.0.1", () => {
				const addr = server.address();
				serverPort = typeof addr === "object" && addr?.port ? addr.port : 0;
				resolve();
			});
		});
	});

	after(() => {
		return new Promise<void>((resolve) => server.close(() => resolve()));
	});

	it("каталоги рабочей области попадают в сообщение", async () => {
		const client = new IpcClient({ host: "127.0.0.1", port: serverPort, token: null, timeoutMs: 2000 });

		await assert.rejects(
			() => client.request("executeCommand"),
			(error: Error) => {
				assert.match(error.message, /WORKSPACE_MISMATCH/);
				assert.match(error.message, /C:\/work\/erp/);
				return true;
			}
		);
	});
});
````

## File: test/server.test.ts
````typescript
/**
 * Тесты сборки MCP-сервера: проверяют то, что видит агент.
 *
 * Сервер поднимается целиком и опрашивается настоящим клиентом MCP через
 * транспорт в памяти, а команды расширения подменяются подделкой: так
 * проверяются список инструментов, схемы параметров и признак ошибки.
 */
import { describe, it } from "node:test";
import assert from "node:assert";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";
import { createMcpServer, CommandGateway } from "../src/server.js";
import type { CommandDescriptor } from "../src/ipcClient.js";

/** Вызов команды, записанный подделкой шлюза. */
interface RecordedCall {
	commandId: string;
	args: unknown[] | undefined;
	projectPath: string | undefined;
}

/** Подделка источника команд: отдаёт заданный список и записывает вызовы. */
class FakeGateway implements CommandGateway {
	public readonly calls: RecordedCall[] = [];
	public listCalls = 0;

	constructor(
		private readonly descriptors: CommandDescriptor[],
		private readonly result: unknown = { success: true, exitCode: 0, stdout: "готово", stderr: "" },
		private readonly listFailures = 0
	) {}

	public async listCommandDescriptors(): Promise<CommandDescriptor[]> {
		this.listCalls += 1;
		if (this.listCalls <= this.listFailures) {
			throw new Error("расширение недоступно");
		}
		return this.descriptors;
	}

	public async executeCommand(
		commandId: string,
		args: unknown[] | undefined,
		projectPath: string | undefined
	): Promise<unknown> {
		this.calls.push({ commandId, args, projectPath });
		return this.result;
	}
}

const DESCRIPTORS: CommandDescriptor[] = [
	{
		id: "1c-platform-tools.test.xunit",
		title: "XUnit тесты",
		category: "1C: Тестирование",
		supportsWait: true,
	},
	{
		id: "1c-platform-tools.cf.loadIncrement",
		title: "Загрузить изменения (git diff)",
		category: "1C: Конфигурация",
		supportsWait: true,
	},
	{
		id: "1c-platform-tools.run.designer",
		title: "Запустить Конфигуратор",
		category: "1C: Запуск",
		supportsWait: false,
	},
];

/** Поднимает сервер с подделкой шлюза и подключает к нему клиента MCP. */
async function connect(gateway: CommandGateway): Promise<Client> {
	const server = await createMcpServer(gateway, "1.2.3");
	const [clientTransport, serverTransport] = InMemoryTransport.createLinkedPair();
	const client = new Client({ name: "test", version: "1" });
	await Promise.all([server.connect(serverTransport), client.connect(clientTransport)]);
	return client;
}

describe("createMcpServer", () => {
	it("на каждую команду расширения приходится инструмент", async () => {
		const client = await connect(new FakeGateway(DESCRIPTORS));
		const { tools } = await client.listTools();

		assert.strictEqual(tools.length, DESCRIPTORS.length);
		assert.ok(tools.some((tool) => tool.name === "test_xunit"));
		await client.close();
	});

	it("описание инструмента строится из заголовка команды", async () => {
		const client = await connect(new FakeGateway(DESCRIPTORS));
		const { tools } = await client.listTools();

		const xunit = tools.find((tool) => tool.name === "test_xunit");
		assert.match(xunit?.description ?? "", /1C: Тестирование: XUnit тесты/);
		assert.match(xunit?.description ?? "", /1c-platform-tools\.test\.xunit/);
		await client.close();
	});

	it("команда без синхронного результата предупреждает об этом", async () => {
		const client = await connect(new FakeGateway(DESCRIPTORS));
		const { tools } = await client.listTools();

		const designer = tools.find((tool) => tool.name === "run_designer");
		assert.match(designer?.description ?? "", /Исход операции не возвращается/);
		await client.close();
	});

	it("схема инструмента содержит только применимые параметры", async () => {
		const client = await connect(new FakeGateway(DESCRIPTORS));
		const { tools } = await client.listTools();

		const xunit = tools.find((tool) => tool.name === "test_xunit");
		const increment = tools.find((tool) => tool.name === "cf_loadInc");
		const xunitProps = Object.keys(xunit?.inputSchema.properties ?? {});
		const incrementProps = Object.keys(increment?.inputSchema.properties ?? {});

		assert.ok(xunitProps.includes("projectPath") && xunitProps.includes("wait"));
		assert.ok(!xunitProps.includes("sha"), "sha прогону тестов не нужен");
		assert.ok(incrementProps.includes("sha"), "инкрементальной загрузке sha нужен");
		await client.close();
	});

	it("путь проекта не обязателен", async () => {
		const client = await connect(new FakeGateway(DESCRIPTORS));
		const { tools } = await client.listTools();

		const required = tools.find((tool) => tool.name === "test_xunit")?.inputSchema.required ?? [];
		assert.ok(!required.includes("projectPath"), `projectPath оказался обязательным: ${required}`);
		await client.close();
	});

	it("клиент получает инструкцию по работе с сервером", async () => {
		const client = await connect(new FakeGateway(DESCRIPTORS));

		const instructions = client.getInstructions() ?? "";
		assert.match(instructions, /onec_env_status/);
		assert.match(instructions, /wait: false/);
		await client.close();
	});

	it("параметры вызова доходят до команды расширения", async () => {
		const gateway = new FakeGateway(DESCRIPTORS);
		const client = await connect(gateway);

		await client.callTool({
			name: "cf_loadInc",
			arguments: { projectPath: "C:/work/erp", sha: "HEAD~1" },
		});

		assert.strictEqual(gateway.calls.length, 1);
		assert.strictEqual(gateway.calls[0].commandId, "1c-platform-tools.cf.loadIncrement");
		assert.strictEqual(gateway.calls[0].projectPath, "C:/work/erp");
		const flags = (gateway.calls[0].args?.[0] ?? {}) as Record<string, unknown>;
		assert.strictEqual(flags.sha, "HEAD~1");
		assert.strictEqual(flags.wait, true, "по умолчанию команда выполняется синхронно");
		await client.close();
	});

	it("до команды доходит каждый параметр из схемы инструмента", async () => {
		// Схема принимала параметры сеансов, цепочек и обновления БД, а до расширения
		// доходил только перечисленный вручную набор: агент задавал их вхолостую.
		const gateway = new FakeGateway(DESCRIPTORS);
		const client = await connect(gateway);

		await client.callTool({
			name: "cf_loadInc",
			arguments: { projectPath: "C:/work/erp", sha: "", updateDb: true },
		});

		const flags = (gateway.calls[0].args?.[0] ?? {}) as Record<string, unknown>;
		assert.strictEqual(flags.updateDb, true, "параметр команды должен доходить до расширения");
		assert.ok(!('projectPath' in flags), "projectPath адресует проект, а не команду");
		await client.close();
	});

	it("упавшие тесты помечают ответ как неуспешный", async () => {
		const failing = {
			success: true,
			exitCode: 0,
			stdout: "",
			stderr: "",
			tests: {
				total: 3, passed: 1, failed: 2, errors: 0, skipped: 0,
				reportPath: "build/out/junit", failedTests: ["Тест"],
			},
		};
		const client = await connect(new FakeGateway(DESCRIPTORS, failing));

		const result = await client.callTool({
			name: "test_xunit",
			arguments: { projectPath: "C:/work/erp" },
		});

		assert.strictEqual(result.isError, true);
		assert.match(JSON.stringify(result.content), /Тесты не пройдены/);
		await client.close();
	});

	it("успешный прогон приходит без признака ошибки", async () => {
		const green = {
			success: true,
			exitCode: 0,
			stdout: "",
			stderr: "",
			tests: {
				total: 3, passed: 3, failed: 0, errors: 0, skipped: 0,
				reportPath: "build/out/junit", failedTests: [],
			},
		};
		const client = await connect(new FakeGateway(DESCRIPTORS, green));

		const result = await client.callTool({
			name: "test_xunit",
			arguments: { projectPath: "C:/work/erp" },
		});

		assert.notStrictEqual(result.isError, true);
		assert.match(JSON.stringify(result.content), /Тесты пройдены/);
		await client.close();
	});

	it("недоступное расширение оставляет заглушку вместо инструментов", async () => {
		const client = await connect(new FakeGateway(DESCRIPTORS, undefined, 1));
		const { tools } = await client.listTools();

		assert.deepStrictEqual(tools.map((tool) => tool.name), ["onec_platform_tools_status"]);
		await client.close();
	});

	it("заглушка регистрирует инструменты после повторного подключения", async () => {
		const gateway = new FakeGateway(DESCRIPTORS, undefined, 1);
		const client = await connect(gateway);

		const retry = await client.callTool({ name: "onec_platform_tools_status", arguments: {} });
		assert.notStrictEqual(retry.isError, true);

		const { tools } = await client.listTools();
		assert.ok(tools.some((tool) => tool.name === "test_xunit"), "инструменты появились");
		assert.ok(
			!tools.some((tool) => tool.name === "onec_platform_tools_status"),
			"заглушка снята"
		);
		await client.close();
	});

	it("имена инструментов не повторяются", async () => {
		const client = await connect(new FakeGateway(DESCRIPTORS));
		const { tools } = await client.listTools();

		const names = tools.map((tool) => tool.name);
		assert.strictEqual(new Set(names).size, names.length, `имена повторяются: ${names}`);
		await client.close();
	});
});
````

## File: test/toolName.test.ts
````typescript
/**
 * Тест: имена MCP-инструментов не превышают лимит 60 символов (сервер + имя).
 * См. .cursor/rules/naming-abbreviations.mdc
 */
import { describe, it } from "node:test";
import assert from "node:assert";
import {
	commandIdToToolName,
	describeCommand,
	uniqueToolName,
	getCombinedLength,
	MAX_COMBINED_LENGTH,
	MCP_SERVER_NAME,
} from "../src/toolName.js";

describe("toolName", () => {
	it("combined server and tool name length must not exceed 60 characters", () => {
		const commandIds = [
			"1c-platform-tools.dependencies.initializeProjectStructure",
			"1c-platform-tools.artifacts.decompileConfiguration_fromEditor",
			"1c-platform-tools.artifacts.decompileExtension_fromEditor",
			"1c-platform-tools.artifacts.decompileProcessor_fromEditor",
			"1c-platform-tools.cf.loadIncrement",
			"1c-platform-tools.cf.loadByList",
			"1c-platform-tools.cf.dumpIncrement",
			"1c-platform-tools.infobase.blockExternalResources",
			"1c-platform-tools.cf.load",
			"1c-platform-tools.infobase.initFromSrc",
			"1c-platform-tools.cfe.unload",
			"1c-platform-tools.epf.decompileProcessor",
			"1c-platform-tools.epf.decompileReport",
		];

		for (const commandId of commandIds) {
			const toolName = commandIdToToolName(commandId);
			const combinedLength = getCombinedLength(toolName);
			assert.ok(
				combinedLength <= MAX_COMBINED_LENGTH,
				`commandId "${commandId}" -> toolName "${toolName}": combined length ${combinedLength} exceeds ${MAX_COMBINED_LENGTH}`
			);
		}
	});

	it("getCombinedLength возвращает длину 'сервер: инструмент'", () => {
		assert.strictEqual(getCombinedLength(""), MCP_SERVER_NAME.length + 2);
		assert.strictEqual(getCombinedLength("x"), MCP_SERVER_NAME.length + 2 + 1);
		assert.strictEqual(
			getCombinedLength("configuration_loadFromSrc"),
			MCP_SERVER_NAME.length + 2 + "configuration_loadFromSrc".length
		);
	});

	it("commandId без префикса даёт тот же результат, что и с префиксом (префикс отрезается)", () => {
		const withPrefix = commandIdToToolName("1c-platform-tools.cf.load");
		const withoutPrefix = commandIdToToolName("cf.load");
		assert.strictEqual(withPrefix, withoutPrefix);
		assert.strictEqual(withPrefix, "cf_load");
	});

	it("применяет аббревиатуры и заменяет точки на подчёркивания", () => {
		assert.strictEqual(
			commandIdToToolName("1c-platform-tools.dependencies.initializeProjectStructure"),
			"deps_initProjStruct"
		);
		// Configuration (с заглавной) → Cfg; без префикса остаётся configuration
		assert.strictEqual(
			commandIdToToolName("1c-platform-tools.Configuration.loadFromSrc"),
			"Cfg_loadFromSrc"
		);
	});
});

describe("describeCommand", () => {
	it("заголовок и категория попадают в описание", () => {
		const text = describeCommand({
			id: "1c-platform-tools.test.runAll",
			title: "Запустить все тесты",
			category: "1C: Тестирование",
		});
		assert.match(text, /1C: Тестирование: Запустить все тесты/);
		assert.match(text, /1c-platform-tools\.test\.runAll/);
	});

	it("без категории описание остаётся осмысленным", () => {
		const text = describeCommand({ id: "1c-platform-tools.env.status", title: "Состояние окружения" });
		assert.match(text, /^Состояние окружения\./);
	});

	it("без заголовка описание строится из идентификатора", () => {
		const text = describeCommand({ id: "1c-platform-tools.env.status" });
		assert.match(text, /1c-platform-tools\.env\.status/);
	});
});

describe("describeCommand: команды интерфейса", () => {
	it("команда без синхронного режима помечается в описании", () => {
		const text = describeCommand({
			id: "1c-platform-tools.run.designer",
			title: "Запустить Конфигуратор",
			supportsWait: false,
		});
		assert.match(text, /Исход операции не возвращается/);
	});

	it("обычная команда пометки не получает", () => {
		const text = describeCommand({
			id: "1c-platform-tools.test.runXUnit",
			title: "Запустить тесты xUnit",
			supportsWait: true,
		});
		assert.doesNotMatch(text, /Исход операции не возвращается/);
	});
});

describe("uniqueToolName", () => {
	it("свободное имя отдаётся как есть", () => {
		const used = new Set<string>();
		assert.strictEqual(
			uniqueToolName("1c-platform-tools.test.runXUnit", used),
			commandIdToToolName("1c-platform-tools.test.runXUnit")
		);
	});

	it("занятое имя получает суффикс и не повторяется", () => {
		const used = new Set<string>();
		const first = uniqueToolName("1c-platform-tools.test.runXUnit", used);
		const second = uniqueToolName("1c-platform-tools.test.runXUnit", used);
		const third = uniqueToolName("1c-platform-tools.test.runXUnit", used);

		assert.notStrictEqual(second, first);
		assert.notStrictEqual(third, second);
		assert.strictEqual(used.size, 3);
	});

	it("запасное имя укладывается в лимит длины", () => {
		const used = new Set<string>();
		const longId = "1c-platform-tools.cf.loadIncrementWithVeryLongTail";
		uniqueToolName(longId, used);
		const fallback = uniqueToolName(longId, used);
		assert.ok(
			getCombinedLength(fallback) <= MAX_COMBINED_LENGTH,
			`длина ${getCombinedLength(fallback)} превышает лимит`
		);
	});
});
````

## File: test/toolParams.test.ts
````typescript
/**
 * Тесты paramsForCommand: набор параметров инструмента зависит от команды.
 */
import { describe, it } from "node:test";
import assert from "node:assert";
import { paramsForCommand } from "../src/toolParams.js";

/** Имена параметров схемы для команды. */
function keys(commandId: string): string[] {
	return Object.keys(paramsForCommand(commandId)).sort();
}

describe("paramsForCommand", () => {
	it("общие параметры есть у любой команды", () => {
		for (const id of ["1c-platform-tools.test.runXUnit", "1c-platform-tools.env.selectProfile"]) {
			const shape = keys(id);
			assert.ok(shape.includes("projectPath"), `projectPath у ${id}`);
			assert.ok(shape.includes("wait"), `wait у ${id}`);
		}
	});

	it("прогон тестов не получает sha, frameworks и параметры Предприятия", () => {
		const shape = keys("1c-platform-tools.test.runXUnit");
		assert.ok(!shape.includes("sha"));
		assert.ok(!shape.includes("frameworks"));
		assert.ok(!shape.includes("execute"));
		assert.ok(shape.includes("settingsFile"), "настройки прогона нужны");
	});

	it("инкрементальная загрузка получает sha", () => {
		assert.ok(keys("1c-platform-tools.cf.loadIncrement").includes("sha"));
		assert.ok(!keys("1c-platform-tools.cf.load").includes("sha"));
	});

	it("выбор профиля получает profile и обходится без настроек прогона", () => {
		const shape = keys("1c-platform-tools.env.selectProfile");
		assert.ok(shape.includes("profile"));
		assert.ok(!shape.includes("settingsFile"));
		assert.ok(!shape.includes("ibConnection"));
	});

	it("настройка тестов получает frameworks", () => {
		assert.ok(keys("1c-platform-tools.test.configure").includes("frameworks"));
	});

	it("командам тестовых расширений тоже доступен отбор", () => {
		assert.ok(keys("1c-platform-tools.test.loadExtensions").includes("extensions"));
		assert.ok(keys("1c-platform-tools.test.buildExtensions").includes("extensions"));
		assert.ok(!keys("1c-platform-tools.test.yaxunit").includes("extensions"));
	});

	it("команды расширений конфигурации получают extensions", () => {
		assert.ok(keys("1c-platform-tools.cfe.compile").includes("extensions"));
		assert.ok(!keys("1c-platform-tools.build.cf").includes("extensions"));
	});

	it("запуск Предприятия получает execute и command: ими открывают обработку", () => {
		const shape = keys("1c-platform-tools.run.enterprise");
		assert.ok(shape.includes("execute"));
		assert.ok(shape.includes("command"));
	});

	it("схема заметно короче прежней общей", () => {
		assert.ok(keys("1c-platform-tools.env.selectProfile").length <= 3);
	});
});

describe("paramsForCommand: сеансы и цепочки", () => {
	it("сеансам доступны параметры разового вызова", () => {
		const lock = Object.keys(paramsForCommand("1c-platform-tools.session.lock"));
		assert.ok(lock.includes("lockMessage"), "нет сообщения блокировки");
		assert.ok(lock.includes("accessCode"), "нет кода допуска");
		assert.ok(!lock.includes("sessionFilter"), "отбор нужен только завершению сеансов");

		const kill = Object.keys(paramsForCommand("1c-platform-tools.session.kill"));
		assert.ok(kill.includes("sessionFilter"), "нет отбора сеансов");
		assert.ok(kill.includes("keepSessionsUnlocked"), "нет отказа от блокировки");
	});

	it("завершение, проверка и список сеансов различаются параметрами", () => {
		const kill = Object.keys(paramsForCommand("1c-platform-tools.session.kill"));
		assert.ok(kill.includes("sessionRetry"), "нечем задать число попыток");
		assert.ok(kill.includes("sessionTimeout"), "нечем задать ожидание");

		const closed = Object.keys(paramsForCommand("1c-platform-tools.session.checkClosed"));
		assert.ok(closed.includes("sessionTimeout"), "нечем подождать освобождения базы");
		assert.ok(!closed.includes("keepSessionsUnlocked"), "проверка сеансы не завершает");

		const list = Object.keys(paramsForCommand("1c-platform-tools.session.list"));
		assert.ok(list.includes("sessionConnections"), "нечем запросить соединения");
		assert.ok(list.includes("sessionFilter"), "список тоже умеет отбор");
		assert.ok(!list.includes("keepSessionsUnlocked"), "список ничего не завершает");
	});

	it("запуск цепочки требует идентификатор пайплайна", () => {
		const shape = paramsForCommand("1c-platform-tools.pipelines.run");
		assert.ok("pipeline" in shape, "агенту нечем выбрать цепочку");
		assert.ok(!("settingsFile" in shape), "настройки vanessa-runner цепочке не задаются");
	});

	it("запуск Предприятия принимает обработку и параметры запуска", () => {
		const shape = Object.keys(paramsForCommand("1c-platform-tools.run.enterprise"));
		assert.ok(shape.includes("execute"), "нет пути к обработке");
		assert.ok(shape.includes("command"), "нет строки параметров /C");
	});
});
````

## File: .gitignore
````
# Сгенерированные файлы
dist/
build/
out/
node_modules/
coverage/
*.tsbuildinfo

# Временные файлы
*.log
*.tmp
*.cache
npm-debug.log*
yarn-debug.log*
pnpm-debug.log*
.DS_Store
Thumbs.db
*.swp
*.swo
*~

# IDE
.idea/
.vscode/settings.json
*.code-workspace

# Локальные конфигурации
.env
.env.local
.env.*.local

# Source maps
*.map

# Package manager
package-lock.json.bak
yarn.lock
pnpm-lock.yaml

# OS
.DS_Store
._*
.Spotlight-V100
.Trashes
ehthumbs.db
Desktop.ini

# VS Code расширение
*.vsix
````

## File: .vscodeignore
````
# Исходники и тесты
src/**
test/**
**/*.ts
**/*.tsx

# Конфигурация разработки
tsconfig.json
esbuild.config.mjs
.vscode/**
.gitignore
.cursor/**
cliff.toml

# Публикация в MCP Registry и npm (не нужны в VSIX)
server.json

# Скрипты и прочее
scripts/**
**/*.map

# CI
.github/**
.claude/**

# Скомпилированные тесты (не нужны в VSIX)
out/test/**

# Зависимости (MCP-сервер собран в бандл out/src/index.js; extension.js использует только vscode)
node_modules/**

# Секреты (никогда не публиковать)
.mcpregistry_github_token
.mcpregistry_registry_token

# Локальные и временные
*.log
.DS_Store
````

## File: CHANGELOG.md
````markdown
# Журнал изменений

Все заметные изменения в этом проекте будут задокументированы в этом файле.

Формат основан на [Keep a Changelog](https://keepachangelog.com/ru/1.0.0/),
и этот проект придерживается [Semantic Versioning](https://semver.org/lang/ru/).

## [0.2.1] - 2026-08-31


### Обслуживание

- **ci:** Подняли версии actions


## [0.2.0] - 2026-08-19


### Новые возможности

- **tools:** [**BREAKING**] Перевели имена инструментов на словарь команд


### Исправления

- **tools:** Починили передачу параметров в команды расширения

- **deps:** Подняли js-yaml и brace-expansion до исправленных версий


### Прочее

- **deps:** Bump hono in the npm_and_yarn group across 1 directory

- **deps:** Bump fast-uri in the npm_and_yarn group across 1 directory


### Документация

- **tools:** Обновили справку по параметрам инструментов


## [0.1.12] - 2026-08-01


### Новые возможности

- **tools:** Отбор расширений для команд тестовых расширений


### Обслуживание

- **tools:** Убрали pathsOverride, который ничего не делал


## [0.1.11] - 2026-07-30


### Новые возможности

- **session:** Параметры сеансов под vanessa-runner 3


### Исправления

- **tools:** Убрали команду, которой в расширении нет


## [0.1.10] - 2026-07-30


### Новые возможности

- **format:** Фактический результат тестов в ответе инструмента

- **tools:** Параметры операций и синхронный режим по умолчанию

- **cursor:** Конфиг MCP пишется и чинится расширением

- **tools:** Описания инструментов, признак ошибки и обрезка вывода

- **tools:** Параметры инструмента по команде, а не общим списком

- **tools:** Инструкция серверу, путь проекта и проверка сборки списка


### Исправления

- **tools:** Сбой одной команды не оставляет агента без инструментов

- **cursor:** Подсказываем включить сервер после настройки

- **tools:** Параметры сеансов и цепочек в схемах инструментов


### Прочее

- **deps:** Bump the npm_and_yarn group across 1 directory with 2 updates

- **deps:** Bump the npm_and_yarn group across 1 directory with 3 updates

- **deps:** Обновили зависимости и устранили уязвимости

- Локальные настройки Claude Code не попадают в пакет


### Рефакторинг

- **tools:** Имена команд под новую схему расширения


### Документация

- README и примеры вызовов для агента


### Обслуживание

- **debug:** Отладка MCP-сервера агента вместо отдельного запуска

- **release:** Описание релиза берётся из секции версии


## [0.1.9] - 2026-07-15


### Прочее

- **deps-dev:** Bump esbuild

- **deps-dev:** Bump tmp in the npm_and_yarn group across 1 directory

- **deps-dev:** Bump the npm_and_yarn group across 1 directory with 3 updates

- **deps:** Bump hono in the npm_and_yarn group across 1 directory

- **deps-dev:** Bump undici


### Рефакторинг

- **logger:** Перешли на LogOutputChannel со своим каналом

- **logger:** Переименовали канал в «1C: Platform Tools MCP»


### Документация

- Описали общие параметры инструментов и каталоги проекта

- Перенесли параметры в docs и удалили шпаргалку по npm


### Обслуживание

- Единый релизный workflow и changelog без иконок

- Задачи VS Code в едином стиле


## [0.1.8] - 2026-06-06


### Новые возможности

- Добавлены скрипты для генерации и обновления ссылки на установку MCP в файле README


### Прочее

- **deps:** Bump uuid in the npm_and_yarn group across 1 directory

- **deps:** Bump qs in the npm_and_yarn group across 1 directory

- **deps-dev:** Bump tmp in the npm_and_yarn group across 1 directory

- **deps:** Bump hono in the npm_and_yarn group across 1 directory


## [0.1.7] - 2026-05-20


### Новые возможности

- **mcp:** Параметр wait и структурированный вывод для агентов (#15)


### Исправления

- Исправлено название проекта на "1C: Platform Tools MCP" во всех файлах


### Прочее

- **deps:** Bump the npm_and_yarn group across 1 directory with 2 updates

- **deps:** Bump express-rate-limit

- **deps:** Bump hono in the npm_and_yarn group across 1 directory

- **deps-dev:** Bump undici

- **deps:** Bump path-to-regexp

- **deps:** Bump the npm_and_yarn group across 1 directory with 4 updates

- **deps:** Bump ip-address

- **deps:** Bump the npm_and_yarn group across 1 directory with 2 updates


### Документация

- Обновили README, добавив новые значки для чата Telegram и Devin AI.

- Обновление README.md с заменой значков на новые изображения для Telegram и DeepWiki

- Добавлены новые правила по эволюции контракта и совместимости в файлы стиля кода


## [0.1.6] - 2026-03-01


### Документация

- Обновлены инструкции по настройке MCP в README и CONTRIBUTING, удалены устаревшие файлы конфигурации, добавлен скрипт для генерации ссылки установки MCP для Cursor


## [0.1.5] - 2026-02-28


### Новые возможности

- Добавлены файлы конфигурации для MCP Registry, обновлены зависимости и документация


### Исправления

- Обновлено название в package.json и README.md для соответствия формату


### Рефакторинг

- Удален устаревший файл MCP_REGISTRY_PUBLISH.md, добавлена новая документация по публикации MCP 1C Platform Tools в npm и MCP Registry


## [0.1.0] - 2026-02-28


### Новые возможности

- MCP-сервер, IPC-клиент и расширение VS Code

- Ресурсы расширения (иконка)


### Прочее

- Конфигурация сборки и релизов


### Документация

- Добавлен README.md для mcp сервера

- Лицензия и документация для участников


### Тестирование

- Юнит-тесты для ipcClient, toolName и formatCommandResult


### Обслуживание

- Инициализация проекта (package.json, tsconfig, gitignore)

- GitHub Actions, шаблоны issue/PR и FUNDING

- Конфигурация VS Code и правила Cursor
````

## File: cliff.toml
````toml
# git-cliff — конфигурация генерации CHANGELOG.md
# https://git-cliff.org/docs/configuration

[changelog]
header = """# Журнал изменений

Все заметные изменения в этом проекте будут задокументированы в этом файле.

Формат основан на [Keep a Changelog](https://keepachangelog.com/ru/1.0.0/),
и этот проект придерживается [Semantic Versioning](https://semver.org/lang/ru/).
"""
# Шаблон Tera для каждого релиза. https://keats.github.io/tera/docs/#introduction
body = """{% if version %}
## [{{ version | trim_start_matches(pat="v") }}] - {{ timestamp | date(format="%Y-%m-%d") }}
{% else %}
## [Unreleased]
{% endif %}
{% for group, commits in commits | group_by(attribute="group") %}
### {{ group | striptags | trim | upper_first }}
{% for commit in commits %}
- {% if commit.scope %}**{{ commit.scope }}:** {% endif %}{% if commit.breaking %}[**BREAKING**] {% endif %}{{ commit.message | upper_first }}
{% endfor %}
{% endfor %}
"""
trim = true
render_always = true

[git]
# Разбор коммитов по Conventional Commits; неконвенциональные не попадают в журнал.
conventional_commits = true
filter_unconventional = true
split_commits = false
protect_breaking_commits = false
# Группы разделов журнала (комментарий <!-- N --> задаёт порядок).
commit_parsers = [
    { message = "^feat", group = "<!-- 0 -->Новые возможности" },
    { message = "^fix", group = "<!-- 1 -->Исправления" },
    { message = "^refactor", group = "<!-- 2 -->Рефакторинг" },
    { message = "^doc", group = "<!-- 3 -->Документация" },
    { message = "^perf", group = "<!-- 4 -->Производительность" },
    { message = "^style", group = "<!-- 5 -->Стиль" },
    { message = "^test", group = "<!-- 6 -->Тестирование" },
    { message = "^chore\\(release\\)", skip = true },
    { message = "^chore\\(deps.*\\)", skip = true },
    { message = "^chore\\(pr\\)", skip = true },
    { message = "^chore\\(pull\\)", skip = true },
    { message = "^chore|^ci", group = "<!-- 7 -->Обслуживание" },
    { body = ".*security", group = "<!-- 8 -->Безопасность" },
    { message = "^revert", group = "<!-- 9 -->Откаты" },
    { message = ".*", group = "<!-- 10 -->Прочее" },
]
filter_commits = false
link_parsers = []
use_branch_tags = false
topo_order = false
topo_order_commits = true
sort_commits = "oldest"
recurse_submodules = false
````

## File: CONTRIBUTING.md
````markdown
# Участие в разработке

## Требования для разработки

- Node.js 20+
- Расширение VS Code [1c-platform-tools](https://marketplace.visualstudio.com/items?itemName=yellow-hammer.1c-platform-tools) (для проверки работы с IPC)

## Проверка и отладка

### Добавление MCP вручную

В **VS Code** при установке расширения из VSIX MCP регистрируется автоматически. В **Cursor** — нужен ручной конфиг. Создайте в проекте 1С: `<проект_1С>/.cursor/mcp.json`. Путь в `args` задаётся **относительно корня открытого проекта**.

Пример: репо `mcp-1c-platform-tools` лежит рядом с проектом (например `ssl_3_1` и `mcp-1c-platform-tools` в одной родительской папке). В проекте `ssl_3_1` создайте `.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "mcp-1c-platform-tools": {
      "command": "npx",
      "args": ["-y", "tsx", "../mcp-1c-platform-tools/src/index.ts"],
      "env": {
        "ONEC_IPC_HOST": "127.0.0.1",
        "ONEC_IPC_PORT": "40241"
      }
    }
  }
}
```

Если репо в другом месте — укажите в `args` полный или относительный путь к `src/index.ts`. При своём порте/токене IPC задайте `ONEC_IPC_PORT` и `ONEC_IPC_TOKEN`. После сборки: `"command": "node", "args": ["out/index.js"]`, в `cwd` — корень репозитория `mcp-1c-platform-tools` (либо путь к `src/index.ts` относительно корня открытого проекта). После изменений перезапустите Cursor.

### Проверка работы

1. **Расширение**  
   В окне с проектом 1С включите IPC: настройки → `1c-platform-tools.ipc.enabled` = `true`. Перезагрузите окно.

2. **Проверка через агента**  
   Напишите агенту, например: *«Загрузи конфигурацию из исходников в ИБ для проекта C:\путь\к\моему-1с-проекту»* (подставьте путь к папке с `packagedef`). Должен вызваться MCP-инструмент и команда расширения.

### Отладка MCP-сервера

**Вариант A: запуск из IDE**  
В папке `mcp-1c-platform-tools` откройте Run and Debug (F5) и выберите конфигурацию **«MCP: запуск с отладкой»**. Процесс остановится на первой строке; поставьте нужные точки останова и нажмите «Продолжить». Сервер будет ждать ввода по stdin (протокол MCP). Для проверки с агентом в этом режиме неудобно, так как Cursor сам порождает свой процесс MCP — используйте вариант B.

**Вариант B: отладка процесса, запущенного Cursor**  
Чтобы отлаживать сервер, который запускает Cursor:

1. В конфиге MCP в Cursor временно замените команду на отладочную:  
   `"command": "npx", "args": ["-y", "tsx", "--inspect-brk=9229", "src/index.ts"]`, `cwd` — корень `mcp-1c-platform-tools` (env не нужен, порт 40241 по умолчанию).

2. Перезапустите Cursor (или перезагрузите окно), чтобы он заново поднял MCP-сервер. Процесс остановится на старте (из-за `--inspect-brk`).

3. В VS Code откройте репозиторий `mcp-1c-platform-tools`, Run and Debug → конфигурация **«MCP: подключиться к процессу (port 9229)»** → F5. После подключения нажмите «Продолжить» в панели отладки.

4. Вызовите агента в Cursor и выполните действие, которое дергает MCP — точки останова в коде MCP сработают.

### Отладка расширения 1c-platform-tools (IPC-сервер)

В репозитории `vscode-1c-platform-tools` используйте конфигурацию **«Run Extension»** (запуск Development Host с расширением). В открывшемся окне откройте проект 1С, включите IPC. Запустите MCP (отдельно или через Cursor) и вызовите инструмент — точки останова в `ipcServer.ts` сработают при обработке запросов.

## Установка и сборка

В корне репозитория:

```bash
npm install
npm run build
```

После сборки точка входа сервера: `out/index.js`.

Запуск собранного сервера:

```bash
node out/index.js
```

Сервер работает по протоколу MCP через `stdio` (stdin/stdout).

## Режим разработки

Запуск без предварительной сборки (через `tsx`):

```bash
npm run dev
```

В конфиге MCP при отладке можно указать `tsx src/index.ts` вместо `node out/index.js` (при этом `cwd` — корень репозитория).

Перед релизом (при смене версии) — см. чек-лист в [шаблоне PR](.github/PULL_REQUEST_TEMPLATE.md).
````

## File: esbuild.config.mjs
````javascript
/**
 * Бандл MCP-сервера (stdio): один файл out/src/index.js с встроенными
 * @modelcontextprotocol/sdk и zod. node_modules не нужен в VSIX.
 */
import * as esbuild from "esbuild";
import * as path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

await esbuild.build({
  entryPoints: [path.join(__dirname, "src", "index.ts")],
  bundle: true,
  outfile: path.join(__dirname, "out", "src", "index.js"),
  platform: "node",
  format: "esm",
  target: "node20",
  minify: true,
  sourcemap: true,
  mainFields: ["module", "main"],
});
````

## File: LICENSE
````
# MIT License

Copyright (c) 2025 Ivan Karlo

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
````

## File: package.json
````json
{
  "name": "mcp-1c-platform-tools",
  "displayName": "1C: Platform Tools MCP",
  "description": "MCP-сервер для запуска команд 1c-platform-tools через агентов Cursor/VS Code",
  "keywords": [
    "1c",
    "1с",
    "1c platform",
    "1c enterprise",
    "1с предприятие",
    "bsl",
    "mcp",
    "cursor",
    "1c platform tools"
  ],
  "version": "0.2.1",
  "publisher": "yellow-hammer",
  "main": "./out/src/extension.js",
  "engines": {
    "vscode": "^1.101.0",
    "node": ">=20.0.0"
  },
  "categories": [
    "Other"
  ],
  "activationEvents": [
    "onStartupFinished"
  ],
  "extensionDependencies": [
    "yellow-hammer.1c-platform-tools"
  ],
  "contributes": {
    "mcpServerDefinitionProviders": [
      {
        "id": "mcp-1c-platform-tools",
        "label": "1C: Platform Tools MCP"
      }
    ],
    "commands": [
      {
        "command": "mcp-1c-platform-tools.configureCursor",
        "title": "Настроить MCP для Cursor (.cursor/mcp.json)",
        "category": "1C: Platform Tools MCP"
      }
    ]
  },
  "repository": {
    "type": "git",
    "url": "git+https://github.com/yellow-hammer/mcp-1c-platform-tools.git"
  },
  "bugs": {
    "url": "https://github.com/yellow-hammer/mcp-1c-platform-tools/issues"
  },
  "homepage": "https://github.com/yellow-hammer/mcp-1c-platform-tools#readme",
  "license": "MIT",
  "author": {
    "name": "Ivan Karlo",
    "email": "i.karlo@outlook.com",
    "url": "https://johnnyshut.github.io/"
  },
  "contributors": [
    "Ivan Karlo (i.karlo@outlook.com)"
  ],
  "icon": "resources/1c-icon.png",
  "scripts": {
    "build": "tsc && node esbuild.config.mjs",
    "dev": "tsx src/index.ts",
    "changelog": "git-cliff --config cliff.toml --output CHANGELOG.md",
    "vscode:prepublish": "npm run build",
    "package": "vsce package",
    "test": "npm run build && node --test out/test/*.test.js"
  },
  "dependencies": {
    "@modelcontextprotocol/sdk": "^1.30.0",
    "zod": "^4.4.3"
  },
  "devDependencies": {
    "@types/node": "^26.4.0",
    "@types/vscode": "^1.101.0",
    "@vscode/vsce": "^3.9.2",
    "esbuild": "^0.28.1",
    "ts-node": "^10.9.2",
    "tsx": "^4.23.1",
    "typescript": "^5.9.3"
  },
  "type": "module",
  "overrides": {
    "js-yaml": "^4.3.1",
    "@hono/node-server": "^2.0.5",
    "brace-expansion": "^5.0.9"
  }
}
````

## File: README.md
````markdown
# 1C: Platform Tools MCP

[![OpenYellow](https://openyellow.openintegrations.dev/data/badges/1160221881.png)](https://openyellow.org/grid?filter=top&repo=1160221881)
[![telegram chat](resources/badges/telegram-chat.png)](https://t.me/wonder_yellow)
[![Ask Devin](resources/badges/deepwiki-badge.png)](https://deepwiki.com/yellow-hammer/mcp-1c-platform-tools)

MCP-сервер даёт агенту Cursor или VS Code доступ к командам расширения [1C: Platform Tools](https://marketplace.visualstudio.com/items?itemName=yellow-hammer.1c-platform-tools): тесты, профили запуска, сборка конфигурации, работа с базой.

## Установка

1. Установите **1C: Platform Tools**: [Marketplace](https://marketplace.visualstudio.com/items?itemName=yellow-hammer.1c-platform-tools), [Open VSX](https://open-vsx.org/extension/yellow-hammer/1c-platform-tools)
2. Установите **1C: Platform Tools MCP**: [Marketplace](https://marketplace.visualstudio.com/items?itemName=yellow-hammer.mcp-1c-platform-tools), [Open VSX](https://open-vsx.org/extension/yellow-hammer/mcp-1c-platform-tools)
3. Откройте проект 1С (папка с `packagedef`).

## Подключение

**VS Code** больше ничего не требует: расширение регистрирует MCP-сервер само.

**Cursor** не поддерживает провайдер MCP-серверов VS Code, поэтому сервер подключается через `.cursor/mcp.json` проекта. Файл создаёт и обновляет расширение:

1. Палитра команд (F1) → `1C: Platform Tools MCP: Настроить MCP для Cursor`, либо в дереве **Инструменты 1С** → **Навыки для AI** → **Настроить MCP для Cursor**.
2. Перезагрузите окно.
3. Включите сервер `mcp-1c-platform-tools` в настройках MCP: новый сервер Cursor добавляет выключенным.

Команда пишет путь к серверу и параметры IPC; другие серверы в файле сохраняются. Путь содержит версию расширения, поэтому после обновления запись устаревает и сервер падает с `MODULE_NOT_FOUND`. Расширение чинит это при запуске: обновляет путь, если он ведёт на другую установку этого же расширения. Путь, прописанный вручную (например, на сборку из исходников), остаётся как есть.

## Проверка

Напишите агенту «покажи состояние окружения 1С». В ответе будут активный профиль запуска, версия платформы и путь к базе. Дальше можно просить прогон тестов, переключение профиля, сборку конфигурации.

## Документация

- [Что писать агенту](docs/examples.md)
- [Параметры инструментов](docs/tool-parameters.md)

## Настройка вручную

Нужна, только если конфиг заводится без расширения. Настройка `1c-platform-tools.ipc.enabled` должна быть включена, значения `ONEC_IPC_*` берутся из `1c-platform-tools.ipc.*`:

```json
{
  "mcpServers": {
    "mcp-1c-platform-tools": {
      "command": "node",
      "args": ["<путь к каталогу расширения>/out/src/index.js"],
      "env": {
        "ONEC_IPC_HOST": "127.0.0.1",
        "ONEC_IPC_PORT": "40241",
        "ONEC_IPC_TOKEN": ""
      }
    }
  }
}
```

Каталог расширения: `%USERPROFILE%\.cursor\extensions\yellow-hammer.mcp-1c-platform-tools-<версия>-universal` (Windows) или `~/.cursor/extensions/...` (macOS, Linux). После каждого обновления расширения такой путь придётся править руками.

Глобальный конфиг (`%USERPROFILE%\.cursor\mcp.json`) работает так же, но его расширение не обновляет: для нескольких проектов надёжнее проектный файл.
````

## File: tsconfig.json
````json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "Node16",
    "moduleResolution": "node16",
    "strict": true,
    "esModuleInterop": true,
    "forceConsistentCasingInFileNames": true,
    "skipLibCheck": true,
    "resolveJsonModule": true,
    "types": ["node", "vscode"],
    "outDir": "out",
    "rootDir": "."
  },
  "include": ["src", "test"],
  "exclude": ["node_modules", "out"]
}
````
