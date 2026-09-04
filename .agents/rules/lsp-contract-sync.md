# Rule: LSP Contract Synchronization Workflow

Этот регламент регулирует разработку и изменение межпроцессного взаимодействия между Rust Language Server (`server/`) и VS Code клиентом (`client/`).

---

## Принципы взаимодействия
1. Сервер на Rust и клиент на TypeScript общаются по протоколу **Language Server Protocol (JSON-RPC 2.0)** через `tower-lsp` и `vscode-languageclient`.
2. Любые нестандартные команды (custom notifications / requests) должны иметь строгие схемы данных.

## Чек-лист синхронизации контрактов

### 1. Определение структур данных
- **Rust (`server/`):**
  - Структуры помечаются `#[derive(Debug, Clone, Serialize, Deserialize)]`.
  - Поля именуются в `camelCase` для совместимости с JS (`#[serde(rename_all = "camelCase")]`).
  - Опциональные поля сериализуются с `#[serde(skip_serializing_if = "Option::is_none")]`.
- **TypeScript (`client/`):**
  - Создаются парные `interface` или `type` в `client/src/protocol/` или соответствующих модулях.
  - Поля типов должны строго соответствовать Rust-структурам.

### 2. Тестирование контракта
- В Rust пишется serde-тест на корректность сериализации и десериализации тестового JSON.
- На клиенте проверяется парсинг ответа через Vitest.
