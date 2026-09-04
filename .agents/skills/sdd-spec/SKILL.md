---
name: sdd-spec
description: >-
  Use this skill whenever authoring, reviewing, or breaking down a new feature or architectural change.
  Enforces Spec-Driven Development (SDD) where every specification MUST define strict acceptance auto-tests
  before any production code is written.
---

# Spec-Driven Development (SDD) Workflow for 1C-Studio

Этот скилл регламентирует процесс разработки через спецификации (SDD).
**Главное правило:** ни строчки продуктового кода без спецификации, содержащей сценарии автотестов!

---

## Процесс работы по SDD

### 1. Создание файла спецификации
1. Скопируйте шаблон [specs/TEMPLATE.md](file:///d:/personal/1c-studio/specs/TEMPLATE.md) в `specs/<feature-name>.md`.
2. Задайте понятное имя фичи (например, `specs/bsl-lexer.md`, `specs/metadata-reader.md`, `specs/goto-definition.md`).

### 2. Обязательные разделы спецификации

Спецификация должна содержать 5 ключевых блоков:
1. **Context & Goals:**
   - Какую проблему разработчика 1С решает фича?
   - Четкие границы (In Scope / Out of Scope).

2. **Architecture & Contracts:**
   - Где выполняется логика: Rust Server (LSP), TypeScript Client или межпроцессный RPC?
   - Контракты данных: структуры DTO, типы сообщений LSP, сигнатуры публичных функций.

3. **1C Domain Specifics:**
   - Особенности синтаксиса (русский / английский).
   - Структура файлов 1С (выгрузка иерархии метаданных, пути к модулям `Ext/ObjectModule.bsl` и т.п.).

4. **Test Specification (TDD Acceptance Criteria) — ОБЯЗАТЕЛЬНО:**
   - Таблица модульных тестов Rust (`cargo test`) с ID `TEST-RS-XX`.
   - Таблица интеграционных тестов LSP/Client (`pnpm test`) с ID `TEST-LSP-XX`.
   - Для каждого теста указать:
     - **Сценарий** (что проверяем)
     - **Входные данные** (конкретный BSL-код / XML-фрагмент / JSON-RPC запрос)
     - **Ожидаемый результат** (AST, ответ LSP, диагностика)
     - **Граничные случаи** (Edge Cases: пустой файл, синтаксическая ошибка, спецсимволы, кириллица)

5. **Implementation Checklist:**
   - Пошаговые задачи в формате Red -> Green -> Refactor.

### 3. Валидация спецификации перед стартом кодинга
Перед переходом к фазе TDD убедитесь:
- [ ] Все ли граничные случаи (битые файлы, синтаксические ошибки) покрыты тестами?
- [ ] Указаны ли команды запуска тестов (`mise run test:server`, `mise run test:client`)?
- [ ] Согласован ли контракт данных между клиентом и бэкендом?
