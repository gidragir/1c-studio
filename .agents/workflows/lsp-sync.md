# Workflow: Синхронизация LSP контракта (Rust <-> TypeScript)

## Описание
Синхронизация схем данных DTO, запросов и уведомлений между Rust сервером и VS Code расширением.

## Шаги выполнения

1. **Определение структур данных в Rust (`server/`):**
   - Добавь структуры DTO с атрибутами:
     ```rust
     #[derive(Debug, Clone, Serialize, Deserialize)]
     #[serde(rename_all = "camelCase")]
     ```
   - Напиши serde unit-тест на валидацию JSON сериализации/десериализации.

2. **Определение типов в TypeScript (`client/`):**
   - Создай парные интерфейсы TypeScript в `client/src/protocol/`.
   - Проверь соответствие типов и опциональных полей (`undefined` / `Option`).

3. **Верификация через тесты:**
   - Запусти `mise run test:server` и `mise run test:client`.
