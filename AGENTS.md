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

---

## 2. Структура спецификации фичи (`specs/`)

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

## 3. Доступные AI-скиллы (`.agents/skills/`)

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

## 4. Рабочие процессы и правила (`.agents/rules/`)

Для автоматического следования стандартам настроены правила:
- [`sdd-workflow.md`](file:///.agents/rules/sdd-workflow.md) — регламент создания и утверждения спецификаций до написания кода.
- [`tdd-workflow.md`](file:///.agents/rules/tdd-workflow.md) — трехфазный цикл RED -> GREEN -> REFACTOR через `mise`.
- [`lsp-contract-sync.md`](file:///.agents/rules/lsp-contract-sync.md) — синхронизация типов и контрактов данных Rust ⇄ TypeScript.
- [`pre-commit-gate.md`](file:///.agents/rules/pre-commit-gate.md) — проверка готовности изменений (`format`, `lint`, `test`, `build`).

---

## 5. Интеграция с внешними инструментами (MCP)

Конфигурация серверов MCP расположена в [`.agents/mcp_config.json`](file:///.agents/mcp_config.json) (`fetch` для чтения актуальной LSP/VS Code документации, `memory` для долговременного графа контекста).

