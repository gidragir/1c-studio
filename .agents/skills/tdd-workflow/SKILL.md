---
name: tdd-workflow
description: >-
  Use this skill when implementing any feature, bugfix, or refactoring in 1C-Studio.
  Enforces the Test-Driven Development (TDD) cycle (Red -> Green -> Refactor) using Rust
  cargo test and TypeScript pnpm test, executed exclusively through mise tasks.
---

# Test-Driven Development (TDD) Workflow for 1C-Studio

Этот скилл определяет порядок реализации задач по принципу **TDD (Red -> Green -> Refactor)** на основе утверждённой спецификации из `specs/`.

---

## 3 Закона TDD в 1C-Studio

1. Нельзя писать продуктовый код, пока не написан падающий автотест, требующий этого кода.
2. Нельзя писать автотеста больше, чем достаточно для падения (ошибки компиляции тоже считаются падением).
3. Нельзя писать продуктового кода больше, чем необходимо для прохождения упавшего автотеста.

---

## Пошаговый алгоритм работы

### Фаза 1: RED (Красный)
1. Откройте соответствующую спецификацию в `specs/<feature-name>.md`.
2. Выберите следующий тестовый сценарий (например, `TEST-RS-01`).
3. Создайте тест:
   - **Для Rust:** в `crates/<crate>/tests/` или в модуле `#[cfg(test)] mod tests`.
   - **Для TypeScript:** в `client/src/test/suite/`.
4. Запустите тесты через `mise`:
   ```bash
   mise run test:server   # для Rust
   mise run test:client   # для VS Code расширения
   ```
5. **Проверка:** убедитесь, что тест **падает именно по ожидаемой причине** (assertion failure или отсутствие функции/типа), а не из-за сторонней ошибки окружения.

---

### Фаза 2: GREEN (Зелёный)
1. Напишите **минимально необходимый** продуктовый код, чтобы упавший тест прошёл.
2. Не пытайтесь сразу реализовать всю будущую логику или усложнять архитектуру.
3. Повторно запустите тест:
   ```bash
   mise run test:server
   # или
   mise run test:client
   ```
4. **Проверка:** все тесты (включая ранее написанные) должны стать зелёными!

---

### Фаза 3: REFACTOR (Рефакторинг)
1. Улучшите написанный код:
   - Избавьтесь от дублирования.
   - Улучшите имена переменных и типов.
   - Оптимизируйте аллокации в Rust (используйте `&str`, `Cow`, `Arena` при парсинге).
2. Запустите линтеры и форматтеры:
   ```bash
   mise run lint     # cargo clippy + pnpm lint
   mise run format   # cargo fmt + pnpm format
   ```
3. Убедитесь, что после рефакторинга все тесты по-прежнему зелёные:
   ```bash
   mise run test
   ```

---

## Справочник команд mise для TDD

| Действие | Команда |
| :--- | :--- |
| Запуск конкретного теста Rust | `mise exec -- cargo test <test_name>` |
| Запуск конкретного теста с выводом stdout | `mise exec -- cargo test <test_name> -- --nocapture` |
| Постоянный вотчинг тестов Rust | `mise exec -- cargo watch -x test` |
| Все тесты проекта | `mise run test` |
| Проверка линтером Rust (clippy) | `mise run lint:server` |
