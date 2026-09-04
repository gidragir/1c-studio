# Feature Specification: 001-initial-lsp-setup

> **Статус:** Implemented  
> **Автор:** Antigravity AI  
> **Дата создания:** 2026-09-04  
> **Дата актуализации:** 2026-09-04  

---

## 1. Контекст и цели (Context & Goals)
Базовая инфраструктура для расширения VS Code и высокопроизводительного Rust Language Server.
- **Проблема:** Необходим двунаправленный надежный канал связи между расширением VS Code и бэкендом на Rust, работающий кроссплатформенно (Windows и Linux CachyOS).
- **Целевое решение:** 
  - Развернуть Language Server по протоколу LSP (через `tower-lsp`), запускаемый расширением по `stdio`, с обработкой инициализации и регистрацией языка `bsl`.
  - Обеспечить надежное разрешение путей бинарника (`resolveServerBinary`) с автоматическим предложением сборки через `mise`.
  - Настроить кроссплатформенное окружение через `mise.toml` и `mise.local.toml`.
  - Подготовить инструменты тестирования (`vitest`, `@vitest/coverage-v8`, `proptest`).
- **Критерий готовности (DoD):**
  - Клиент расширения компилируется через `mise run build:client`.
  - Все тесты сервера и клиента проходят через `mise run test`.
  - Сборка и линтинг проходят без ошибок (`mise run lint`, `mise run audit`).

---

## 2. Архитектурный дизайн и контракты (Architecture & Contracts)

### 2.1 Точки интеграции
- **Клиент:** `client/src/extension.ts` использует `vscode-languageclient/node`.
- **Сервер:** `server/src/main.rs` использует `tower-lsp` поверх `tokio::io::stdin()` / `stdout()`.
- **Транспорт:** `stdio` (JSON-RPC 2.0).
- **Поиск бинарника:** Функция `resolveServerBinary()` проверяет `SERVER_PATH`, настройки VS Code, стандартные каталоги `target/{debug,release}` и каталоги с target-triple.

### 2.2 Capabilities сервера
- `text_document_sync`: `INCREMENTAL`
- `completion_provider`: триггеры `.` и `&`

---

## 3. Специфика 1C (1C Domain Specifics)
- Языковые идентификаторы VS Code: `bsl`, `os`.
- Ассоциация расширений файлов: `.bsl`, `.os`, `.mdo` (XML), `Configuration.xml` (XML).
- Фикстуры тестов в `tests/fixtures/`:
  - `tests/fixtures/bsl/sample_ru.bsl` (русский синтаксис)
  - `tests/fixtures/bsl/sample_en.bsl` (английский синтаксис)
  - `tests/fixtures/bsl/utf8_bom.bsl` (модуль с кодировкой UTF-8 BOM)
  - `tests/fixtures/xml/Configuration.xml` (выгрузка метаданных)

---

## 4. Спецификация автотестов (TDD Acceptance Criteria)

### 4.1 Модульные тесты Rust (`cargo test` / `mise run test:server`)

| ID | Сценарий | Входные данные | Ожидаемый результат | Статус |
| :--- | :--- | :--- | :--- | :--- |
| `TEST-RS-01` | Метаданные версии бэкенда | Проверка `CARGO_PKG_VERSION` | Версия равна `"0.1.0"` | ✅ Пройден |
| `TEST-RS-02` | Property-based тестирование | `proptest` входные строки | Сервер и зависимости валидны | ✅ Пройден |

### 4.2 Тесты расширения VS Code (`pnpm test` / `mise run test:client`)

| ID | Сценарий | Проверка | Ожидаемый результат | Статус |
| :--- | :--- | :--- | :--- | :--- |
| `TEST-LSP-01` | Валидация пакета | Проверка языковых id в тестах | Присутствуют `bsl`, `os` | ✅ Пройден |
| `TEST-LSP-02` | Команда перезапуска | Регистрация команды `1c-studio.restartServer` | Команда зарегистрирована | ✅ Пройден |
| `TEST-LSP-03` | Покрытие тестами | `mise run test:coverage` | V8 Coverage успешно собирает отчет | ✅ Пройден |

---

## 5. Чек-лист реализации TDD (TDD Implementation Steps)

- [x] Создан каркас клиента в `client/` на TypeScript с `esbuild.ts` и `tsx`.
- [x] Создан каркас сервера в `server/` на `Rust edition 2024` с `tower-lsp`.
- [x] Внедрен `Biome` (форматирование + строгий линтинг).
- [x] Настроена кроссплатформенность (`mise.toml`, `mise.local.example.toml`, убран жесткий таргет из `.cargo/config.toml`).
- [x] Внедрена функция `resolveServerBinary` с уведомлением о необходимости сборки сервера.
- [x] Добавлены тестовые фикстуры 1С в `tests/fixtures/`.
- [x] Добавлены инструменты качества: `@vitest/coverage-v8`, `proptest`.
- [x] Пройден полный цикл проверки качества:
  - `mise run format` — OK
  - `mise run lint` — OK
  - `mise run test` — OK
  - `mise run test:coverage` — OK
  - `mise run audit` — OK
  - `mise run build` — OK
