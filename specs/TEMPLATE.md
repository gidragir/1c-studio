# Feature Specification: [Название фичи]

> **Статус:** [Draft | In Review | Approved | Implemented]  
> **Автор:** [Имя / AI]  
> **Дата создания:** [YYYY-MM-DD]  
> **Связанный issue/PR:** [Ссылка]  
> **Рекомендуемая модель для реализации:** [Flash (Medium) | Flash (High) | Pro (Low) | Pro (High)]  

---

## 1. Контекст и цели (Context & Goals)
Краткое описание решаемой проблемы и целевого поведения:
- **Проблема:** Какое поведение сейчас отсутствует или работает некорректно?
- **Целевое решение:** Что именно добавляется на клиенте и/или сервере?
- **Критерий готовности (DoD):**
  - Все автотесты из раздела 4 проходят через `mise run test`.
  - Покрытие проверено через `mise run test:coverage`.
  - Полный пайплайн качества проходит через `mise run audit` и `mise run lint`.

---

## 2. Архитектурный дизайн и контракты (Architecture & Contracts)

### 2.1 Точки интеграции
- [ ] **Rust Backend:** Модули парсера, AST, кэши, обработчики LSP (`server/src/...`).
- [ ] **VS Code Extension Client:** Команды, UI, провайдеры (`client/src/...`).
- [ ] **Межпроцессное взаимодействие (LSP JSON-RPC):** Кастомный метод или стандартный метод LSP 3.17.

### 2.2 Контракт данных (API / DTO)
```rust
// Rust DTO (server/src/...)
#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct FeatureDto {
    pub id: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub detail: Option<String>,
}
```

```typescript
// TypeScript DTO (client/src/protocol/...)
export interface FeatureDto {
  id: string;
  detail?: string;
}
```

---

## 3. Специфика 1C (1C Domain Specifics)
- **Синтаксис:** Двухъязычный (русский / английский: `Процедура` / `Procedure`, `Истина` / `True`).
- **Идентификаторы:** Регистронезависимость (сравнение в lowercase).
- **Кодировки и BOM:** Корректная обработка UTF-8 с сигнатурой BOM (`\uFEFF`) и без.
- **Тестовые фикстуры:** Ссылка на файлы из `tests/fixtures/` (например, `tests/fixtures/bsl/sample_ru.bsl`).

---

## 4. Спецификация автотестов (TDD Acceptance Criteria)

> [!IMPORTANT]
> Написание кода реализации **ЗАПРЕЩЕНО** до создания падающих автотестов по этим сценариям.

### 4.1 Модульные тесты Rust (Unit & Parser Tests: `mise run test:server`)

| ID | Сценарий | Входные данные | Ожидаемый результат |
| :--- | :--- | :--- | :--- |
| `TEST-RS-01` | Happy Path | Стандартный BSL-код | Ожидаемый AST-узел / результат |
| `TEST-RS-02` | Двухъязычность (EN) | Английские ключевые слова | Идентичное поведение |
| `TEST-RS-03` | Граничный случай (Edge case) | Незакрытая конструкция / битый ввод | Диагностика ошибки без паники |

### 4.2 Property-Based тесты Rust (`proptest`)
* **Инвариант:** Проверка, что парсер/обработчик не вызывает `panic!` при подаче произвольной сгенерированной строки.

### 4.3 Тесты клиента (Vitest: `mise run test:client`)

| ID | Сценарий | Запрос / Действие | Ожидаемый результат |
| :--- | :--- | :--- | :--- |
| `TEST-LSP-01` | Обработка ответа сервера | Mock ответ сервера | Корректный рендеринг / состояние |
| `TEST-LSP-02` | Граничный случай | Сервер вернул ошибку | Понятное уведомление пользователю |

---

## 5. Чек-лист реализации TDD (TDD Implementation Steps)

- [ ] **Шаг 1 (RED - Server):** Написать падающие модульные тесты в Rust (`tests/` или `#[cfg(test)]`). Запустить `mise run test:server` и зафиксировать ожидаемое падение.
- [ ] **Шаг 2 (GREEN - Server):** Написать минимальный код на Rust до прохождения тестов.
- [ ] **Шаг 3 (RED - Client):** Написать клиентские тесты в `client/src/**/*.test.ts`. Запустить `mise run test:client` и зафиксировать падение.
- [ ] **Шаг 4 (GREEN - Client):** Реализовать клиентскую часть.
- [ ] **Шаг 5 (REFACTOR):** Очистка кода, форматирование (`mise run format`) и линтинг (`mise run lint`).
- [ ] **Шаг 6 (QUALITY GATE):** Проверка покрытия (`mise run test:coverage`) и аудит безопасности (`mise run audit`).
