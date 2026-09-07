# Feature Specification: 003-bsl-language-support

> **Статус:** Implemented  
> **Автор:** Antigravity AI  
> **Дата создания:** 2026-09-07  
> **Дата актуализации:** 2026-09-07  
> **Связанный issue/PR:** MVP языковой поддержки BSL (Syntax + Official BSL LS) с архитектурным заделом под Native Rust LSP  
> **Рекомендуемая модель для реализации:** Flash (Medium) для TDD-цикла, Pro (Low) для отладки протоколов  

---

## 1. Контекст и цели (Context & Goals)

### 1.1 Проблема
Для полноценного редактирования модулей 1С в 1C-Studio требуются две базовые функции:
1. **Мгновенная подсветка синтаксиса** для модулей BSL (`.bsl`, `.os`) и встроенного языка запросов 1С (1C Query).
2. **Контекстная подсказка (IntelliSense / Completion)** при наборе ключевых слов, директив компиляции (`&НаКлиенте`, `&НаСервере`), методов глобального контекста и свойств объектов через точку (`.`).

**Текущее состояние репозитория:**
- TextMate грамматики добавлены в `client/syntaxes/`, но не покрыты тестами токенизации в рантайме.
- В `client/src/extension.ts` клиент `LanguageClient` ошибочно пытается запустить `server.exe` (Rust Core), который в текущей архитектуре переведен на параллельный разбор XML метаданных и MCP, но не реализует LSP-методы языка BSL (`textDocument/completion`, `textDocument/publishDiagnostics`).
- Заготовки модулей `JavaRuntimeLocator`, `BslServerDownloader` и `LanguageServerManager` не объединены в отказоустойчивую state-machine модель управления процессом.

### 1.2 Целевое решение (MVP: Official BSL Server + In-bundle TextMate)
1. **Автономная подсветка:** TextMate грамматики BSL и Query работают прямо из бандла расширения (мгновенно, без внешних процессов и без зависимости от Java).
2. **Zero-Config интеграция официального `bsl-language-server` (Native Self-Contained Binary):**
   - По умолчанию скачивается платформенный архив `bsl-language-server_{win|mac|nix}.zip` с GitHub Releases (как в официальном плагине `vsc-language-1c-bsl`).
   - Архив распаковывается в кэш расширения (`context.globalStorageUri.fsPath`), предоставляя готовый `bsl-language-server.exe` / `bsl-language-server` со встроенной изолированной средой выполнения.
   - **Разработчику 1С не требуется устанавливать Java** или настраивать пути — расширение работает «из коробки» без конфликтов версий JDK (`UnsupportedClassVersionError`).
   - При наличии пользовательской настройки `1c-studio.languageServer.jarPath` и `javaPath` поддерживается альтернативный запуск через внешнюю JVM.
3. **Разделение ролей процессов:**
   - `bsl-language-server` отвечает **исключительно за язык BSL** (автокомплит, диагностика, подсказки).
   - `server.exe` (Rust Core) **не запускается как BSL LSP сервер**, его роль зарезервирована для задач парсинга дерева метаданных конфигурации (по спеке 002).
4. **Управление жизненным циклом и защита от зомби-процессов (RAII):**
   - Управление дочерним процессом с принудительным завершением (`kill`) по таймауту graceful shutdown при зависании.
   - Гарантированная очистка процессов при закрытии или перезагрузке окна VS Code.
5. **Строгая типизация состояний и безопасная деградация:**
   - Если Java отсутствует, редактор работает без сбоев (подсветка синтаксиса активна на 100%), а пользователю выводится информативное уведомление с кнопкой настройки путей.
6. **Задел на Native Rust LSP (Backlog):**
   - Выделение интерфейса `ILanguageServerProvider`. Контракт взаимодействия унифицирован под стандарт LSP 3.17 (`stdio`), что позволит в будущем заменить бэкенд на нативный Rust без изменения клиентского кода.

### 1.3 Бюджет ресурсов и критерии производительности (SLA)
- **Ограничение памяти JVM:** По умолчанию запуск с флагами `-Xmx512m -XX:+TieredCompilation -Djava.awt.headless=true` (настраивается пользователем).
- **Время отклика Completion:** Не более `100 мс` для локальных идентификаторов и ключевых слов; не более `250 мс` для глубокого контекста объектов.
- **Холодный старт:** До готовности к автодополнению не более `5 с` при наличии кэшированного JAR.
- **Таймаут остановки:** Graceful shutdown таймаут `3000 мс`, после чего процесс принудительно уничтожается.

### 1.4 Критерий готовности (DoD)
- Файлы `.bsl` и `.os` подсвечиваются «из коробки».
- Контекстная подсказка выдает ключевые слова, функции платформы 1С и контекст через точку.
- При отсутствии Java расширение не крашится, подсветка работает, отображается понятный баннер.
- Перезапуск сервера командой `1c-studio.restartServer` не оставляет висячих процессов в ОС.
- Все модульные и интеграционные тесты проходят через `mise run test:client`.
- Пройден полный цикл проверок: `mise run lint`, `mise run format`, `mise run audit`, `mise run build`.

---

## 2. Архитектурный дизайн и контракты (Architecture & Contracts)

### 2.1 Схема взаимодействия компонентов

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                       1C-Studio Client (extension.ts)                       │
└──────┬───────────────────────────────────────────────┬──────────────────────┘
       │                                               │
       ▼ (Вшитые grammars)                             ▼ (Управление LS)
┌──────────────────────────────┐        ┌─────────────────────────────────────┐
│ TextMate Syntax Highlighter  │        │     LanguageServerController        │
│ • bsl.tmLanguage.json        │        │ ─────────────────────────────────── │
│ • 1c-query.tmLanguage.json   │        │ • State Machine: starting/running.. │
└──────────────────────────────┘        │ • RAII Process Guard (PID kill)     │
                                        └──────────────────┬──────────────────┘
                                                           │
                                                           ▼ (ILanguageServerProvider)
                                        ┌─────────────────────────────────────┐
                                        │    BslJavaLanguageServerProvider    │
                                        │ ─────────────────────────────────── │
                                        │ • JavaRuntimeLocator (JVM 11+)      │
                                        │ • BslServerDownloader (JAR cache)   │
                                        │ • LanguageClient (LSP 3.17 stdio)   │
                                        └──────────────────┬──────────────────┘
                                                           │
                                                           ▼ (stdio JSON-RPC)
                                        ┌─────────────────────────────────────┐
                                        │      bsl-language-server (JAR)      │
                                        │ • textDocument/completion           │
                                        │ • textDocument/publishDiagnostics   │
                                        │ • Memory limit: -Xmx512m            │
                                        └─────────────────────────────────────┘
```

### 2.2 Модель состояний (State Machine) и контракты ошибок

```typescript
// client/src/lsp/types.ts

export type ServerStatus =
  | 'disabled'   // Отключен настройками
  | 'stopped'    // Остановлен штатно
  | 'starting'   // В процессе инициализации / скачивания
  | 'running'    // Готов к обработке запросов
  | 'stopping'   // В процессе завершения
  | 'error';     // Ошибка старта или выполнения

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

export type Result<T, E> =
  | { ok: true; value: T }
  | { ok: false; error: E };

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
```

### 2.3 RAII и управление процессами (Process Guard)
1. **Завершение процесса:**
   - Метод `stop()` отправляет клиенту запрос на остановку (`client.stop()`).
   - Запускается таймер на `3000 мс`.
   - Если дочерний процесс не завершился в течение таймаута, контроллер вызывает принудительное завершение дерева процессов (`tree-kill` или системный вызов `kill -9` / `taskkill /F /T /PID`).
2. **Защита от параллельных вызовов:**
   - Если во время состояния `'starting'` вызывается `start()` или `restart()`, возвращается ошибка `{ ok: false, error: { kind: 'AlreadyStarting', ... } }` либо запрос ставится в очередь ожидания завершения фазы старта без создания дублирующих процессов.

### 2.4 Схема настроек в `package.json`

```json
{
  "1c-studio.languageServer.enabled": {
    "type": "boolean",
    "default": true,
    "description": "Включить языковой сервер BSL для автодополнения и диагностики"
  },
  "1c-studio.languageServer.backend": {
    "type": "string",
    "enum": ["bsl-language-server", "native-rust"],
    "default": "bsl-language-server",
    "description": "Используемый бэкенд языкового сервера"
  },
  "1c-studio.languageServer.javaPath": {
    "type": "string",
    "default": "",
    "description": "Пользовательский путь к исполняемому файлу java"
  },
  "1c-studio.languageServer.jarPath": {
    "type": "string",
    "default": "",
    "description": "Пользовательский путь к bsl-language-server.jar"
  },
  "1c-studio.languageServer.jvmArgs": {
    "type": "array",
    "items": { "type": "string" },
    "default": ["-Xmx512m", "-Djava.awt.headless=true", "-XX:+TieredCompilation"],
    "description": "Параметры запуска виртуальной машины Java"
  },
  "1c-studio.languageServer.language": {
    "type": "string",
    "enum": ["ru", "en"],
    "default": "ru",
    "description": "Язык интерфейса и контекстной подсказки BSL (ru/en)"
  }
}
```

---

## 3. Специфика 1C (1C Domain Specifics)

1. **Двухъязычный синтаксис (RU/EN):**
   - Директивы компиляции: `&НаКлиенте`, `&НаСервере`, `&НаСервереБезКонтекста`, `&AtClient`, `&AtServer`.
   - Ключевые слова: `Процедура/КонецПроцедуры`, `Функция/КонецФункции`, `Если/ИначеЕсли/Иначе/КонецЕсли`, `Для/По/Цикл/КонецЦикла`, `Попытка/Исключение/КонецПопытки`.
2. **Триггеры автодополнения (Completion Triggers):**
   - Точка (`.`) — контекст объектов, вызовы методов, структуры.
   - Амперсанд (`&`) — аннотации/директивы компиляции.
   - Кириллические (`[а-яА-ЯёЁ]`) и латинские (`[a-zA-Z]`) буквы для глобальных функций и локальных переменных.
3. **Кодировки:**
   - Поддержка UTF-8 и UTF-8 BOM (`\uFEFF`).
4. **Тестовые фикстуры:**
   - `tests/fixtures/bsl/sample_ru.bsl`
   - `tests/fixtures/bsl/sample_en.bsl`
   - `tests/fixtures/bsl/utf8_bom.bsl`

---

## 4. Спецификация автотестов (TDD Acceptance Criteria)

> [!IMPORTANT]
> Все тесты выполняются через `mise run test:client`. Внешние сетевые запросы, скачивание и дочерние системные процессы должны быть мокированы в тестах.

### 4.1 Тесты подсветки синтаксиса (TextMate Grammar)

| ID | Сценарий | Входные данные | Ожидаемый результат |
| :--- | :--- | :--- | :--- |
| `TEST-SYNTAX-01` | Токенизация ключевых слов BSL (RU) | `Процедура`, `Функция`, `Если`, `Попытка` | Токены имеют область видимости `keyword.control.bsl` / `storage.type.bsl` |
| `TEST-SYNTAX-02` | Токенизация ключевых слов BSL (EN) | `Procedure`, `Function`, `If`, `Try` | Равнозначная токенизация английского синтаксиса |
| `TEST-SYNTAX-03` | Токенизация директив компиляции | `&НаКлиенте`, `&AtServer` | Токены распознаются как аннотации предпроцессора |
| `TEST-SYNTAX-04` | Подсветка языка запросов 1С | `ВЫБРАТЬ ... ИЗ ... ГДЕ ...` | Токены соответствуют `source.1c-query` |

### 4.2 Тесты локации Java, параметров JVM и JAR

| ID | Сценарий | Входные условия | Ожидаемый результат |
| :--- | :--- | :--- | :--- |
| `TEST-LOCATE-01` | Приоритет настройки `javaPath` | Задан валидный путь в конфигурации | Возвращается пользовательский путь |
| `TEST-LOCATE-02` | Поиск по `JAVA_HOME` | Переменная окружения `JAVA_HOME` | Возвращается `<JAVA_HOME>/bin/java` |
| `TEST-LOCATE-03` | Окружение без Java | Java отсутствует в PATH и настройках | Возвращается `undefined` без исключений |
| `TEST-JVM-01` | Формирование аргументов JVM | Настройка `jvmArgs` содержит `-Xmx512m` | Команда запуска содержит все аргументы JVM перед `-jar` |
| `TEST-JAR-01` | Локальный JAR в кэше | Файл JAR уже присутствует в storage | Возвращается путь к существующему файлу |
| `TEST-JAR-02` | Выбор ассета из GitHub Releases | JSON-ответ GitHub API релизов | Находится ассет `bsl-language-server_*.jar` |

### 4.3 Тесты State Machine и контроллера (`LanguageServerController`)

| ID | Сценарий | Входные условия | Ожидаемый результат |
| :--- | :--- | :--- | :--- |
| `TEST-CTRL-01` | Успешный запуск при наличии Java и JAR | Java найдена, JAR доступен | Статус переходит `starting -> running`, возвращается `{ ok: true }` |
| `TEST-CTRL-02` | Ошибка отсутствия Java | Java не найдена в системе | Возвращается `{ ok: false, error: { kind: 'JavaNotFound' } }`, статус `error` |
| `TEST-CTRL-03` | Защита от состояния гонки при старте | Повторный вызов `start()` пока статус `starting` | Возвращается ошибка `{ kind: 'AlreadyStarting' }`, второй процесс не спавнится |
| `TEST-CTRL-04` | Перезапуск сервера (`restart`) | Вызов `controller.restart()` | Остановка предыдущего инстанса и запуск нового |
| `TEST-CTRL-05` | Принудительное завершение по таймауту (Process Guard) | Процесс не отвечает на штатный shutdown за 3с | Срабатывает fallback kill, статус переходит в `stopped` |
| `TEST-CTRL-06` | Отключение через настройки | `languageServer.enabled = false` | Статус `disabled`, фоновые процессы не запускаются |

### 4.4 Тесты сниппетов и локализации (Snippets & Russian Default)

| ID | Сценарий | Входные условия | Ожидаемый результат |
| :--- | :--- | :--- | :--- |
| `TEST-SNIPPET-01` | Валидность и полнота русских сниппетов | Чтение `client/snippets/snippets.json` | Наличие сниппетов для `Если`, `Для каждого`, `Процедура`, `Функция`, корректный JSON |
| `TEST-LANG-01` | Передача флага конфигурации языка | `settings.language = 'ru'` | Формируется файл конфигурации с `"language": "ru"` и аргумент `--configuration <path>` |
| `TEST-LANG-02` | Опциональное переключение на `en` | `settings.language = 'en'` | Файл конфигурации содержит `"language": "en"` |
| `TEST-LANG-03` | Приоритет локального `.bsl-language-server.json` | В корне воркспейса есть `.bsl-language-server.json` | Передаётся аргумент `--configuration` с путём к воркспейсному конфигурационному файлу |
| `TEST-CFG-01` | Русский вариант встроенного языка конфигурации | В `tests/fixtures/xml/Configuration.xml` задан `<ScriptVariant>Russian</ScriptVariant>` | Языковой сервер распознаёт русский `ScriptVariant` и отдаёт контекстные подсказки методов платформы на русском (`Добавить`, `Очистить`, `Количество`) |

---

## 5. Чек-лист реализации TDD (TDD Implementation Steps)

- [x] **Шаг 1 (RED - Types & State Machine Tests):**
  - Создать `client/src/lsp/types.ts` с интерфейсом `ILanguageServerProvider`, типами `Result<T, E>` и `ServerStartError`.
  - Написать падающие тесты `LanguageServerController.spec.ts` (`TEST-CTRL-01` – `TEST-CTRL-06`).
  - Написать падающий тест на JVM параметры `TEST-JVM-01`.
  - Запустить `mise run test:client` и зафиксировать ожидаемые падения.

- [x] **Шаг 2 (GREEN - Implementation of Controller & Provider):**
  - Реализовать контроллер состояний `LanguageServerController` с защитой от гонок.
  - Реализовать `BslJavaLanguageServerProvider` с поддержкой флагов JVM (`-Xmx512m`) и защитой остановки по таймауту.
  - Добавить секцию `1c-studio.languageServer.*` в `client/package.json`.
  - Запустить `mise run test:client` и убедиться, что все тесты позеленели.

- [x] **Шаг 3 (RED - Extension Integration Test):**
  - Обновить `client/src/activation.spec.ts` с проверкой схемы конфигурации и команд.
  - Зафиксировать падение теста до обновления `extension.ts`.

- [x] **Шаг 4 (GREEN - Extension Activation & Decoupling):**
  - В `client/src/extension.ts` заменить ошибочный вызов `server.exe` на запуск `LanguageServerController`.
  - Подключить команду `1c-studio.restartServer` к контроллеру.
  - Реализовать корректный `deactivate()` с вызовом `controller.dispose()`.

- [x] **Шаг 5 (REFACTOR & FORMAT):**
  - Форматирование кода: `mise run format`.
  - Строгий линтинг: `mise run lint`.
  - Проверка сборки бандла расширения: `mise run build:client`.

- [x] **Шаг 6 (QUALITY GATE & AUDIT):**
  - Запустить `mise run test`.
  - Проверить тестовое покрытие: `mise run test:coverage`.
  - Аудит безопасности зависимостей: `mise run audit`.
