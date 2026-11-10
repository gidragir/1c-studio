# Feature Specification: 004 - EDT Direct Parser (Factory & Strategies)

> **Статус:** Approved (Draft updated after architectural review)  
> **Автор:** AI (Pair Programming)  
> **Дата создания:** 2026-09-07  
> **Связанный ADR:** [docs/adr/0001-edt-direct-mdo-parsing-and-config-strategy.md](file:///d:/personal/1c-studio/docs/adr/0001-edt-direct-mdo-parsing-and-config-strategy.md)  
> **Методология:** SDD + TDD  
> **Стек:** Rust (quick-xml, rayon, tokio, serde, proptest), TypeScript (VS Code Extension)  
> **Примечание (2026-11-10):** фабрика и MDO-стратегии реализуются в рамках [spec 005](file:///d:/personal/1c-studio/specs/005-configuration-tree-and-object-editor.md) (там же заменяются DTO `MetadataItem`/`ConfigurationMetadataTree`); `FormStrategy`, `RightsStrategy` и тесты `TEST-EDT-05/06` отложены до спецификаций конструктора форм и прав.  

---

## 1. Контекст и цели (Context & Goals)

### 1.1 Проблема
Исторический подход требовал запуска `1cedtcli export` для конвертации проектов 1C:EDT в промежуточный формат выгрузки Конфигуратора (XML). На реальных базах (ERP, КА, УХ, содержащих 17 000+ MDO и BSL файлов) этот процесс:
- Длится от 10 до 60 минут при каждом открытии или после `git pull`.
- Потребляет гигабайты ОЗУ (тяжелый JVM Eclipse).
- Блокирует работу разработчика в VS Code.

### 1.2 Целевое решение
Реализация высокопроизводительного, прямого потокового парсера файлов 1C:EDT на **Rust** с использованием паттернов **Фабрика (Factory)** и **Стратегия (Strategy)**:
1. **`EdtParserFactory`** — анализирует путь к файлу и его расширение, возвращая соответствующую стратегию разбора без лишних аллокаций.
2. **Стратегии разбора:**
   - `MdoConfigurationStrategy` — парсинг корневого `Configuration.mdo` (основная конфигурация или CFE-расширение: имя, синоним, признак расширения, префиксы, режим совместимости, состав объектов).
   - `MdoObjectStrategy` — парсинг метаданных объектов (`*.mdo`: справочники, документы, регистры, их реквизиты, табличные части, формы, модули).
   - `FormStrategy` — парсинг структуры элементов управляемых форм (`*.form`: иерархия полей ввода, групп, таблиц, кнопок).
   - `RightsStrategy` — парсинг матриц прав ролей (`*.rights`: имя роли, права по объектам метаданных).
   - `PassThroughStrategy` — быстрая регистрация статических ресурсов (`mxlx`, `png`, `zip`, `bin`) без парсинга внутреннего содержимого.
3. **Параллельный конвейер индексации:**
   - Потоковый параллельный разбор через **Rayon** (`par_iter`) внутри задачи `tokio::task::spawn_blocking` для исключения блокировки асинхронного runtime Tokio (LSP / JSON-RPC).
   - Кооперативная отмена через атомарный флаг `Arc<AtomicBool>`.
4. Интеграция структуры в существующий in-memory индекс `MetadataIndex`.

### 1.3 Критерии приемки (DoD)
- [ ] Все модульные и интеграционные автотесты парсера проходят через `mise run test:server`.
- [ ] Интеграционный бенчмарк парсинга фикстуры минимального EDT-проекта (`tests/fixtures/edt/simple_project`) выполняется быстрее 50 миллисекунд.
- [ ] Парсер устойчив к UTF-8 BOM, невалидному XML, неизвестным тегам новых версий EDT (возврат `Result::Err`, никаких `panic!`).
- [ ] Функция `server::fs::scan_configuration_directory` обновлена и корректно обнаруживает файлы `.form` и `.rights`.
- [ ] Все проверки качества проходят (`mise run lint`, `mise run format`, `mise run audit`).

---

## 2. Архитектурный дизайн и контракты (Architecture & Contracts)

### 2.1 Точки интеграции и структура модулей
- **Rust Backend (`server/`):**
  - `server/src/fs/mod.rs` — расширение фильтра сканирования (`xml`, `mdo`, `bsl`, `form`, `rights`).
  - `server/src/parser/edt/mod.rs` — точка входа подсистемы EDT-парсера, DTO и enum артефактов.
  - `server/src/parser/edt/strategy.rs` — трейт `EdtParserStrategy` и перечисление стратегий `EdtStrategy` (статическая диспетчеризация без аллокаций в куче).
  - `server/src/parser/edt/factory.rs` — `EdtParserFactory`.
  - `server/src/parser/edt/mdo_config.rs` — реализация `MdoConfigurationStrategy`.
  - `server/src/parser/edt/mdo_object.rs` — реализация `MdoObjectStrategy`.
  - `server/src/parser/edt/form.rs` — реализация `FormStrategy`.
  - `server/src/parser/edt/rights.rs` — реализация `RightsStrategy`.
  - `server/src/parser/edt/pipeline.rs` — параллельный конвейер обработки файлов через Rayon с поддержкой отмены.
- **Модель данных (`server/src/model/dto.rs`):**
  - Использование существующих структур `MetadataItem`, `ModulePathItem`, `MetadataPropertyItem`.

### 2.2 Контракты данных (Rust DTO & Types)

```rust
// server/src/parser/edt/mod.rs
use std::collections::HashMap;
use std::path::Path;
use serde::{Deserialize, Serialize};
use crate::model::MetadataItem;
use crate::parser::ParserError;

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum EdtArtifactType {
    ConfigurationRoot,
    MetadataObject(String), // "Catalogs", "Documents", "CommonModules", etc.
    ManagedForm,
    RoleRights,
    ResourceFile,
    Unknown,
}

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq, Eq)]
#[serde(rename_all = "camelCase")]
pub struct EdtConfigurationInfo {
    pub name: String,
    pub synonym: String,
    pub is_extension: bool,
    pub prefix: Option<String>,
    pub compatibility_mode: Option<String>,
    pub objects: Vec<String>, // e.g. "Catalogs.Товары", "Documents.Заказ"
}

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq, Eq)]
#[serde(rename_all = "camelCase")]
pub struct EdtFormElement {
    pub name: String,
    pub title: Option<String>,
    pub element_type: String, // "InputField", "Button", "FormGroup", "Table", etc.
    pub children: Vec<EdtFormElement>,
}

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq, Eq)]
#[serde(rename_all = "camelCase")]
pub struct EdtRightsInfo {
    pub role_name: String,
    pub object_rights: HashMap<String, Vec<String>>, // "Document.Заказ" -> ["Read", "Insert", "Update"]
}

/// Результат разбора произвольного артефакта EDT
#[derive(Debug, Clone, PartialEq, Eq)]
pub enum EdtParsedArtifact {
    Configuration(EdtConfigurationInfo),
    MetadataObject(MetadataItem),
    Form(EdtFormElement),
    Rights(EdtRightsInfo),
    PassThrough,
}

/// Синхронный трейт стратегии разбора (CPU-bound)
pub trait EdtParserStrategy: Send + Sync {
    fn parse(&self, path: &Path, content: &[u8]) -> Result<EdtParsedArtifact, ParserError>;
}

/// Статическая диспетчеризация стратегий (zero heap allocation per file)
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum EdtStrategy {
    MdoConfiguration,
    MdoObject,
    Form,
    Rights,
    PassThrough,
}

impl EdtStrategy {
    pub fn parse(&self, path: &Path, content: &[u8]) -> Result<EdtParsedArtifact, ParserError> {
        match self {
            Self::MdoConfiguration => mdo_config::MdoConfigurationStrategy.parse(path, content),
            Self::MdoObject => mdo_object::MdoObjectStrategy.parse(path, content),
            Self::Form => form::FormStrategy.parse(path, content),
            Self::Rights => rights::RightsStrategy.parse(path, content),
            Self::PassThrough => Ok(EdtParsedArtifact::PassThrough),
        }
    }
}
```

### 2.3 Модель многопоточности и асинхронности (Tokio + Rayon)

- **Проблема блокировки:** Разбор 34 000+ XML/XMI файлов является чистой процессорной операцией (CPU-bound). Выполнение этого цикла внутри воркера Tokio заблокирует обработку LSP-запросов (автодополнение, навигация, валидация).
- **Решение:**
  - Общий фасад индексации вызывается через `tokio::task::spawn_blocking`.
  - Внутри задачи фонового потока используется `rayon::iter::ParallelIterator`:
    ```rust
    pub fn parse_edt_project_parallel(
        files: &[PathBuf],
        cancel_token: &std::sync::atomic::AtomicBool,
    ) -> Result<Vec<EdtParsedArtifact>, ParserError> {
        use rayon::prelude::*;
        files
            .par_iter()
            .map(|path| {
                if cancel_token.load(std::sync::atomic::Ordering::Relaxed) {
                    return Err(ParserError::InvalidFormat("Operation cancelled".into()));
                }
                let content = std::fs::read(path).map_err(|e| ParserError::Io(e.to_string()))?;
                let strategy = EdtParserFactory::resolve_strategy(path);
                strategy.parse(path, &content)
            })
            .collect()
    }
    ```
  - Парсинг контента выполняется строго синхронно над `&[u8]`, что устраняет оверхед асинхронных фьючерсов и аллокаций.

---

## 3. Специфика 1C:EDT (1C Domain Specifics)

1. **Формат XMI 2.0 / EMF:**
   - Корневой тег содержит пространства имён XML:
     `xmlns:xmi="http://www.omg.org/XMI"`
     `xmlns:mdclass="http://g5.1c.ru/v8/dt/metadata/mdclass"`
   - Свойства объектов в EDT могут храниться как в XML-атрибутах корневого тега (`name="Товары" uuid="..."`), так и во вложенных тегах (`<name>Товары</name>`). Парсер обязан проверять атрибуты перед переходом к чтению дочерних тегов.
2. **Расширения конфигурации (CFE):**
   - Расширение определяется по наличию тегов `<objectBelonging>` или `<namePrefix>` в `Configuration.mdo`.
3. **Структура каталогов проекта EDT:**
   - `src/Configuration/Configuration.mdo` — корень конфигурации/расширения.
   - `src/Catalogs/<Имя>/<Имя>.mdo` — описание справочника.
   - `src/Catalogs/<Имя>/Forms/<ИмяФормы>/<ИмяФормы>.form` — описание формы.
   - `src/Roles/<Имя>/Rights.rights` — матрица прав роли.
   - `src/CommonModules/<Имя>/Module.bsl` — код общего модуля.
4. **Кодировки и BOM:**
   - Все файлы EDT — UTF-8. Допустим UTF-8 BOM (`\xEF\xBB\xBF`), перед передачей в `quick_xml::Reader` обязателен вызов `strip_bom()`.

---

## 4. Спецификация автотестов (TDD Acceptance Criteria)

> [!IMPORTANT]
> Написание кода реализации **СТРОГО ЗАПРЕЩЕНО** до создания падающих автотестов по приведенным ниже сценариям.

### 4.1 Модульные тесты Rust Core (`mise run test:server`)

| ID | Сценарий | Входные данные (XML/XMI фрагмент или путь) | Ожидаемый результат |
| :--- | :--- | :--- | :--- |
| `TEST-EDT-01` | Определение стратегии через `EdtParserFactory` | Пути: `src/Configuration/Configuration.mdo`, `src/Catalogs/Товары/Товары.mdo`, `src/Catalogs/Товары/Forms/Форма.form`, `src/Roles/Админ/Rights.rights`, `src/CommonPictures/Pic.png` | `EdtStrategy::MdoConfiguration`, `EdtStrategy::MdoObject`, `EdtStrategy::Form`, `EdtStrategy::Rights`, `EdtStrategy::PassThrough` |
| `TEST-EDT-02` | Парсинг корневого `Configuration.mdo` (Основная конфигурация) | ```xml<mdclass:Configuration xmlns:mdclass="http://g5.1c.ru/v8/dt/metadata/mdclass" uuid="cfg-uuid" name="ТестоваяКонфигурация"><synonym><key>ru</key><value>Тестовая Конфигурация</value></synonym><compatibilityMode>Version8_3_24</compatibilityMode><configurationExtensionCompatibilityMode>Version8_3_24</configurationExtensionCompatibilityMode></mdclass:Configuration>``` | `EdtConfigurationInfo { name: "ТестоваяКонфигурация", synonym: "Тестовая Конфигурация", is_extension: false, prefix: None, compatibility_mode: Some("Version8_3_24"), objects: vec![] }` |
| `TEST-EDT-03` | Парсинг корневого `Configuration.mdo` (CFE-расширение) | ```xml<mdclass:Configuration xmlns:mdclass="http://g5.1c.ru/v8/dt/metadata/mdclass" uuid="ext-uuid" name="Расширение1"><namePrefix>расш1_</namePrefix><objectBelonging>Adopted</objectBelonging></mdclass:Configuration>``` | `EdtConfigurationInfo { name: "Расширение1", synonym: "", is_extension: true, prefix: Some("расш1_"), compatibility_mode: None, objects: vec![] }` |
| `TEST-EDT-04` | Парсинг объекта `Товары.mdo` | ```xml<mdclass:Catalog xmlns:mdclass="http://g5.1c.ru/v8/dt/metadata/mdclass" uuid="cat-1" name="Товары"><synonym><key>ru</key><value>Товары</value></synonym><attributes uuid="attr-1"><name>Артикул</name></attributes><tabularSections uuid="ts-1"><name>Состав</name></tabularSections><forms>ФормаЭлемента</forms></mdclass:Catalog>``` | `MetadataItem { name: "Товары", synonym: "Товары", children: [MetadataPropertyItem { name: "Артикул", property_type: "Attribute" }, MetadataPropertyItem { name: "Состав", property_type: "TabularSection" }, MetadataPropertyItem { name: "ФормаЭлемента", property_type: "Form" }] }` |
| `TEST-EDT-05` | Парсинг управляемой формы `Форма.form` | ```xml<form:Form xmlns:form="http://g5.1c.ru/v8/dt/form"><items xsi:type="form:FormGroup" name="ГруппаШапка"><items xsi:type="form:FormField" name="Наименование"/></items><items xsi:type="form:Button" name="КнопкаОК"/></form:Form>``` | `EdtFormElement` с именем корня формы, содержащее дочерние элементы: группу `ГруппаШапка` (внутри которой поле `Наименование`) и кнопку `КнопкаОК` |
| `TEST-EDT-06` | Парсинг матрицы прав `Rights.rights` | ```xml<Rights xmlns="http://v8.1c.ru/8.2/roles" xmlns:xs="http://www.w3.org/2001/XMLSchema"><setForNewObjects>false</setForNewObjects><object><name>Catalog.Товары</name><right><name>Read</name><value>true</value></right><right><name>Insert</name><value>true</value></right></object></Rights>``` | `EdtRightsInfo` с правами для `"Catalog.Товары"`: `["Read", "Insert"]` |
| `TEST-EDT-07` | Устойчивость к поврежденному XML / пустому файлу | Пустой срез `b""` или незакрытый тег `<mdclass:Catalog><name>` | `Result::Err(ParserError::Xml(_))` или `Result::Err(ParserError::InvalidFormat(_))` без `panic!` |
| `TEST-EDT-08` | Корректная обработка UTF-8 BOM | `\xEF\xBB\xBF<mdclass:Configuration name="BOMConfig"/>` | Успешный парсинг без ошибки "Invalid start byte" |
| `TEST-EDT-09` | Игнорирование неизвестных XML-тегов (Forward Compatibility) | Валидный XML с добавленными нестандартными тегами: `<unknownExtensionTag>Value</unknownExtensionTag>` | Парсер успешно извлекает известные поля, игнорируя неизвестные теги |
| `TEST-EDT-10` | Сканирование каталога конфигурации с учетом `.form` и `.rights` | Директория с файлами `.xml`, `.mdo`, `.bsl`, `.form`, `.rights`, `.txt` | `scan_configuration_directory` возвращает все файлы, кроме `.txt` |

### 4.2 Property-Based тесты (`proptest`)
- `TEST-EDT-PROP-01`:
  - Генерация произвольных векторов байт (`prop::collection::vec(any::<u8>(), 0..8192)`).
  - Подача в `EdtStrategy::MdoConfiguration`, `EdtStrategy::MdoObject`, `EdtStrategy::Form`, `EdtStrategy::Rights`.
  - Инвариант: ни один вызов не должен приводить к панике процесса (`panic!`), результат обязан быть либо `Ok(_)`, либо `Err(_)`.

### 4.3 Интеграционный тест производительности
- `TEST-EDT-BENCH-01`:
  - Загрузка тестового фикстурного проекта `tests/fixtures/edt/simple_project`.
  - Замер общего времени полного сканирования и парсинга через `std::time::Instant`.
  - Инвариант: время выполнения строго менее 50 миллисекунд.

---

## 5. Чек-лист реализации TDD (TDD Implementation Steps)

- [x] **Шаг 1 (Фикстуры):** Создание минимального тестового проекта EDT в `tests/fixtures/edt/simple_project/` (`Configuration.mdo`, каталог `Catalogs/Товары`, форма `Форма.form`, права `Rights.rights`). Успешно выгружен из базы через `vrunner decompile --current` и сконвертирован в формат EDT через `1cedtcli` (сформировано 25 файлов фикстур).
- [ ] **Шаг 2 (RED):** Написание падающих тестов `TEST-EDT-01` .. `TEST-EDT-10` в `server/tests/edt_parser_test.rs`.
- [ ] **Шаг 3 (GREEN - FS):** Расширение фильтра расширений в `server/src/fs/mod.rs` (добавление `.form` и `.rights`).
- [ ] **Шаг 4 (GREEN - Core):** Реализация DTO в `server/src/parser/edt/mod.rs`, трейта `EdtParserStrategy` и `EdtStrategy` в `strategy.rs`.
- [ ] **Шаг 5 (GREEN - Strategies):** Реализация стратегий:
  - `MdoConfigurationStrategy` в `mdo_config.rs`
  - `MdoObjectStrategy` в `mdo_object.rs`
  - `FormStrategy` в `form.rs`
  - `RightsStrategy` в `rights.rs`
  - `EdtParserFactory` в `factory.rs`
- [ ] **Шаг 6 (GREEN):** Прогон всех тестов `mise run test:server` до достижения статуса PASS.
- [ ] **Шаг 7 (RED + GREEN - Proptest):** Добавление и успешное прохождение property-теста `TEST-EDT-PROP-01`.
- [ ] **Шаг 8 (REFACTOR):** Оптимизация аллокаций, форматирование `mise run format` и линтинг `mise run lint`.
- [ ] **Шаг 9 (AUDIT):** Проверка зависимостей `mise run audit`.
