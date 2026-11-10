# Реестр спецификаций 1C-Studio (SDD Specs)

В этом каталоге хранятся спецификации фич и архитектурных изменений проекта в соответствии с методологией **Spec-Driven Development (SDD)**.

---

## Принцип разработки

1. **Никакого кода без спеки:** Никакие новые методы LSP, парсеры или команды VS Code не разрабатываются без утвержденного файла `specs/<имя>.md`.
2. **Шаблон спецификации:** Каждая новая фича оформляется строго по [`specs/TEMPLATE.md`](file:///d:/personal/1c-studio/specs/TEMPLATE.md).
3. **Жизненный цикл:**
   * `Draft` — черновик, проработка требований.
   * `In Review` — согласование контрактов и таблицы приёмочных автотестов.
   * `Approved` — утверждено разработчиком, разрешен переход к фазе TDD.
   * `Implemented` — реализация завершена, все автотесты зеленые, пройден `mise run audit`.

---

## Список спецификаций

| Номер / Имя | Название | Статус | Дата | Затрагиваемые компоненты |
| :--- | :--- | :--- | :--- | :--- |
| [`001-initial-lsp-setup.md`](file:///d:/personal/1c-studio/specs/001-initial-lsp-setup.md) | Базовая инфраструктура LSP, кроссплатформенность и окружение тестирования | **Implemented** | 2026-09-04 | Server (Rust), Client (TS), Mise, Testing tools |
| [`002-all-in-one-architecture.md`](file:///d:/personal/1c-studio/specs/002-all-in-one-architecture.md) | Архитектура All-in-One: скрещивание 7 проектов экосистемы 1С (BSL LS + Rust Core + UI Explorer + MCP) | **In Review** | 2026-09-04 | Полная архитектура проекта |
| [`003-bsl-language-support.md`](file:///d:/personal/1c-studio/specs/003-bsl-language-support.md) | Языковая поддержка BSL: вшитая подсветка синтаксиса и интеграция `bsl-language-server` (MVP) | **Implemented** | 2026-09-07 | Client (TS: Syntax, LSP, Controller) |
| [`004-edt-parser-strategies.md`](file:///d:/personal/1c-studio/specs/004-edt-parser-strategies.md) | Прямой парсер проектов 1C:EDT: Паттерны Фабрика и Стратегия (.mdo, .form, .rights) | **Approved** | 2026-09-07 | Server (Rust: Parser, Factory, Strategies) |
| [`005-configuration-tree-and-object-editor.md`](file:///d:/personal/1c-studio/specs/005-configuration-tree-and-object-editor.md) | Дерево конфигурации «как в Конфигураторе» и схемно-управляемое окно объекта с редактированием справочников (ADR 0002) | **Approved** | 2026-11-10 | Server (Rust: metadata index, schema, writer, rpc), Client (TS: tree, webview object editor, pickers), E2E |

---

Отложенный функционал и кандидаты на новые спецификации — в [`BACKLOG.md`](file:///d:/personal/1c-studio/specs/BACKLOG.md).

## Как запустить создание новой спецификации

В чате Antigravity вызовите команду воркфлоу:
```text
/sdd-feature <описание новой функциональности>
```
*Рекомендуемая модель для проектирования спецификации:* **Pro (High)**.
