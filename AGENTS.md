# AI Guidelines: 1C-Studio (VS Code Extension + Rust Backend)

Этот проект разрабатывается при активном участии ИИ-ассистентов (Antigravity).
Все изменения в проекте строго следуют методологиям **SDD (Spec-Driven Development)** и **TDD (Test-Driven Development)**.

---

## 1. Фундаментальные принципы разработки

1. **Сначала Спецификация (SDD):**
   - Никакой функциональный код не пишется без утверждённой спецификации в папке `specs/`.
   - Спецификация описывает требования, контракты данных (LSP / Rust / TS) и **обязательный блок приёмочных автотестов**.

2. **Сначала Тесты (TDD):**
   - Код пишется строго по циклу: **RED** (пишем падающий автотест по спецификации) -> **GREEN** (пишем минимальный рабочий код) -> **REFACTOR** (улучшаем архитектуру без поломки тестов).
   - Запрещено коммитить функционал без покрывающих его модульных или интеграционных тестов.

3. **Инструменты и воспроизводимость (mise):**
   - Все команды компиляции, тестирования и форматирования запускаются **только через `mise`**:
     - `mise run test` / `mise run test:server` / `mise run test:client` / `mise run test:coverage`
     - `mise run build` / `mise run build:server` / `mise run build:client`
     - `mise run lint`
     - `mise run format`
     - `mise run audit`

4. **Особенности предметной области 1C:**
   - Двухъязычный синтаксис BSL (русский и английский: `Если` / `If`, `Процедура` / `Procedure`, `Истина` / `True`).
   - Регистронезависимость идентификаторов в 1С.
   - Корректная обработка файлов выгрузки (XML, mdo, bsl) в кодировке UTF-8 (с BOM и без).

5. **Минимизация труда 1С-разработчика (Zero-Config / Zero-Friction UX):**
   - **Главная цель проекта — всё должно работать «из коробки» без ручной настройки.**
   - Разработчик 1С не должен устанавливать сторонние JVM/JDK, возиться с версиями байткода или путями в `settings.json`.
   - Внешние серверы и инструменты поставляются и скачиваются в виде self-contained портативных дистрибутивов со встроенным рантаймом.
   - Любые ручные настройки (`serverPath`, `javaPath`, `jarPath`) допустимы только как опциональные оверрайды для опытных пользователей.
   - Длительные операции (скачивание, распаковка) обязаны отображать понятный прогресс в статус-баре и канале вывода.

6. **Актуальность документации (Docs-as-Code):**
   - При принятии важных архитектурных решений, изменениях логики или успешном завершении ключевых этапов (milestones), ИИ-ассистент **обязан проактивно предлагать пользователю обновить ключевые markdown-файлы проекта**: корневой `AGENTS.md`, ADR в `docs/adr/` и затронутые спецификации в `specs/`.

---

## 2. Архитектура и структура проекта (Project Map)

Для мгновенной ориентации ИИ-ассистента в репозитории ниже приведена полная карта директорий и ключевых файлов с описанием их назначения и связей.

### 2.1. Корневые конфигурационные файлы
- [mise.toml](file:///d:/personal/1c-studio/mise.toml) — **Единая точка входа для сборки, тестирования и форматирования** (Node LTS, pnpm, Rust stable, Biome, uv). Задачи: `setup`, `build:*`, `dev:*`, `test:*`, `lint:*`, `format`, `audit`, `clean`, `references:fetch`.
- [Cargo.toml](file:///d:/personal/1c-studio/Cargo.toml) — Корневой манифест Cargo Workspace (включает крейт `server`, настраивает профили `dev`, `test`, `release` для баланса скорости линковки и максимальной производительности).
- [package.json](file:///d:/personal/1c-studio/package.json) / [pnpm-workspace.yaml](file:///d:/personal/1c-studio/pnpm-workspace.yaml) — Манифест pnpm-монорепозитория (подключает пакет `client`).
- [biome.json](file:///d:/personal/1c-studio/biome.json) — Конфигурация быстрого линтера и форматтера Biome для клиентского кода на TypeScript и JSON-манифестов.
- [clippy.toml](file:///d:/personal/1c-studio/clippy.toml) — Правила статического анализа Clippy для поддержания идиоматичности Rust-бэкенда.
- [rustfmt.toml](file:///d:/personal/1c-studio/rustfmt.toml) — Конфигурация форматирования Rust-кода.
- [.bsl-language-server.json](file:///d:/personal/1c-studio/.bsl-language-server.json) — Базовая конфигурация диагностик и параметров для BSL Language Server.
- [.editorconfig](file:///d:/personal/1c-studio/.editorconfig) / [.gitattributes](file:///d:/personal/1c-studio/.gitattributes) — Стандарты кодировок (UTF-8) и окончаний строк (LF/CRLF).
- [skills-lock.json](file:///d:/personal/1c-studio/skills-lock.json) — Фиксация установленных версий AI-скиллов Antigravity.

### 2.2. Клиентское расширение VS Code ([client/](file:///d:/personal/1c-studio/client))
Клиентский слой на TypeScript, отвечающий за UI в VS Code, языковые службы, запуск LSP и связь с ядром.

- [client/package.json](file:///d:/personal/1c-studio/client/package.json) — Манифест расширения: декларации языков (`bsl`, `1c-query`), грамматик, сниппетов, команд (`1c-studio.restartServer`, `1c-studio.refreshMetadata`), UI-панелей (Activity Bar `1c-studio-explorer`) и настроек (`1c-studio.*`).
- [client/tsconfig.json](file:///d:/personal/1c-studio/client/tsconfig.json) — Настройки TypeScript (строгая типизация, path alias `@/* -> src/*`).
- [client/build.ts](file:///d:/personal/1c-studio/client/build.ts) — Скрипт сборки на базе `esbuild` для бандлинга в `dist/extension.js` (поддерживает `--watch` и `--production`).
- [client/vitest.config.mts](file:///d:/personal/1c-studio/client/vitest.config.mts) — Конфигурация Vitest для быстрого юнит-тестирования TypeScript-кода.
- **[client/syntaxes/](file:///d:/personal/1c-studio/client/syntaxes)** — TextMate-грамматики подсветки синтаксиса и языковые конфигурации:
  - [bsl.tmLanguage.json](file:///d:/personal/1c-studio/client/syntaxes/bsl.tmLanguage.json) — Подсветка двуязычного синтаксиса BSL (русский и английский).
  - [bsl-language-configuration.json](file:///d:/personal/1c-studio/client/syntaxes/bsl-language-configuration.json) — Скобки, комментарии, правила автозакрытия для BSL.
  - [1c-query.tmLanguage.json](file:///d:/personal/1c-studio/client/syntaxes/1c-query.tmLanguage.json) — Подсветка языка запросов 1С (SDBL).
  - [1c-query-language-configuration.json](file:///d:/personal/1c-studio/client/syntaxes/1c-query-language-configuration.json) — Языковые настройки для файлов запросов 1С.
- **[client/snippets/](file:///d:/personal/1c-studio/client/snippets)** — Шаблоны кода:
  - [snippets.json](file:///d:/personal/1c-studio/client/snippets/snippets.json) — Набор сниппетов основных конструкций BSL (процедуры, функции, циклы, условия).
- **[client/src/](file:///d:/personal/1c-studio/client/src)** — Исходный код расширения:
  - [extension.ts](file:///d:/personal/1c-studio/client/src/extension.ts) — Точка входа расширения (`activate`, `deactivate`, регистрация команд, обнаружение бинарника Rust).
  - [activation.spec.ts](file:///d:/personal/1c-studio/client/src/activation.spec.ts) / [snippets.spec.ts](file:///d:/personal/1c-studio/client/src/snippets.spec.ts) — Юнит-тесты инициализации расширения и сниппетов.
  - **[client/src/lsp/](file:///d:/personal/1c-studio/client/src/lsp)** — Подсистема Language Server (реализация Zero-Config UX):
    - [types.ts](file:///d:/personal/1c-studio/client/src/lsp/types.ts) — Типы конфигурации (`LanguageServerSettings`), событий и интерфейсы провайдеров.
    - [LanguageServerController.ts](file:///d:/personal/1c-studio/client/src/lsp/LanguageServerController.ts) / [.spec.ts](file:///d:/personal/1c-studio/client/src/lsp/LanguageServerController.spec.ts) — Высокоуровневый контроллер жизненного цикла LSP (запуск, перезапуск, обработка сбоев, уведомления).
    - [LanguageServerManager.ts](file:///d:/personal/1c-studio/client/src/lsp/LanguageServerManager.ts) / [.spec.ts](file:///d:/personal/1c-studio/client/src/lsp/LanguageServerManager.spec.ts) — Управление инстансом `LanguageClient`.
    - [BslJavaLanguageServerProvider.ts](file:///d:/personal/1c-studio/client/src/lsp/BslJavaLanguageServerProvider.ts) / [.spec.ts](file:///d:/personal/1c-studio/client/src/lsp/BslJavaLanguageServerProvider.spec.ts) — Провайдер BSL LSP: связывает локатор JVM, загрузчик дистрибутива и запуск клиента.
    - [BslServerDownloader.ts](file:///d:/personal/1c-studio/client/src/lsp/BslServerDownloader.ts) / [.spec.ts](file:///d:/personal/1c-studio/client/src/lsp/BslServerDownloader.spec.ts) — Автоматическое скачивание и распаковка портативных дистрибутивов BSL LS из GitHub Releases.
    - [JavaRuntimeLocator.ts](file:///d:/personal/1c-studio/client/src/lsp/JavaRuntimeLocator.ts) / [.spec.ts](file:///d:/personal/1c-studio/client/src/lsp/JavaRuntimeLocator.spec.ts) — Автоопределение Java в ОС (реестр Windows, `JAVA_HOME`, `PATH`).
    - [FilteredOutputChannel.ts](file:///d:/personal/1c-studio/client/src/lsp/FilteredOutputChannel.ts) / [.spec.ts](file:///d:/personal/1c-studio/client/src/lsp/FilteredOutputChannel.spec.ts) — Обёртка `OutputChannel` с фильтрацией избыточного шума в логах.
  - **[client/src/core/](file:///d:/personal/1c-studio/client/src/core)** — Интеграция с нативным ядром:
    - [CoreProcessClient.ts](file:///d:/personal/1c-studio/client/src/core/CoreProcessClient.ts) / [.spec.ts](file:///d:/personal/1c-studio/client/src/core/CoreProcessClient.spec.ts) — Клиент взаимодействия со `server` через Stdio / JSON-RPC.
  - **[client/src/metadata/](file:///d:/personal/1c-studio/client/src/metadata)** — Дерево метаданных 1C:
    - [MetadataTreeProvider.ts](file:///d:/personal/1c-studio/client/src/metadata/MetadataTreeProvider.ts) / [.spec.ts](file:///d:/personal/1c-studio/client/src/metadata/MetadataTreeProvider.spec.ts) — Дерево навигации по структуре метаданных 1С (`vscode.TreeDataProvider`).
  - **[client/src/platform/](file:///d:/personal/1c-studio/client/src/platform)** — Платформенные утилиты:
    - [PlatformManager.ts](file:///d:/personal/1c-studio/client/src/platform/PlatformManager.ts) / [.spec.ts](file:///d:/personal/1c-studio/client/src/platform/PlatformManager.spec.ts) — Определение ОС, путей и расширений бинарников.
  - **[client/src/protocol/](file:///d:/personal/1c-studio/client/src/protocol)** — Синхронизация протоколов:
    - [metadata.ts](file:///d:/personal/1c-studio/client/src/protocol/metadata.ts) — TypeScript-типы структуры конфигурации (синхронны с Rust `model/dto.rs`).
  - **[client/src/syntax/](file:///d:/personal/1c-studio/client/src/syntax)**:
    - [syntax.spec.ts](file:///d:/personal/1c-studio/client/src/syntax/syntax.spec.ts) — Тесты валидации синтаксических правил BSL.

### 2.3. Нативный бэкенд на Rust ([server/](file:///d:/personal/1c-studio/server))
Высокопроизводительное ядро на Rust для быстрого параллельного парсинга выгрузок конфигураций, индексации метаданных и предоставления инструментов MCP.

- [server/Cargo.toml](file:///d:/personal/1c-studio/server/Cargo.toml) — Манифест Rust-крейта: `quick-xml`, `rayon`, `tokio`, `serde`, `serde_json`, `tracing`, `walkdir`, `proptest`.
- **[server/src/](file:///d:/personal/1c-studio/server/src)** — Исходный код бэкенда:
  - [main.rs](file:///d:/personal/1c-studio/server/src/main.rs) — Исполняемый файл; читает команды JSON-RPC из `stdin` и пишет ответы в `stdout`.
  - [lib.rs](file:///d:/personal/1c-studio/server/src/lib.rs) — Библиотечный корень крейта (экспортирует модули `fs`, `index`, `mcp`, `model`, `parser`).
  - **[server/src/fs/](file:///d:/personal/1c-studio/server/src/fs)** — Файловые операции:
    - [mod.rs](file:///d:/personal/1c-studio/server/src/fs/mod.rs) — Рекурсивное параллельное сканирование каталогов выгрузки 1С на наличие `.xml`, `.mdo`, `.bsl`.
  - **[server/src/parser/](file:///d:/personal/1c-studio/server/src/parser)** — Быстрый разбор XML:
    - [mod.rs](file:///d:/personal/1c-studio/server/src/parser/mod.rs) — Стриминговый XML-парсер (`quick-xml`), обработка UTF-8 BOM (`strip_bom`), разбор структуры `Configuration.xml`.
  - **[server/src/model/](file:///d:/personal/1c-studio/server/src/model)** — Модель данных метаданных:
    - [dto.rs](file:///d:/personal/1c-studio/server/src/model/dto.rs) — Модели `ConfigurationMetadataTree`, `MetadataItem`, `ModulePathItem`, `MetadataPropertyItem` с сериализацией camelCase.
  - **[server/src/index/](file:///d:/personal/1c-studio/server/src/index)** — Быстрый поиск в памяти:
    - [mod.rs](file:///d:/personal/1c-studio/server/src/index/mod.rs) — In-memory индекс `MetadataIndex` с регистронезависимым и частичным поиском.
  - **[server/src/mcp/](file:///d:/personal/1c-studio/server/src/mcp)** — Интеграция Model Context Protocol:
    - [mod.rs](file:///d:/personal/1c-studio/server/src/mcp/mod.rs) — Сервер MCP для ИИ (`tools/list`, `get_1c_metadata`).
- **[server/tests/](file:///d:/personal/1c-studio/server/tests)** — Тесты бэкенда:
  - [model_test.rs](file:///d:/personal/1c-studio/server/tests/model_test.rs) — Интеграционные тесты моделей и DTO метаданных.
  - [proptest_parser.rs](file:///d:/personal/1c-studio/server/tests/proptest_parser.rs) — Property-based fuzz-тестирование XML-парсера на устойчивость к сбоям.

### 2.4. Спецификации функционала ([specs/](file:///d:/personal/1c-studio/specs))
Сердце методологии SDD. Любая разработка начинается со спецификации с приёмочными тестами.
- [specs/README.md](file:///d:/personal/1c-studio/specs/README.md) — Регламент и принципы ведения спецификаций.
- [specs/TEMPLATE.md](file:///d:/personal/1c-studio/specs/TEMPLATE.md) — Обязательный шаблон для создания новой спецификации.
- [specs/001-initial-lsp-setup.md](file:///d:/personal/1c-studio/specs/001-initial-lsp-setup.md) — Спецификация первоначальной интеграции LSP и взаимодействия клиент-сервер.
- [specs/002-all-in-one-architecture.md](file:///d:/personal/1c-studio/specs/002-all-in-one-architecture.md) — Спецификация Zero-Config архитектуры (автозагрузка, JVM locator, отказоустойчивость).
- [specs/003-bsl-language-support.md](file:///d:/personal/1c-studio/specs/003-bsl-language-support.md) — Спецификация поддержки синтаксиса BSL, языка запросов 1С и сниппетов.
- [specs/004-edt-parser-strategies.md](file:///d:/personal/1c-studio/specs/004-edt-parser-strategies.md) — Спецификация прямого парсера EDT (Фабрика и Стратегии для `.mdo`, `.form`, `.rights`).
- [specs/005-configuration-tree-and-object-editor.md](file:///d:/personal/1c-studio/specs/005-configuration-tree-and-object-editor.md) — Спецификация дерева конфигурации и схемно-управляемого окна объекта с редактированием справочников (см. [docs/adr/0002](file:///d:/personal/1c-studio/docs/adr/0002-schema-driven-metadata-editing.md)).

### 2.5. Правила, навыки и сценарии агентов ([.agents/](file:///d:/personal/1c-studio/.agents))
База знаний и инструкций для автономных ИИ-ассистентов Antigravity.
- [.agents/mcp_config.json](file:///d:/personal/1c-studio/.agents/mcp_config.json) — Настройки серверов MCP (`fetch` для чтения веб-спецификаций, `memory` для долгосрочной памяти).
- **[.agents/rules/](file:///d:/personal/1c-studio/.agents/rules)** — Архитектурные и процессные правила:
  - [zero-config-ux.md](file:///d:/personal/1c-studio/.agents/rules/zero-config-ux.md) — Принцип минимизации ручных действий пользователя (Zero-Config UX).
  - [sdd-workflow.md](file:///d:/personal/1c-studio/.agents/rules/sdd-workflow.md) — Регламент написания спецификаций перед кодом.
  - [tdd-workflow.md](file:///d:/personal/1c-studio/.agents/rules/tdd-workflow.md) — Цикл RED -> GREEN -> REFACTOR строго через задачи `mise`.
  - [lsp-contract-sync.md](file:///d:/personal/1c-studio/.agents/rules/lsp-contract-sync.md) — Протокол синхронизации контрактов Rust ⇄ TypeScript.
  - [pre-commit-gate.md](file:///d:/personal/1c-studio/.agents/rules/pre-commit-gate.md) — Обязательные проверки перед коммитом (`format`, `lint`, `test`, `build`).
- **[.agents/skills/](file:///d:/personal/1c-studio/.agents/skills)** — Специализированные навыки по домену 1C, Rust, Vitest, VS Code API.
- **[.agents/workflows/](file:///d:/personal/1c-studio/.agents/workflows)** — Пошаговые сценарии для типовых задач (`sdd-feature.md`, `tdd-cycle.md`, `lsp-sync.md`, `pre-commit.md`).

### 2.6. Тестовые фикстуры ([tests/fixtures/](file:///d:/personal/1c-studio/tests/fixtures))
Реальные фрагменты исходников 1С для приёмочных и регрессионных тестов:
- [tests/fixtures/bsl/sample_ru.bsl](file:///d:/personal/1c-studio/tests/fixtures/bsl/sample_ru.bsl) — Модуль BSL на русском языке.
- [tests/fixtures/bsl/sample_en.bsl](file:///d:/personal/1c-studio/tests/fixtures/bsl/sample_en.bsl) — Модуль BSL на английском языке.
- [tests/fixtures/bsl/utf8_bom.bsl](file:///d:/personal/1c-studio/tests/fixtures/bsl/utf8_bom.bsl) — Модуль с BOM-маркером кодировки.
- [tests/fixtures/xml/Configuration.xml](file:///d:/personal/1c-studio/tests/fixtures/xml/Configuration.xml) — Фрагмент файла выгрузки конфигурации 1С.
- [tests/fixtures/edt/simple_project/](file:///d:/personal/1c-studio/tests/fixtures/edt/simple_project/) — Минимальный проект 1C:EDT (сформированный через `vrunner` + `1cedtcli`) для тестов парсера.

### 2.7. Справочные контексты ([.references/](file:///d:/personal/1c-studio/.references))
Компактные репомикс-дампы ключевых проектов экосистемы 1C для быстрого поиска решений и паттернов:
- [README.md](file:///d:/personal/1c-studio/.references/README.md) — Каталог источников и назначение дампов.
- [1c-syntax.md](file:///d:/personal/1c-studio/.references/1c-syntax.md) — Грамматика и правила токенизации 1С.
- [bsl-language-server.md](file:///d:/personal/1c-studio/.references/bsl-language-server.md) — Исходный контекст BSL Language Server.
- [mcp-1c-platform-tools.md](file:///d:/personal/1c-studio/.references/mcp-1c-platform-tools.md) — Реализация MCP-инструментов 1С.
- [md-sparrow.md](file:///d:/personal/1c-studio/.references/md-sparrow.md) — Парсинг и структуры метаданных 1С.
- [vanessa-runner.md](file:///d:/personal/1c-studio/.references/vanessa-runner.md) — Паттерны запуска тестов и утилит 1С.
- [vsc-language-1c-bsl.md](file:///d:/personal/1c-studio/.references/vsc-language-1c-bsl.md) / [vscode-1c-platform-tools.md](file:///d:/personal/1c-studio/.references/vscode-1c-platform-tools.md) — Референсные расширения VS Code для 1С.

### 2.8. Документация, скрипты и настройки редактора
- [docs/DEVELOPMENT_GUIDE.md](file:///d:/personal/1c-studio/docs/DEVELOPMENT_GUIDE.md) — Комплексное руководство по разработке и отладке проекта.
- [scripts/fetch-references.ts](file:///d:/personal/1c-studio/scripts/fetch-references.ts) — Скрипт обновления референсных дампов в `.references/`.
- **[.vscode/](file:///d:/personal/1c-studio/.vscode)**:
  - [launch.json](file:///d:/personal/1c-studio/.vscode/launch.json) — Конфигурации отладки VS Code (Extension Host, тесты).
  - [tasks.json](file:///d:/personal/1c-studio/.vscode/tasks.json) — Задачи VS Code, делегирующие выполнение в `mise`.
  - [settings.json](file:///d:/personal/1c-studio/.vscode/settings.json) — Настройки форматирования и линтеров в VS Code.

---

## 3. Структура спецификации фичи (`specs/`)

Каждая новая фича оформляется отдельным файлом `specs/<feature-name>.md` по шаблону [specs/TEMPLATE.md](file:///d:/personal/1c-studio/specs/TEMPLATE.md).
Обязательные разделы:
1. **Context & Goals** (Контекст и цели)
2. **Architecture & Contracts** (LSP методы, DTO, структуры Rust, интерфейсы TS)
3. **Test Specification (TDD Acceptance Criteria)**:
   - Сценарии успешного выполнения (Happy Path)
   - Граничные случаи (Edge Cases: синтаксические ошибки, повреждённые XML, пустые файлы)
   - Конкретные примеры входного BSL/XML кода и ожидаемого результата
4. **Implementation Checklist** (Чек-лист по шагам TDD)

---

## 4. Доступные AI-скиллы (`.agents/skills/`)

### Домен и методология
- [`1c-domain-spec`](file:///.agents/skills/1c-domain-spec/SKILL.md) — паттерны синтаксиса 1C, структуры файлов метаданных и тестовые фикстуры.
- [`sdd-spec`](file:///.agents/skills/sdd-spec/SKILL.md) — составление и валидация спецификаций фич перед кодингом.
- [`tdd-workflow`](file:///.agents/skills/tdd-workflow/SKILL.md) — пошаговое исполнение TDD-цикла (Red -> Green -> Refactor).

### Клиент (TypeScript & VS Code Extension)
- [`vitest`](file:///.agents/skills/vitest/SKILL.md) — быстрое модульное тестирование клиента.
- [`typescript-advanced-types`](file:///.agents/skills/typescript-advanced-types/SKILL.md) — продвинутая строгая типизация DTO и протоколов.
- [`vscode-ext-commands`](file:///.agents/skills/vscode-ext-commands/SKILL.md) — регистрация и обработка команд расширения VS Code.

### Сервер (Rust & LSP)
- [`rust-best-practices`](file:///.agents/skills/rust-best-practices/SKILL.md) — идиоматичный код на Rust, управление владением и Result.
- [`rust-async-patterns`](file:///.agents/skills/rust-async-patterns/SKILL.md) — асинхронные паттерны Tokio, каналы и многопоточность.
- [`rust-testing`](file:///.agents/skills/rust-testing/SKILL.md) — модульные и интеграционные тесты на Rust.

### Архитектура и качество
- [`architecture-patterns`](file:///.agents/skills/architecture-patterns/SKILL.md) — проектирование устойчивой архитектуры.
- [`unit-test-boundary-conditions`](file:///.agents/skills/unit-test-boundary-conditions/SKILL.md) — покрытие тестами граничных сценариев и краевых случаев.

---

## 5. Рабочие процессы и правила (`.agents/rules/`)

Для автоматического следования стандартам настроены правила:
- [`zero-config-ux.md`](file:///.agents/rules/zero-config-ux.md) — принцип Zero-Config & Zero-Friction UX (минимизация усилий пользователя, самодостаточные дистрибутивы, прозрачная индикация прогресса).
- [`sdd-workflow.md`](file:///.agents/rules/sdd-workflow.md) — регламент создания и утверждения спецификаций до написания кода.
- [`tdd-workflow.md`](file:///.agents/rules/tdd-workflow.md) — трехфазный цикл RED -> GREEN -> REFACTOR через `mise`.
- [`lsp-contract-sync.md`](file:///.agents/rules/lsp-contract-sync.md) — синхронизация типов и контрактов данных Rust ⇄ TypeScript.
- [`pre-commit-gate.md`](file:///.agents/rules/pre-commit-gate.md) — проверка готовности изменений (`format`, `lint`, `test`, `build`).

---

## 6. Интеграция с внешними инструментами (MCP)

Конфигурация серверов MCP расположена в [`.agents/mcp_config.json`](file:///.agents/mcp_config.json) (`fetch` для чтения актуальной LSP/VS Code документации, `memory` для долговременного графа контекста).

