# Feature Specification: 002-all-in-one-architecture

> **Статус:** In Review  
> **Автор:** Antigravity AI & Пользователь  
> **Дата создания:** 2026-09-04  
> **Связанный issue/дискуссия:** Концепция All-in-One 1C-Studio (EDT Alternative)  
> **Рекомендуемая модель для реализации:** Pro (High) для проектирования ядра, Flash (Medium) для TDD-цикла  

---

## 1. Контекст и цели (Context & Goals)

### 1.1 Проблема
Текущая экосистема инструментов для разработки 1С в современных редакторах (VS Code / Cursor) крайне фрагментирована:
- Разработчику требуется самостоятельно находить и устанавливать 4–6 разрозненных расширений (`vsc-language-1c-bsl`, `vscode-1c-platform-tools`, `vrunner`, пакеты синтаксиса).
- Требуется ручная установка Java, ручное скачивание JAR-файлов `bsl-language-server`, сложная настройка путей и конфигурационных файлов `settings.json`.
- Существующие инструменты для работы с метаданными (например, EDT на базе Eclipse или Java-утилиты вроде `md-sparrow`) работают медленно, потребляют гигабайты оперативной памяти и зависают на реальных тяжелых конфигурациях (ERP, КА, УТ: от 20 000 до 100 000 файлов).

### 1.2 Целевое решение: «1C-Studio — Все включено (Batteries Included)»
Создать монолитное, самодостаточное расширение, объединяющее лучшие возможности проектов сообщества:
1. **От `1c-syntax/1c-syntax` и `vsc-language-1c-bsl`:** Вшитая в бандл грамматика TextMate для BSL и языка запросов 1С (Query). Подсветка и сниппеты работают мгновенно без внешних зависимостей.
2. **От `1c-syntax/bsl-language-server`:** Zero-Config менеджер языкового сервера: автоматический поиск установленной Java, фоновая загрузка и старт `bsl-language-server` с оптимальными настройками по умолчанию.
3. **От `yellow-hammer/md-sparrow` (переосмыслено на Rust):** Сверхбыстрое ядро на Rust (`quick-xml`, `rayon`, `walkdir`) для параллельного парсинга сотен тысяч XML/MDO файлов метаданных за 1–2 секунды с минимальным потреблением RAM (<100 МБ).
4. **От `yellow-hammer/vscode-1c-platform-tools`:** Визуальное интерактивное дерево объектов конфигурации (Configuration Explorer) в сайдбаре VS Code с мгновенной навигацией по модулям и формам.
5. **От `vanessa-opensource/vanessa-runner`:** Встроенные рецепты автоматизации платформы (поиск установленной `1cv8`, сборка/выгрузка конфигурации, запуск клиента и отладки).
6. **От `yellow-hammer/mcp-1c-platform-tools`:** Встроенный MCP-сервер, транслирующий структуру метаданных конфигурации для ИИ-ассистентов (Antigravity, Cursor, Claude).

### 1.3 Критерий готовности (DoD)
- Установка единственного расширения `1C-Studio` обеспечивает полную функциональность без ручной настройки `settings.json`.
- BSL код и язык запросов подсвечиваются «из коробки».
- Дерево метаданных строится через Rust Core менее чем за 3 секунды на типовой конфигурации.
- Все автотесты модулей Rust и TypeScript проходят через `mise run test`.
- Кодовая база валидируется через `mise run lint` и `mise run audit`.

---

## 2. Архитектурный дизайн и контракты (Architecture & Contracts)

### 2.1 Общая схема взаимодействия

```
┌─────────────────────────────────────────────────────────────────────────┐
│                      1C-Studio Client (VS Code / TS)                    │
│                                                                         │
│  [TextMate Syntax]    [Configuration TreeView]    [Platform Automator]  │
│  (Вшитый BSL/Query)   (Интерактивное дерево UI)   (Детектор 1cv8/клиент)│
└──────────────────┬───────────────────┬──────────────────────────────────┘
                   │                   │
                   ▼ (LSP stdio)       ▼ (IPC / JSON-RPC stdio)
      ┌─────────────────────────┐ ┌───────────────────────────────────────┐
      │   bsl-language-server   │ │        1C-Studio Core Engine (Rust)   │
      │  (Java / Авто-запуск)   │ │ ───────────────────────────────────── │
      │ • Диагностика BSL       │ │ • Парсер XML / .mdo (quick-xml)       │
      │ • Автокомплит BSL       │ │ • Параллельный индексатор (rayon)     │
      │ • Стандарты разработки  │ │ • Встроенный Native MCP Server        │
      └─────────────────────────┘ └───────────────────────────────────────┘
```

### 2.2 Модули клиентской части (TypeScript: `client/src/`)
1. **`syntax/`** — вшитые TextMate грамматики (`bsl.tmLanguage.json`, `1c-query.tmLanguage.json`), конфигурация языка (скобки, комментарии, автозакрытие строк).
2. **`lsp/` (`LanguageServerManager`)** — детектор среды (поиск Java 11/17/21), авто-скачивание релиза `bsl-language-server.jar` в кэш расширения, старт процесса через `vscode-languageclient`.
3. **`metadata/` (`MetadataTreeProvider`)** — реализация `vscode.TreeDataProvider`, отображающая структуру метаданных, полученную от Rust-движка.
4. **`platform/` (`PlatformManager`)** — сканер установленных платформ 1С (`1cv8.exe` / `ibcmd` / `1cv8` на Linux), запуск толстого/тонкого клиента в режиме отладки.
5. **`core/` (`CoreProcessClient`)** — легковесный IPC-клиент поверх stdin/stdout для взаимодействия с бинарником Rust-движка.

### 2.3 Модули серверной части (Rust Core: `server/src/`)
1. **`fs/`** — параллельный рекурсивный обход каталогов на `walkdir` + `rayon`.
2. **`parser/`** — потоковый zero-copy парсинг `Configuration.xml` и `.mdo` на `quick-xml`.
3. **`model/`** — структуры дерева конфигурации (Справочники, Документы, Регистры, Перечисления, Общие модули, их реквизиты, табличные части и формы).
4. **`index/`** — быстрый поиск по индексу метаданных (поддержка нечеткого поиска / fuzzy matching).
5. **`mcp/`** — легковесный JSON-RPC обработчик протокола Model Context Protocol для предоставления контекста метаданных внешним ИИ.

### 2.4 Межпроцессный контракт данных (Core Engine IPC DTO)

```rust
// Rust DTO (server/src/model/dto.rs)
use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct ConfigurationMetadataTree {
    pub name: String,
    pub synonym: String,
    pub version: String,
    pub compatibility_mode: String,
    pub common_modules: Vec<MetadataItem>,
    pub catalogs: Vec<MetadataItem>,
    pub documents: Vec<MetadataItem>,
    pub information_registers: Vec<MetadataItem>,
    pub accumulation_registers: Vec<MetadataItem>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct MetadataItem {
    pub uuid: String,
    pub name: String,
    pub synonym: String,
    pub file_path: String,
    pub module_paths: Vec<ModulePathItem>,
    pub children: Vec<MetadataPropertyItem>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct ModulePathItem {
    pub module_type: String, // "ObjectModule", "ManagerModule", "CommonModule"
    pub relative_path: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct MetadataPropertyItem {
    pub name: String,
    pub property_type: String, // "Attribute", "TabularSection", "Form", "Command"
}
```

```typescript
// TypeScript Interfaces (client/src/protocol/metadata.ts)
export interface ConfigurationMetadataTree {
  name: string;
  synonym: string;
  version: string;
  compatibilityMode: string;
  commonModules: MetadataItem[];
  catalogs: MetadataItem[];
  documents: MetadataItem[];
  informationRegisters: MetadataItem[];
  accumulationRegisters: MetadataItem[];
}

export interface MetadataItem {
  uuid: string;
  name: string;
  synonym: string;
  filePath: string;
  modulePaths: ModulePathItem[];
  children: MetadataPropertyItem[];
}

export interface ModulePathItem {
  moduleType: 'ObjectModule' | 'ManagerModule' | 'CommonModule' | 'RecordSetModule';
  relativePath: string;
}

export interface MetadataPropertyItem {
  name: string;
  propertyType: 'Attribute' | 'TabularSection' | 'Form' | 'Command';
}
```

---

## 3. Специфика 1C (1C Domain Specifics)

1. **Форматы хранения конфигурации:**
   - **Формат выгрузки конфигуратора (XML):** Каталог с файлом `Configuration.xml` в корне и вложенными подпапками метаданных (`Catalogs/`, `Documents/`, `CommonModules/`).
   - **Формат проекта 1C:EDT:** Проектная структура со схемой метаданных `src/` и манифестом проекта.
2. **Двухъязычность метаданных:**
   - Имена объектов на русском/английском.
   - Поддержка синонимов с языковыми кодами (`ru`, `en`).
3. **Кодировки и BOM:**
   - Чтение XML и BSL файлов как в чистом UTF-8, так и с сигнатурой UTF-8 BOM (`\uFEFF`).
4. **Платформенные исполняемые файлы:**
   - Windows: `C:\Program Files\1cv8\<версия>\bin\1cv8.exe` и `1cv8c.exe`.
   - Linux: `/opt/1cv8/<версия>/1cv8` и `ibcmd`.

---

## 4. Спецификация автотестов (TDD Acceptance Criteria)

### 4.1 Модульные тесты Rust Core (`mise run test:server`)

| ID | Сценарий | Входные данные | Ожидаемый результат |
| :--- | :--- | :--- | :--- |
| `TEST-CORE-01` | Парсинг `Configuration.xml` | `tests/fixtures/xml/Configuration.xml` | Корректно извлечены `Name`, `Synonym`, списки объектов |
| `TEST-CORE-02` | Парсинг `.mdo` описания объекта | Валидный `.mdo` файл справочника | Извлечены реквизиты, табличные части и формы |
| `TEST-CORE-03` | Устойчивость к UTF-8 BOM | `tests/fixtures/bsl/utf8_bom.bsl` | Файл читается без артефактов парсера |
| `TEST-CORE-04` | Стойкость к поврежденным XML | Невалидный/обрезанный XML | Возврат ошибки `Result::Err` без паники процесса |
| `TEST-CORE-05` | Property-based тест устойчивости (`proptest`) | Случайный сгенерированный поток байт в XML-парсер | Парсер не вызывает `panic!` ни при каких входных данных |

### 4.2 Тесты расширения VS Code (`mise run test:client`)

| ID | Сценарий | Входные данные / Мок | Ожидаемый результат |
| :--- | :--- | :--- | :--- |
| `TEST-CLIENT-01` | Подсветка синтаксиса BSL | Токенизация `Процедура`, `Функция` | Токены распознаются грамматикой BSL |
| `TEST-CLIENT-02` | Подсветка языка запросов 1С | Токенизация `ВЫБРАТЬ ... ИЗ ...` | Токены распознаются грамматикой Query |
| `TEST-CLIENT-03` | Детектор среды Java | Мок `process.env.JAVA_HOME` | Корректно определен путь к бинарнику `java` |
| `TEST-CLIENT-04` | Рендеринг дерева метаданных | Mock-ответ `ConfigurationMetadataTree` | Корректно строятся узлы `TreeItem` в сайдбаре |
| `TEST-CLIENT-05` | Открытие модуля объекта | Клик по узлу «Модуль объекта» | `vscode.window.showTextDocument` открывает целевой `.bsl` |

---

## 5. Чек-лист реализации по этапам (Roadmap Checklist)

### Фаза 1: Вшитая подсветка синтаксиса и базовая языковая поддержка
- [ ] Перенос и адаптация TextMate грамматик синтаксиса BSL и 1C Query из `1c-syntax` в `client/syntaxes/`.
- [ ] Настройка манифеста `package.json` (`contributes.grammars`, `contributes.languages`).
- [ ] Тесты токенизации синтаксиса (`mise run test:client`).

### Фаза 2: Zero-Config менеджер `bsl-language-server`
- [ ] Разработка модуля `JavaRuntimeLocator` (кроссплатформенный поиск Java на Windows и Linux).
- [ ] Разработка модуля `BslServerDownloader` (фоновая проверка/скачивание актуального релиза JAR с GitHub при первом запуске).
- [ ] Запуск LanguageClient с предустановленным набором правил анализа без необходимости создания `bsl-language-server.json`.

### Фаза 3: Движок метаданных на Rust (`server/`)
- [ ] Замена зависимостей `tower-lsp` на `quick-xml`, `rayon`, `walkdir` в `server/Cargo.toml`.
- [ ] Реализация моделей метаданных и потокового парсера XML.
- [ ] Покрытие парсера модульными тестами и `proptest`.
- [ ] Реализация CLI/IPC интерфейса для отдачи дерева метаданных в формате JSON.

### Фаза 4: UI Дерево метаданных в VS Code
- [ ] Реализация `MetadataTreeDataProvider` в клиенте.
- [ ] Набор иконок для объектов 1С (Справочники, Документы, Регистры, Модули, Формы).
- [ ] Команды быстрого перехода к модулям объекта/менеджера.
- [ ] Команда быстрого нечеткого поиска объектов метаданных (QuickPick).

### Фаза 5: Инструменты платформы 1С и автоматизация
- [ ] Детектор установленных платформ 1С:Предприятие 8.3.
- [ ] Команды запуска клиента в режиме отладки и запуска конфигуратора.
- [ ] Встроенные сценарии выгрузки/загрузки конфигурации (по рецептам `vrunner`).

### Фаза 6: Встроенный Native MCP Server для ИИ
- [ ] Реализация MCP-интерфейса в Rust Core или TypeScript для чтения метаданных и навигации.
- [ ] Тестирование взаимодействия с ИИ-агентами Antigravity / Cursor.
