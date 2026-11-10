# Feature Specification: 005 - Дерево конфигурации и окно объекта метаданных (редактирование справочников)

> **Статус:** Approved (утверждено владельцем 2026-11-10 с правками: беклог для «Сохранить»/undo и переименования, поддержка EDT ≥ 2026.2.2, эталоны через MCP `1c-mcp-edt`)  
> **Автор:** AI (Pair Programming, Claude) по брифу владельца проекта  
> **Дата создания:** 2026-11-10  
> **Связанные документы:** [ADR 0001](file:///d:/personal/1c-studio/docs/adr/0001-edt-direct-mdo-parsing-and-config-strategy.md), [ADR 0002](file:///d:/personal/1c-studio/docs/adr/0002-schema-driven-metadata-editing.md), [spec 004](file:///d:/personal/1c-studio/specs/004-edt-parser-strategies.md)  
> **Рекомендуемая модель для реализации:** Pro (High)  
> **Стек:** Rust (quick-xml, rayon, tokio, serde, proptest, uuid), TypeScript (VS Code Extension API, Preact, Vitest, @vscode/test-electron)

---

## 0. Как читать этот документ

Спецификация состоит из двух связанных фич, которые реализуются последовательно, но проектируются вместе, потому что делят модель данных и протокол:

* **Часть A — Дерево конфигурации** (разделы 2–4, 6.A, 7.A): обнаружение проектов EDT, индекс, дерево «как в Конфигураторе», поиск объектов, открытие модулей.
* **Часть B — Окно объекта** (разделы 2–5, 6.B, 7.B): схемно-управляемое окно объекта метаданных с редактированием справочников на вкладках Основные, Иерархия, Владельцы, Данные, Формы; создание и удаление справочников, реквизитов, табличных частей, форм и модулей.

Раздел 1 задаёт намерение, границы и анти-цели для обеих частей. Раздел 8 перечисляет решения, оставленные исполнителю, и явно принятые автором допущения.

---

## 1. Контекст и цели (Context & Goals)

### 1.1 Намерение и почему сейчас
Владелец проекта хочет перестать открывать Конфигуратор и EDT для повседневных задач. Сегодня, чтобы добавить реквизит справочнику или посмотреть его владельцев, разработчик уходит из VS Code в EDT (минуты на запуск и индексацию, гигабайты памяти) или в Конфигуратор. Расширение уже умеет подсвечивать BSL и запускать языковой сервер; следующий недостающий кусок — навигация по метаданным и редактирование объекта на месте.

### 1.2 Проблема
* Дерево метаданных в расширении — заглушка: провайдер есть, команда «Refresh Metadata» ничего не делает, ядро на Rust не разбирает `.mdo`.
* Нет способа увидеть и изменить свойства объекта (реквизиты, типы, иерархию, владельцев, формы) без внешней IDE.
* Существующий контракт `ConfigurationMetadataTree` (пять жёстких коллекций) не масштабируется на 30+ видов метаданных и не подходит для ленивой загрузки.

### 1.3 Целевое решение
1. **Дерево конфигурации** в Activity Bar «1C-Studio»: корень — конфигурация, далее разделы в порядке Конфигуратора (Общие → Константы → Справочники → … → Внешние источники данных), под объектом — его коллекции (Реквизиты, Табличные части, Формы, Команды, Макеты), с ленивой подгрузкой, счётчиками, поиском объекта и контекстным меню для открытия модулей.
2. **Окно объекта** (WebviewPanel) с вертикальным списком вкладок слева и содержимым справа, повторяющее Конфигуратор. Для справочника редактируются вкладки **Основные, Иерархия, Владельцы, Данные, Формы**; остальные вкладки показываются только для чтения; вкладка **Права** скрыта.
3. **Полное редактирование справочника** в рамках этих вкладок: свойства объекта, реквизиты и табличные части с палитрой свойств, тип реквизита с составными типами и квалификаторами, владельцы, иерархия, формы по умолчанию, создание и удаление форм, создание модулей объекта/менеджера/формы/команды.
4. **Создание и удаление справочника** из дерева с регистрацией в `Configuration.mdo`.
5. **Фундамент переиспользования**: схема объекта на Rust, обобщённый рендерер на клиенте, методы дерева и индекса, параметризованные проектом, чтобы следующими спецификациями добавлялись документы, регистры и дерево расширения без переписывания.

### 1.4 Границы (Scope)

**In Scope**
* Проекты формата 1C:EDT (каталог с `DT-INF/PROJECT.PMF` и `src/Configuration/Configuration.mdo`), один или несколько в воркспейсе VS Code.
* Основная конфигурация: дерево всех видов метаданных первого уровня; дочерние коллекции для всех прикладных объектов (список коллекций по виду задаётся схемой; для видов без схемы — только узел объекта).
* Редактирование: только `MetadataKind::Catalog`. Остальные виды открываются в окне объекта в режиме «только чтение» с вкладкой Основные (имя, синоним, комментарий) и панелью модулей.
* Проекты расширений: обнаружение, корневой узел в дереве с пометкой «расширение», без раскрытия и без редактирования.
* Модули: открытие существующих и создание отсутствующих `ObjectModule.bsl`, `ManagerModule.bsl`, `Forms/<Форма>/Module.bsl`, `Commands/<Команда>/CommandModule.bsl`.

**Out of Scope (следующие спецификации)**
* Редактирование прав и RLS (вкладка Права скрыта).
* Редактирование вкладок Подсистемы, Функциональные опции, Нумерация, Поле ввода, Команды, Макеты, Ввод на основании, Обмен данными, Прочее — показываются только для чтения, где у схемы есть привязки; иначе вкладка не показывается.
* Конструктор форм и редактирование элементов `.form` (новая форма создаётся как минимальный каркас).
* Переименование справочника и других объектов верхнего уровня (см. ADR 0002 §2).
* Заимствованные объекты расширений, префиксы, дерево расширения.
* Редактирование документов, регистров и прочих видов (только схемы-заготовки, см. §8).
* Обновление информационной базы, валидация через `1cedtcli`, сборка `.cf` (ADR 0001 §4).
* Формат выгрузки Конфигуратора (`Configuration.xml` + `Ext/`) — проект работает только с EDT.
* Проекты EDT версий ниже 2026.2.2 (§3.13): открываются только для чтения с предупреждением.
* Кнопка «Сохранить» и собственный undo в окне объекта — см. [specs/BACKLOG.md](file:///d:/personal/1c-studio/specs/BACKLOG.md).

Полный перечень отложенного — в [specs/BACKLOG.md](file:///d:/personal/1c-studio/specs/BACKLOG.md).

### 1.5 Анти-цели (что считается провалом, даже если «работает»)
* Записанный `.mdo` не открывается в EDT или EDT переписывает его с большим диффом при первом сохранении.
* Расширение держит в памяти полную модель всей конфигурации: резидентная память ядра растёт пропорционально числу реквизитов, а не числу объектов.
* Для документов приходится писать второе окно объекта вместо второй схемы.
* Тихая поломка ссылок: удаление или переименование без предупреждения о местах использования.
* Ручная настройка путей до начала работы (нарушение Zero-Config UX).

### 1.6 Критерии готовности (DoD)
- [ ] Все автотесты раздела 7 проходят через `mise run test` (`test:server`, `test:client`) и `mise run test:e2e` (новая задача mise, см. §8).
- [ ] Бенчмарки раздела 6 укладываются в бюджеты на синтетическом проекте из 20 000 объектов.
- [ ] Ручной приёмочный прогон раздела 7.5 выполнен на реальной конфигурации (КА/ERP) и зафиксирован в PR: EDT (поддерживаемой версии, ≥ 2026.2.2) открывает изменённые файлы без ошибок валидации.
- [ ] `mise run lint`, `mise run format`, `mise run audit` чистые.
- [ ] `client/src/protocol/metadata.ts` и Rust DTO синхронизированы по правилу `lsp-contract-sync`; старый `ConfigurationMetadataTree` удалён.
- [ ] Обновлены `AGENTS.md` (карта модулей), `specs/README.md`, ADR 0002 переведён в статус Accepted.

---

## 2. Архитектурный дизайн и контракты (Architecture & Contracts)

### 2.1 Паттерны и ответственность слоёв

| Паттерн | Где | Зачем |
| :--- | :--- | :--- |
| **Strategy + Factory** (из spec 004) | `server/src/parser/edt/*` | Разбор файлов по типу. Из spec 004 в рамках 005 реализуются `EdtParserFactory`, `MdoConfigurationStrategy`, `MdoObjectStrategy` (с режимом shallow, см. §2.8) и `PassThroughStrategy`; `FormStrategy` и `RightsStrategy` остаются в 004 отложенными (см. §8.1 п. 13). |
| **Interpreter над декларативной схемой** | `server/src/metadata/schema/*`, `client/src/objectEditor/renderer/*` | Одна схема описывает чтение, валидацию, запись и рендер вкладок. Новый вид объекта = новая схема. |
| **Repository** | `server/src/metadata/repository.rs` (трейт `MetadataRepository`, реализации `FsRepository` и `InMemoryRepository`) | Изоляция файловой системы; тесты писателя и команд идут без диска. |
| **Command + Unit of Work** | `server/src/metadata/edit/*` | `EditCommand` → `EditTransaction` → `MdoWriter`; валидация до записи, атомарная запись, одно уведомление об изменении. |
| **Observer** | `server/src/metadata/watch.rs`, клиентский `FileSystemWatcher` | Внешние изменения файлов инвалидируют индекс и кэш, открытые окна перечитывают модель. |
| **Facade** | `server/src/metadata/service.rs` (`MetadataService`) | Единая точка входа для JSON-RPC; скрывает индекс, кэш, схемы и писатель. |
| **View-Model** | `client/src/objectEditor/ObjectEditorViewModel.ts` | Чистая логика окна без `vscode` и DOM, тестируется Vitest. |

### 2.2 Структура модулей

**Rust (`server/src/`)**
```text
metadata/
├── mod.rs                 # реэкспорт, MetadataKind, ObjectRef
├── kind.rs                # enum MetadataKind (все виды метаданных платформы 8.3) + таблица: имя папки src/, тег в Configuration.mdo, префикс ссылочного типа, порядок в дереве
├── project.rs             # обнаружение проектов EDT, ProjectDescriptor, ProjectKind
├── index/
│   ├── mod.rs             # MetadataIndex: арена объектов, интернер строк, поиск
│   ├── shallow.rs         # shallow-разбор заголовка .mdo (вид, uuid, name, synonym, имена дочерних коллекций)
│   └── types.rs           # TypeCatalog: список типов для выбора (примитивы + ссылочные + определяемые + характеристики)
├── model/
│   ├── mod.rs             # ObjectModel: PropertyBag + коллекции детей, LocalizedString, TypeDescription
│   ├── value.rs           # PropertyValue (String, Bool, Int, Enum, LocalizedString, TypeDescription, ObjectRefList, FormRef, …)
│   └── cache.rs           # LRU-кэш полных моделей (ёмкость по умолчанию 64 объекта)
├── schema/
│   ├── mod.rs             # ObjectSchema, TabSchema, FieldSchema, CollectionSchema, ChildSchema, XmlBinding, канонический порядок
│   ├── catalog.rs         # схема справочника (полная, редактируемая)
│   ├── generic.rs         # обобщённая схема «только чтение» для видов без собственной схемы (name/synonym/comment + модули)
│   └── registry.rs        # SchemaRegistry: MetadataKind -> &'static ObjectSchema
├── edit/
│   ├── mod.rs             # EditCommand, EditTransaction, ApplyResult, EditWarning
│   ├── validate.rs        # Validator: идентификаторы, уникальность, лимиты платформы, зависимости полей
│   ├── writer.rs          # MdoWriter: точечная запись поверх событий quick-xml, вставка в каноническую позицию
│   ├── templates.rs       # шаблоны новых элементов: реквизит, табличная часть, форма (запись в .mdo), новый справочник, каркас .form, пустой модуль
│   └── usages.rs          # поиск использований по тексту файлов (параллельный grep по src/)
├── repository.rs          # трейт MetadataRepository + FsRepository + InMemoryRepository
├── watch.rs               # обработка внешних изменений файлов
└── service.rs             # MetadataService: фасад для rpc
rpc/
├── mod.rs                 # диспетчер методов JSON-RPC (расширяет существующий обработчик из mcp/mod.rs; mcp остаётся для tools/*)
└── dto.rs                 # DTO запросов/ответов (camelCase), синхронны с client/src/protocol/metadata.ts
```

**TypeScript (`client/src/`)**
```text
protocol/metadata.ts                 # DTO, синхронны с server/src/rpc/dto.rs (старые типы удаляются)
core/CoreProcessClient.ts            # + типизированные методы request<TReq,TRes>(method), onNotification(method)
core/MetadataClient.ts               # обёртка над CoreProcessClient с методами project/tree/object/schema/types
metadata/
├── MetadataTreeProvider.ts          # vscode.TreeDataProvider<TreeNodeDto>, ленивая загрузка, иконки, контекстные значения
├── MetadataTreeCommands.ts          # команды: refresh, openObject, openModule, createCatalog, deleteObject, findObject
└── MetadataSearchQuickPick.ts       # поиск объекта по подстроке (серверный)
objectEditor/
├── ObjectEditorPanelManager.ts      # реестр открытых WebviewPanel по ObjectRef, восстановление после перезапуска
├── ObjectEditorPanel.ts             # создание webview, обмен сообщениями, подписка на metadata/didChange
├── ObjectEditorViewModel.ts         # чистая модель состояния окна: schema + model -> ViewState; события UI -> EditCommand[]
├── pickers/TypePicker.ts            # QuickPick выбора типа (составной тип, квалификаторы)
├── pickers/ObjectRefPicker.ts       # QuickPick выбора объектов (владельцы) и форм
├── messages.ts                      # контракт сообщений extension <-> webview
└── webview/                         # отдельная точка сборки esbuild -> dist/objectEditor.js
    ├── main.tsx                     # Preact-приложение
    ├── renderer/TabList.tsx, FieldRenderer.tsx, CollectionTree.tsx, PropertyPalette.tsx, ModulesPanel.tsx
    └── styles.css                   # на CSS-переменных VS Code (--vscode-*), codicons
```

### 2.3 Контракты данных (Rust DTO ⇄ TypeScript)

Все DTO: `#[derive(Debug, Clone, Serialize, Deserialize, PartialEq)]`, `#[serde(rename_all = "camelCase")]`, опциональные поля с `skip_serializing_if = "Option::is_none"`. TypeScript-типы — зеркальные интерфейсы в `client/src/protocol/metadata.ts`.

```rust
// server/src/metadata/mod.rs
/// Ссылка на объект метаданных внутри проекта: "Catalog.Номенклатура"
#[derive(Debug, Clone, PartialEq, Eq, Hash, Serialize, Deserialize)]
pub struct ObjectRef {
    pub kind: MetadataKind,   // сериализуется строкой EDT: "Catalog", "Document", "InformationRegister", …
    pub name: String,
}

// server/src/metadata/project.rs
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct ProjectDescriptor {
    pub id: String,                 // стабильный id = hex(blake3(root_path)) [0..16]
    pub kind: ProjectKind,          // "configuration" | "extension"
    pub root_path: String,          // абсолютный путь к каталогу проекта
    pub name: String,               // <name> из Configuration.mdo
    pub synonym: Option<String>,
    pub runtime_version: Option<String>,   // Runtime-Version из DT-INF/PROJECT.PMF
    pub name_prefix: Option<String>,       // только для расширений
    pub base_project: Option<String>,      // Base-Project из PMF, только для расширений
    pub edt_version: String,               // разрешённая версия EDT проекта (§3.13), например "2026.2.2"
    pub edt_version_source: String,        // "projectToml" | "localEdtInstall" | "fallbackLatest"
    pub supported: bool,                   // false, если версия ниже минимальной поддерживаемой
}

// server/src/rpc/dto.rs — дерево
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct TreeNodeDto {
    pub id: String,                 // "{projectId}:{path}", path вида "Catalog.Товары#attributes/Артикул"
    pub label: String,              // имя объекта или заголовок раздела с счётчиком: "Справочники (312)"
    pub description: Option<String>,// синоним объекта
    pub node_kind: TreeNodeKind,    // "project" | "section" | "object" | "collection" | "child" | "extensionProject"
    pub icon: String,               // идентификатор codicon или ключ кастомной иконки: "catalog", "attribute", "tabularSection", "form"
    pub has_children: bool,
    pub object_ref: Option<ObjectRef>,          // для object/collection/child — объект-владелец
    pub child_path: Option<String>,             // для child: "attributes/Артикул", "tabularSections/Состав/attributes/Кол"
    pub context_value: String,      // для when-условий меню: "object.Catalog", "object.Catalog.editable", "collection.forms", …
}

// Полная модель объекта, отдаваемая окну
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct ObjectModelDto {
    pub object_ref: ObjectRef,
    pub uuid: String,
    pub revision: String,                           // blake3 содержимого .mdo на момент чтения
    pub file_path: String,                          // относительный путь .mdo
    pub editable: bool,                             // false для расширений и видов без схемы редактирования
    pub properties: BTreeMap<String, PropertyValue>,// ключи = FieldSchema.key
    pub collections: BTreeMap<String, Vec<ChildModelDto>>, // "attributes", "tabularSections", "forms", "commands", "templates"
    pub modules: Vec<ModuleDescriptor>,
    pub standard_attributes: Vec<StandardAttributeDto>,    // только чтение
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct ChildModelDto {
    pub uuid: String,
    pub name: String,
    pub child_kind: String,                         // "attribute" | "tabularSection" | "form" | "command" | "template"
    pub properties: BTreeMap<String, PropertyValue>,
    pub children: Option<Vec<ChildModelDto>>,       // реквизиты табличной части
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
#[serde(tag = "type", content = "value", rename_all = "camelCase")]
pub enum PropertyValue {
    Text(String),
    Bool(bool),
    Int(i64),
    Enum(String),                                   // значение перечисления EDT: "HierarchyFoldersAndItems"
    Localized(Vec<LocalizedEntry>),                 // [{lang:"ru", value:"Товары"}]
    TypeDescription(TypeDescription),
    ObjectRefList(Vec<String>),                     // ["Catalog.Организации", "ChartOfCharacteristicTypes.Виды"]
    FormRef(Option<String>),                        // "Catalog.Товары.Form.ФормаЭлемента"
    Unsupported(String),                            // сырой XML фрагмент — показывается только для чтения
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct TypeDescription {
    pub types: Vec<String>,                         // ["String"], ["CatalogRef.Товары", "DocumentRef.Заказ"], ["DefinedType.ТипСуммы"]
    pub string_qualifiers: Option<StringQualifiers>,   // length, allowed_length: "Variable"|"Fixed"
    pub number_qualifiers: Option<NumberQualifiers>,   // precision, scale, non_negative
    pub date_qualifiers: Option<DateQualifiers>,       // date_fractions: "Date"|"Time"|"DateTime"
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct ModuleDescriptor {
    pub module_type: ModuleType,     // "ObjectModule" | "ManagerModule" | "FormModule" | "CommandModule" | "RecordSetModule" | "ValueManagerModule" | "CommonModule"
    pub owner_name: Option<String>,  // имя формы или команды для FormModule/CommandModule
    pub relative_path: String,       // "Catalogs/Товары/ObjectModule.bsl"
    pub exists: bool,
}

// Схема, отдаваемая клиенту для рендера
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct ObjectSchemaDto {
    pub kind: MetadataKind,
    pub title: String,                              // "Справочник"
    pub tabs: Vec<TabSchemaDto>,
    pub collections: Vec<CollectionSchemaDto>,
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct TabSchemaDto {
    pub id: String,                                 // "basics" | "hierarchy" | "owners" | "data" | "forms" | …
    pub title: String,                              // "Основные"
    pub editable: bool,
    pub layout: TabLayout,                          // "fields" | "dataTab" | "formsTab" — специальные раскладки для Данные и Формы
    pub fields: Vec<FieldSchemaDto>,
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct FieldSchemaDto {
    pub key: String,                                // "codeLength"
    pub title: String,                              // "Длина кода"
    pub control: FieldControl,                      // см. ниже
    pub readonly: bool,
    pub default: Option<PropertyValue>,             // значение по умолчанию из ecore-модели EDT; при равенстве элемент в .mdo отсутствует (семантика EMF, §3.11)
    pub group: Option<String>,                      // заголовок группы в палитре: "Основные", "Использование", "Представление"
    pub depends_on: Option<FieldDependency>,        // {"key":"hierarchical","equals":true} — поле активно только при условии
    pub help: Option<String>,
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
#[serde(tag = "kind", rename_all = "camelCase")]
pub enum FieldControl {
    Text { max_length: Option<u32> },
    MultilineText,
    Checkbox,
    Number { min: i64, max: i64 },
    Enum { options: Vec<EnumOption> },              // {value:"HierarchyFoldersAndItems", title:"Иерархия групп и элементов"}
    Radio { options: Vec<EnumOption> },
    Localized,                                      // синоним / представления на языках конфигурации
    TypeDescription,                                // открывает TypePicker
    ObjectRefList { allowed_kinds: Vec<MetadataKind> },   // владельцы
    FormRef { form_purpose: String },               // выпадающий список форм объекта: "object" | "folder" | "list" | "choice" | "folderChoice"
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct CollectionSchemaDto {
    pub key: String,                                // "attributes"
    pub title: String,                              // "Реквизиты"
    pub child_kind: String,                         // "attribute"
    pub editable: bool,
    pub nested: Option<Box<CollectionSchemaDto>>,   // реквизиты табличной части
    pub palette: Vec<FieldSchemaDto>,               // поля палитры свойств элемента
}

// Команды редактирования
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
#[serde(tag = "op", rename_all = "camelCase")]
pub enum EditCommand {
    SetProperty { key: String, value: PropertyValue },
    AddChild { collection: String, parent_path: Option<String>, name: String, after: Option<String> },
    RemoveChild { child_path: String },
    MoveChild { child_path: String, direction: MoveDirection },            // "up" | "down"
    SetChildProperty { child_path: String, key: String, value: PropertyValue },
    RenameChild { child_path: String, new_name: String },
    EnsureModule { module_type: ModuleType, owner_name: Option<String> },
    CreateForm { name: String, synonym: Option<String>, form_purpose: Option<String> }, // создаёт запись в .mdo + Forms/<name>/Form.form + Module.bsl
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct ApplyResult {
    pub revision: String,                           // новая ревизия файла
    pub model: ObjectModelDto,                      // модель после применения (клиент не пересчитывает сам)
    pub warnings: Vec<EditWarning>,                 // {code:"formReferencesAttribute", message:"...", locations:[...]}
    pub opened_files: Vec<String>,                  // пути созданных модулей/форм для открытия в редакторе
}
```

```typescript
// client/src/protocol/metadata.ts — выдержка; полный файл зеркалит все структуры выше
export type MetadataKind = 'Configuration' | 'Subsystem' | 'CommonModule' | 'SessionParameter' | 'Role' | 'CommonAttribute'
  | 'ExchangePlan' | 'FilterCriterion' | 'EventSubscription' | 'ScheduledJob' | 'Bot' | 'FunctionalOption'
  | 'FunctionalOptionsParameter' | 'DefinedType' | 'SettingsStorage' | 'CommonForm' | 'CommonCommand' | 'CommandGroup'
  | 'CommonTemplate' | 'CommonPicture' | 'XDTOPackage' | 'WebService' | 'HTTPService' | 'WSReference' | 'IntegrationService'
  | 'StyleItem' | 'Style' | 'Language' | 'Constant' | 'Catalog' | 'Document' | 'DocumentNumerator' | 'Sequence'
  | 'DocumentJournal' | 'Enum' | 'Report' | 'DataProcessor' | 'ChartOfCharacteristicTypes' | 'ChartOfAccounts'
  | 'ChartOfCalculationTypes' | 'InformationRegister' | 'AccumulationRegister' | 'AccountingRegister' | 'CalculationRegister'
  | 'BusinessProcess' | 'Task' | 'ExternalDataSource';

export interface ObjectRef { kind: MetadataKind; name: string; }

export type PropertyValue =
  | { type: 'text'; value: string }
  | { type: 'bool'; value: boolean }
  | { type: 'int'; value: number }
  | { type: 'enum'; value: string }
  | { type: 'localized'; value: LocalizedEntry[] }
  | { type: 'typeDescription'; value: TypeDescription }
  | { type: 'objectRefList'; value: string[] }
  | { type: 'formRef'; value: string | null }
  | { type: 'unsupported'; value: string };

export type EditCommand =
  | { op: 'setProperty'; key: string; value: PropertyValue }
  | { op: 'addChild'; collection: string; parentPath?: string; name: string; after?: string }
  | { op: 'removeChild'; childPath: string }
  | { op: 'moveChild'; childPath: string; direction: 'up' | 'down' }
  | { op: 'setChildProperty'; childPath: string; key: string; value: PropertyValue }
  | { op: 'renameChild'; childPath: string; newName: string }
  | { op: 'ensureModule'; moduleType: ModuleType; ownerName?: string }
  | { op: 'createForm'; name: string; synonym?: string; formPurpose?: 'object' | 'folder' | 'list' | 'choice' | 'folderChoice' };
```

### 2.4 Протокол JSON-RPC (ядро ⇄ расширение)

Транспорт — существующий построчный JSON-RPC 2.0 по stdio (`server/src/main.rs`, `client/src/core/CoreProcessClient.ts`). Методы `tools/*` MCP сохраняются; добавляется диспетчер `rpc/mod.rs`.

| Метод | Параметры | Результат | Примечание |
| :--- | :--- | :--- | :--- |
| `project/discover` | `{ roots: string[] }` | `ProjectDescriptor[]` | Рекурсивный поиск `DT-INF/PROJECT.PMF` глубиной ≤ 3 от корней воркспейса; игнорирует `node_modules`, `target`, `.git`. |
| `project/index` | `{ projectId }` | `IndexSummary { objectCount, byKind: {kind: count}, durationMs, warnings[] }` | Долгая операция; прогресс уведомлениями `project/indexProgress { projectId, done, total }`. Повторный вызов — полная переиндексация. |
| `project/fileChanged` | `{ projectId, changes: [{ path, kind: "created"\|"changed"\|"deleted" }] }` | `{ affected: ObjectRef[] }` | Инкрементальное обновление индекса и кэша; затем сервер шлёт `metadata/didChange`. |
| `tree/children` | `{ projectId, nodeId?: string }` | `TreeNodeDto[]` | Без `nodeId` — корневые узлы всех проектов. Порядок разделов — как в Конфигураторе; объекты внутри раздела — по имени без учёта регистра. |
| `tree/resolve` | `{ projectId, objectRef, childPath? }` | `string[]` | Цепочка `nodeId` от корня до узла — для `TreeView.reveal`. |
| `search/objects` | `{ projectId?, query, kinds?: MetadataKind[], limit }` | `SearchHit { objectRef, projectId, label, description, score }[]` | Регистронезависимый поиск по имени и синониму, подстрока и аббревиатура по заглавным (`СпрНом` → `СправочникНоменклатура`). |
| `schema/get` | `{ kind }` | `ObjectSchemaDto` | Кэшируется клиентом на сессию. |
| `object/get` | `{ projectId, objectRef }` | `ObjectModelDto` | Полный разбор `.mdo` (LRU-кэш). |
| `object/apply` | `{ projectId, objectRef, baseRevision, commands: EditCommand[] }` | `ApplyResult` | Все команды — одна транзакция и одна запись файла. Ошибка `-32010 RevisionConflict { currentRevision }`, если файл изменился; `-32011 ValidationFailed { errors: [{commandIndex, key, message}] }`. |
| `object/create` | `{ projectId, kind, name, synonym? }` | `{ objectRef, filePath, revision }` | Создаёт каталог и `.mdo` из шаблона, регистрирует в `Configuration.mdo`. Ошибка `-32012 AlreadyExists`. |
| `object/delete` | `{ projectId, objectRef, force: bool }` | `{ usages: UsageDto[] } \| { deleted: true }` | Без `force` — только возвращает использования (если есть). С `force` — удаляет каталог объекта и запись в `Configuration.mdo`. |
| `object/findUsages` | `{ projectId, objectRef, childPath? }` | `UsageDto { filePath, line, snippet }[]` | Текстовый параллельный поиск по `src/**/*.{mdo,form,dcs,dcss,rights,bsl}` шаблонов `Catalog.Имя`, `CatalogRef.Имя`, `CatalogObject.Имя`, `Справочники.Имя`, `Catalogs.Имя`; для реквизита — `Объект.Имя`/`Object.Имя` в формах объекта. Приблизительный поиск, об этом сообщается в UI. |
| `types/search` | `{ projectId, query, categories?: TypeCategory[], limit, cursor? }` | `{ items: TypeDescriptor[], nextCursor? }` | `TypeDescriptor { id: "CatalogRef.Товары", title: "СправочникСсылка.Товары", synonym, category: "primitive"\|"ref"\|"definedType"\|"characteristic"\|"anyRef" }`. Включает групповые типы `AnyRef`, `CatalogRef`, `DocumentRef`, … |
| `module/open` | `{ projectId, objectRef, moduleType, ownerName? }` | `{ path, created: bool }` | Если модуля нет — создаёт пустой файл UTF-8; BOM/EOL по соглашению проекта (§3.2). |

Уведомления сервера: `project/indexProgress`, `metadata/didChange { projectId, changed: ObjectRef[], removed: ObjectRef[], source: "editor" | "filesystem" | "reindex" }`, `metadata/log { level, message }`.

#### 2.4.1 Транспорт: что есть и что строится
Сегодня `CoreProcessClient` только сериализует строки, `resolveServerBinary` не вызывается, а `main.rs` обрабатывает запросы синхронно по одному и не умеет слать уведомления. В рамках этой спецификации транспорт доводится до рабочего состояния (это отдельный блок работ, а не данность):
* **Клиент:** запуск процесса ядра (`resolveServerBinary`), перезапуск при падении с экспоненциальной задержкой (до 3 попыток, затем уведомление), корреляция ответов по `id`, таймауты, подписка на уведомления, `dispose` при деактивации; тесты `TEST-LSP-21..23`.
* **Ядро:** асинхронный диспетчер на tokio — чтение stdin в отдельной задаче, выполнение CPU-bound запросов (`project/index`, `object/findUsages`) через `spawn_blocking`, параллельная обработка независимых запросов, единая очередь записи в stdout, уведомления из любых задач, `$/cancelRequest`; тесты `TEST-RS-RPC-01..04`.
* **Доставка бинарника:** в VSIX кладётся `bin/server(.exe)` для платформы сборки (`vsce package --target win32-x64|linux-x64|darwin-arm64`, задача `mise run package:client`); в режиме разработки сохраняется поиск в `target/`. Скачивание ядра из GitHub Releases по образцу `BslServerDownloader` — вне объёма 005. `mise run test:e2e` зависит от `build:server`.

### 2.5 Схема справочника (`schema/catalog.rs`) — редактируемые вкладки

Привязки указаны тегами `.mdo` EDT (пространство имён `mdclass`). Порядок полей в таблице = канонический порядок элементов в файле; писатель вставляет новый элемент перед первым существующим элементом с большим порядковым номером.

**Вкладка «Основные»** (`layout: fields`)

| Ключ | Заголовок | Контрол | XML | Примечание |
| :--- | :--- | :--- | :--- | :--- |
| `name` | Имя | Text(80) | `<name>` | Только чтение в этой версии (ADR 0002 §2) |
| `synonym` | Синоним | Localized | `<synonym><key/><value/>` | Языки — из `Configuration.mdo/languages` |
| `comment` | Комментарий | Text | `<comment>` | |
| `objectPresentation` | Представление объекта | Localized | `<objectPresentation>` | |
| `extendedObjectPresentation` | Расширенное представление объекта | Localized | `<extendedObjectPresentation>` | |
| `listPresentation` | Представление списка | Localized | `<listPresentation>` | |
| `extendedListPresentation` | Расширенное представление списка | Localized | `<extendedListPresentation>` | |
| `explanation` | Пояснение | Localized (multiline) | `<explanation>` | |

**Вкладка «Иерархия»**

| Ключ | Заголовок | Контрол | XML | Зависимость |
| :--- | :--- | :--- | :--- | :--- |
| `hierarchical` | Иерархический справочник | Checkbox | `<hierarchical>` | |
| `hierarchyType` | Вид иерархии | Enum: `HierarchyFoldersAndItems` «Иерархия групп и элементов», `HierarchyOfItems` «Иерархия элементов» | `<hierarchyType>` | `hierarchical = true` |
| `foldersOnTop` | Размещать группы сверху | Checkbox | `<foldersOnTop>` | `hierarchyType = HierarchyFoldersAndItems` |
| `limitLevelCount` | Ограничение количества уровней иерархии | Checkbox | `<limitLevelCount>` | `hierarchical = true` |
| `levelCount` | Количество уровней иерархии | Number(2..10) | `<levelCount>` | `limitLevelCount = true` |

**Вкладка «Владельцы»**

| Ключ | Заголовок | Контрол | XML |
| :--- | :--- | :--- | :--- |
| `owners` | Список владельцев справочника | ObjectRefList{ allowed: Catalog, ChartOfCharacteristicTypes, ExchangePlan } | повторяющийся `<owners>Catalog.Имя</owners>` |
| `subordinationUse` | Использование подчинения | Enum: `ToItems` «Элементам», `ToFolders` «Группам», `ToFoldersAndItems` «Группам и элементам» | `<subordinationUse>` |

**Вкладка «Данные»** (`layout: dataTab`: шапка полей + дерево коллекций + палитра)

Поля шапки:

| Ключ | Заголовок | Контрол | XML |
| :--- | :--- | :--- | :--- |
| `codeLength` | Длина кода | Number(0..50) | `<codeLength>` |
| `descriptionLength` | Длина наименования | Number(0..150) | `<descriptionLength>` |
| `codeType` | Тип кода | Radio: `Number` «Число», `String` «Строка» | `<codeType>` |
| `codeAllowedLength` | Допустимая длина кода | Enum: `Variable`, `Fixed` | `<codeAllowedLength>` |
| `defaultPresentation` | Основное представление | Radio: `AsCode` «В виде кода», `AsDescription` «В виде наименования» | `<defaultPresentation>` |
| `checkUnique` | Контроль уникальности | Checkbox | `<checkUnique>` |
| `autonumbering` | Автонумерация | Checkbox | `<autonumbering>` |

Коллекции: `attributes` (Реквизиты) и `tabularSections` (Табличные части, с вложенной `attributes`). Кнопки: добавить, изменить (фокус в палитру), удалить, вверх, вниз. Кнопки «Стандартные реквизиты», «Характеристики», «Общие реквизиты» показывают списки только для чтения (`standard_attributes` из DTO; характеристики и общие реквизиты — из индекса).

Палитра свойств реквизита (группы как в Конфигураторе):

| Группа | Ключ | Заголовок | Контрол | XML |
| :--- | :--- | :--- | :--- | :--- |
| Основные | `name` | Имя | Text(80) | `<name>` (через `RenameChild`) |
| | `synonym` | Синоним | Localized | `<synonym>` |
| | `comment` | Комментарий | Text | `<comment>` |
| | `type` | Тип | TypeDescription | `<type><types/>…Qualifiers</type>` |
| Использование | `use` | Использование | Enum: `ForItem` «Для элемента», `ForFolder` «Для группы», `ForFolderAndItem` «Для группы и элемента» | `<use>` |
| | `indexing` | Индексировать | Enum: `DontIndex`, `Index`, `IndexWithAdditionalOrder` | `<indexing>` |
| | `fullTextSearch` | Полнотекстовый поиск | Enum: `Use`, `DontUse` | `<fullTextSearch>` |
| | `dataHistory` | История данных | Enum: `Use`, `DontUse` | `<dataHistory>` |
| Представление | `passwordMode` | Режим пароля | Checkbox | `<passwordMode>` |
| | `toolTip` | Подсказка | Localized (multiline) | `<toolTip>` |
| | `mask` | Маска | Text | `<mask>` |
| | `multiLine` | Многострочный режим | Checkbox | `<multiLine>` |
| | `extendedEdit` | Расширенное редактирование | Checkbox | `<extendedEdit>` |
| Заполнение | `fillFromFillingValue` | Заполнять из данных заполнения | Checkbox | `<fillFromFillingValue>` |
| | `fillChecking` | Проверка заполнения | Enum: `DontCheck`, `ShowError` | `<fillChecking>` |
| Ввод | `quickChoice` | Быстрый выбор | Enum: `Auto`, `Use`, `DontUse` | `<quickChoice>` |
| | `createOnInput` | Создание при вводе | Enum: `Auto`, `Use`, `DontUse` | `<createOnInput>` |
| | `choiceHistoryOnInput` | История выбора при вводе | Enum: `Auto`, `Use`, `DontUse` | `<choiceHistoryOnInput>` |
| Прочее (только чтение) | `fillValue`, `minValue`, `maxValue`, `linkByType`, `choiceParameterLinks`, `format`, `editFormat` | | Unsupported | показываются как есть |

Реквизит табличной части — та же палитра без группы «Использование → use». Табличная часть: `name`, `synonym`, `comment`, `use` (`ForItem`/`ForFolder`/`ForFolderAndItem`), `fillChecking`.

**Вкладка «Формы»** (`layout: formsTab`)

| Ключ | Заголовок | Контрол | XML |
| :--- | :--- | :--- | :--- |
| `defaultObjectForm` | Элемента | FormRef(object) | `<defaultObjectForm>` |
| `defaultFolderForm` | Группы | FormRef(folder) | `<defaultFolderForm>` (активно при `hierarchyType = HierarchyFoldersAndItems`) |
| `defaultListForm` | Списка | FormRef(list) | `<defaultListForm>` |
| `defaultChoiceForm` | Выбора | FormRef(choice) | `<defaultChoiceForm>` |
| `defaultFolderChoiceForm` | Выбора группы | FormRef(folderChoice) | `<defaultFolderChoiceForm>` |

Коллекция `forms`: добавить (команда `CreateForm`), удалить (`RemoveChild` + удаление каталога формы + очистка ссылок по умолчанию), открыть модуль формы, открыть `Form.form` как XML. Палитра формы: `name` (только чтение), `synonym`, `comment`, `usePurposes` (только чтение).

**Вкладки только для чтения** (показываются, если у объекта есть данные): Подсистемы (вычисляется обратным поиском по `Subsystem.*/content`), Нумерация (`codeSeries`, `checkUnique`), Команды (`commands`), Макеты (`templates`), Ввод на основании (`basedOn`, `inputByString`), Прочее (`useStandardCommands`, `dataLockControlMode`, `fullTextSearch`, `editType`, `choiceMode`, `includeHelpInContents`). Права — скрыта.

**Панель «Модули»** (всегда, под списком вкладок): Модуль объекта, Модуль менеджера, модули каждой формы и команды. Существующий — иконка файла, клик открывает; отсутствующий — серый, клик создаёт и открывает.

### 2.6 Поведение окна объекта
* Одно окно на `ObjectRef`; повторное открытие — фокус на существующей панели (`ObjectEditorPanelManager`). Панели восстанавливаются после перезапуска VS Code через `WebviewPanelSerializer` (сохраняется `projectId`, `objectRef`, активная вкладка, выбранный элемент).
* Изменение поля применяется при подтверждении: потеря фокуса или Enter для текстов и чисел, сразу для флажков, переключателей и выпадающих списков, по закрытию QuickPick для типов, владельцев и форм. Панель отправляет `object/apply` с `baseRevision`; до ответа поле заблокировано; при ошибке валидации — подсветка поля и текст ошибки под ним, значение откатывается; при `RevisionConflict` — перечитывание модели и уведомление «Файл изменён извне, изменение не применено».
* Внешнее изменение файла (`metadata/didChange` с `source: filesystem`) — модель перечитывается, активная вкладка и выделение сохраняются.
* Удаление объекта извне — окно закрывается с уведомлением.
* Если проект — расширение или вид без редактируемой схемы — все контролы в режиме только чтения, панель модулей активна.
* Горячие клавиши: `Ins` — добавить реквизит в активной коллекции, `Del` — удалить, `Ctrl+Up/Down` — переместить, `F2` — переименовать, `Ctrl+Shift+F` — поиск по палитре (как «Поиск (Ctrl+Alt+I)» в Конфигураторе).
* **Ссылки внутри самого `.mdo`.** Удаление или переименование реквизита, табличной части или формы затрагивает полные имена в том же файле: `linkByType/field`, `inputByString`, `choiceParameterLinks`, `default*Form`, `characteristics`, `basedOn` (вид `Catalog.<Имя>.Attribute.<Р>`, `…TabularSection.<ТЧ>.Attribute.<Р>`, `…Form.<Ф>`). Транзакция переписывает их при переименовании и удаляет при удалении, добавляя предупреждение `intraFileReferenceUpdated` / `intraFileReferenceRemoved` с перечнем затронутых элементов. Внешние ссылки (формы, другие объекты) — только предупреждение по `findUsages`.

### 2.8 Индекс: что именно хранится
* Shallow-разбор — **один потоковый проход по всему файлу** без построения модели: читаются `uuid`, `name`, `synonym` корня и считаются прямые дочерние коллекции (`attributes`, `tabularSections`, `forms`, `commands`, `templates`, для подсистем — `content` и вложенные `subsystems`). Вложенные элементы пропускаются без аллокаций. Это даёт счётчики для узлов дерева «Реквизиты (48)» без полной модели и без хранения детей в индексе.
* Запись индекса: вид, интернированные имя и синоним, UUID (16 байт), индекс пути, счётчики коллекций (`u16` каждая), для подсистем — список `ObjectRef` содержимого. Ориентир ≤ 64 байт на объект без строк.
* Обратный индекс «объект → подсистемы» строится из `content` подсистем при индексации.
* Полная модель строится только по `object/get`/`tree/children` внутрь объекта и живёт в LRU.

### 2.7 Поведение дерева
* Активация расширения по `workspaceContains:**/DT-INF/PROJECT.PMF` (добавляется к существующим событиям). Старое `workspaceContains:**/Configuration.xml` остаётся для совместимости, но без проектов EDT дерево показывает подсказку «Проекты 1C:EDT не найдены».
* При активации: `project/discover` → для каждого проекта конфигурации `project/index` с прогрессом в статус-баре и канале вывода «1C-Studio». Расширения индексируются shallow только до корня (имя, префикс, базовый проект).
* Структура узлов:
```text
📦 Конфигурация <Имя> (<Синоним>)                       node_kind=project
├── Общие                                               section
│   ├── Подсистемы (12)  ├── Общие модули (1 480)  ├── Параметры сеанса  ├── Роли  ├── Общие реквизиты
│   ├── Планы обмена  ├── Критерии отбора  ├── Подписки на события  ├── Регламентные задания  ├── Боты
│   ├── Функциональные опции  ├── Параметры функциональных опций  ├── Определяемые типы  ├── Хранилища настроек
│   ├── Общие формы  ├── Общие команды  ├── Группы команд  ├── Общие макеты  ├── Общие картинки
│   ├── XDTO-пакеты  ├── Web-сервисы  ├── HTTP-сервисы  ├── WS-ссылки  ├── Сервисы интеграции
│   └── Элементы стиля  ├── Стили  └── Языки
├── Константы (240)
├── Справочники (312)                                   section
│   └── Номенклатура  "Номенклатура"                    object, context=object.Catalog.editable
│       ├── Реквизиты (48)                              collection
│       │   └── Артикул                                 child
│       ├── Табличные части (3)
│       │   └── ДополнительныеРеквизиты
│       │       └── Реквизиты (4) → …
│       ├── Формы (7)  ├── Команды (2)  └── Макеты (1)
├── Документы  ├── Журналы документов  ├── Перечисления  ├── Отчеты  ├── Обработки
├── Планы видов характеристик  ├── Планы счетов  ├── Планы видов расчета
├── Регистры сведений  ├── Регистры накопления  ├── Регистры бухгалтерии  ├── Регистры расчета
├── Бизнес-процессы  ├── Задачи  └── Внешние источники данных
🧩 Расширение <Имя> (префикс «расш_», база: <Имя базы>)  node_kind=extensionProject, не раскрывается
```
  Состав дочерних коллекций по видам берётся из схемы; для видов без схемы узел объекта — лист. Подсистемы отображаются иерархически (вложенные `Subsystems/`).
* Клик по объекту — открыть окно объекта; по реквизиту/табличной части — окно объекта на вкладке Данные с выделением; по форме — модуль формы; по команде — модуль команды; по макету — файл макета.
* Контекстное меню объекта: Открыть окно объекта, Открыть модуль объекта, Открыть модуль менеджера, Показать в проводнике (`revealInExplorer` на `.mdo`), Найти использования, Удалить (только для `editable`). Меню раздела «Справочники»: Создать справочник. Меню корня: Обновить, Найти объект (`Ctrl+Shift+O` в фокусе дерева).
* Создание справочника: `InputBox` имени с валидацией на лету → `object/create` → раскрытие и выделение узла → открытие окна объекта.
* Удаление: `object/delete` без `force` → если есть использования, модальный `showWarningMessage` со списком первых 20 и кнопкой «Удалить всё равно» → `force: true`.
* Пустые разделы показываются с «(0)» и без стрелки раскрытия (как в Конфигураторе — все разделы всегда видны).
* Иконки: набор SVG в `client/resources/icons/metadata/<kind>.svg` в стиле Конфигуратора (собственные, светлая и тёмная тема); при отсутствии файла — codicon-запасной вариант.

---

## 3. Специфика 1C:EDT (1C Domain Specifics)

1. **Расположение файлов объекта** (все пути относительно `src/`):
   * `Catalogs/<Имя>/<Имя>.mdo`, `Catalogs/<Имя>/ObjectModule.bsl`, `Catalogs/<Имя>/ManagerModule.bsl`
   * `Catalogs/<Имя>/Forms/<Форма>/Form.form`, `Catalogs/<Имя>/Forms/<Форма>/Module.bsl`
   * `Catalogs/<Имя>/Commands/<Команда>/CommandModule.bsl`, `Catalogs/<Имя>/Templates/<Макет>/Template.mxlx|.dcs`
   * Папка вида и тег в `Configuration.mdo` берутся из таблицы `kind.rs` (например, `Catalogs` ⇄ `<catalogs>Catalog.Имя</catalogs>`, `ChartsOfCharacteristicTypes` ⇄ `<chartsOfCharacteristicTypes>ChartOfCharacteristicTypes.Имя</chartsOfCharacteristicTypes>`).
2. **Модули не описаны в `.mdo`**: их наличие определяется только файлом на диске. Создание модуля = создание пустого файла UTF-8. BOM и EOL берутся по большинству уже существующих `.bsl` проекта (в фикстуре `simple_project`, полученной через `1cedtcli import`, BOM нет); если `.bsl` в проекте ещё нет — без BOM, EOL = LF. Примечание для тестов: в рабочей копии на Windows фикстуры могут оказаться с CRLF при LF в индексе git, поэтому round-trip тесты не должны предполагать конкретный EOL.
3. **Идентификаторы**: `^[A-Za-zА-Яа-яЁё_][A-Za-zА-Яа-яЁё0-9_]*$`, длина ≤ 80, сравнение без учёта регистра. Запрещены имена стандартных реквизитов справочника: `Ссылка`, `Код`, `Наименование`, `ПометкаУдаления`, `Родитель`, `Владелец`, `ЭтоГруппа`, `Предопределенный`, `ИмяПредопределенныхДанных` (и английские `Ref`, `Code`, `Description`, `DeletionMark`, `Parent`, `Owner`, `IsFolder`, `Predefined`, `PredefinedDataName`).
4. **UUID**: каждый объект, реквизит, табличная часть, форма, команда и макет имеет `uuid` (v4). Новый справочник требует пяти пар `typeId`/`valueTypeId` в `producedTypes` (`objectType`, `refType`, `selectionType`, `listType`, `managerType`); новая табличная часть — двух (`objectType`, `rowType`). Все генерируются v4, уникальность в пределах проекта проверяется по индексу.
5. **Типы** в `<types>`: примитивы `String`, `Number`, `Boolean`, `Date`, `UUID`, `ValueStorage`; ссылочные `CatalogRef.Имя`, `DocumentRef.Имя`, `EnumRef.Имя`, `ChartOfCharacteristicTypesRef.Имя`, `ChartOfAccountsRef.Имя`, `ChartOfCalculationTypesRef.Имя`, `BusinessProcessRef.Имя`, `TaskRef.Имя`, `ExchangePlanRef.Имя`; групповые `AnyRef`, `CatalogRef`, `DocumentRef`, …; `DefinedType.Имя`; `Characteristic.ChartOfCharacteristicTypes.Имя`. Квалификаторы — `stringQualifiers/length|allowedLength`, `numberQualifiers/precision|scale|nonNegative`, `dateQualifiers/dateFractions`. Составной тип — несколько `<types>` в одном `<type>`.
6. **Шаблон нового реквизита (String, 10)** — ровно то, что пишет EDT (см. фикстуру `Справочник1.mdo`):
   ```xml
   <attributes uuid="…">
     <name>НовыйРеквизит</name>
     <type>
       <types>String</types>
       <stringQualifiers>
         <length>10</length>
       </stringQualifiers>
     </type>
     <minValue xsi:type="core:UndefinedValue"/>
     <maxValue xsi:type="core:UndefinedValue"/>
     <fillValue xsi:type="core:UndefinedValue"/>
     <fullTextSearch>Use</fullTextSearch>
     <dataHistory>Use</dataHistory>
   </attributes>
   ```
   Шаблоны нового справочника, табличной части, формы (запись в `.mdo` и каркас `Form.form`) снимаются с эталона: объект создаётся в EDT поддерживаемой версии (штатным мастером или через MCP `1c-mcp-edt`: `create_metadata`, `modify_metadata`), результат кладётся в `tests/fixtures/edt/golden/` и используется как ожидаемый вывод писателя.
7. **Синонимы и представления** — `<synonym><key>ru</key><value>…</value></synonym>`; языков может быть несколько (по `languages` конфигурации), редактируется каждый.
8. **Расширения**: `Configuration.mdo` содержит `<objectBelonging>Adopted</objectBelonging>` у заимствованных объектов и `<namePrefix>`; `DT-INF/PROJECT.PMF` содержит `Base-Project`. В этой версии используется только для `ProjectDescriptor`.
9. **Кодировка и формат**: UTF-8; `.mdo` и `.form` без BOM, `.bsl` — по соглашению проекта (§3.2); отступ 2 пробела; EOL — как в исходном файле (писатель сохраняет). Пространства имён корневого тега не переписываются.
10. **Порядок элементов**: EDT сериализует свойства в порядке ecore-модели, и он **различается по классам**: у реквизита объекта в фикстуре `fullTextSearch` идёт перед `dataHistory`, а у реквизита табличной части — наоборот (`Справочник1.mdo`, строки 42–43 и 86–87). Поэтому канонический порядок задаётся отдельно для каждого класса (`Catalog`, `CatalogAttribute`, `CatalogTabularSection`, `TabularSectionAttribute`, `BasicForm`, …) и проверяется против эталонов `golden/`.
11. **Источник правды для порядка и значений по умолчанию — ecore-модель EDT.** Файлы `mdclass.ecore`, `mcore.ecore`, `form.ecore` извлекаются из плагинов установленной EDT каждой поддерживаемой версии (`plugins/com._1c.g5.v8.dt.metadata_*.jar!/model/`, `com._1c.g5.v8.dt.mcore_*.jar`, `com._1c.g5.v8.dt.form.model_*.jar`) в `.references/edt-ecore/<версия>/` скриптом `scripts/extract-edt-ecore.ts` (путь к EDT — из `1c-studio.local.toml`, ADR 0001). Из них генерируется (или сверяется тестом `TEST-RS-SCH-04`) таблица: порядок `eStructuralFeatures` каждого класса и `defaultValueLiteral` каждого поля. Правило записи — семантика EMF: элемент отсутствует в файле тогда и только тогда, когда значение равно ecore-дефолту (поэтому `<fullTextSearch>Use</fullTextSearch>` присутствует явно — ecore-дефолт там другой, а `hierarchical=false` отсутствует). Без ecore-файлов шаги 7–10 чек-листа не начинаются; до их появления ведутся шаги 0–6.
12. **Происхождение эталонов `golden/`.** Эталонные файлы создаются **владельцем проекта в EDT** (штатными мастерами или через MCP-сервер `1c-mcp-edt`, который создаёт и меняет метаданные прямо в открытом проекте EDT: `create_metadata`, `modify_metadata`, затем файл копируется из проекта) по списку из §7 и передаются исполнителю вместе с ecore-файлами. Чтобы git не менял байты эталонов, в `.gitattributes` добавляется `tests/fixtures/edt/** -text` (сейчас `*.mdo` нормализуются к LF, а в рабочей копии лежат CRLF: `git ls-files --eol` показывает `i/lf w/crlf`). Тесты сравнивают байты как есть.
13. **Совместимость с версиями EDT.** Поддерживаются версии EDT **начиная с 2026.2.2**; более ранние не поддерживаются. Структура файлов от версии к версии может меняться (новые свойства, другой порядок, другие дефолты), поэтому:
   * Версия EDT проекта берётся из `1c-studio.toml` (`edt_version`, ADR 0001 §1); если файла нет — из версии установленной EDT по `1c-studio.local.toml` (`edt_path`); если и её нет — последняя известная расширению версия, с предупреждением в канале вывода.
   * Таблицы порядка и дефолтов (`schema/versions/<версия>.rs`, сгенерированы из `.references/edt-ecore/<версия>/`) регистрируются в `SchemaRegistry::get(kind, edt_version)`; при отсутствии точной версии берётся ближайшая меньшая поддерживаемая, при версии ниже минимальной — проект открывается только для чтения (`editable = false`, код предупреждения `unsupportedEdtVersion`).
   * Чтение терпимо к незнакомым элементам любой версии (`Unsupported`), запись — только по таблице выбранной версии.
   * Эталоны `golden/<версия>/` и образцы `versions/<версия>/` хранятся по версиям; добавление новой версии EDT = извлечь ecore, сгенерировать таблицу, снять эталоны, прогнать round-trip и golden-тесты.

---

## 4. Нефункциональные требования и бюджеты

| Метрика | Бюджет | Как измеряется |
| :--- | :--- | :--- |
| Индексация фикстуры `simple_project` | < 50 мс | `TEST-EDT-BENCH-01` (spec 004) |
| Индексация синтетического проекта 20 000 объектов (по 20 реквизитов) на 8 потоках | < 10 с | `BENCH-IDX-01`, генератор `server/tests/support/synthetic_project.rs` |
| Резидентная память индекса 20 000 объектов | < 80 МБ | `BENCH-IDX-02` (замер RSS процесса до/после) |
| Резидентная память ядра при 10 открытых окнах объектов, кэш 64 модели | < 300 МБ | `BENCH-MEM-01` |
| `tree/children` для раздела из 2 000 объектов | < 50 мс | `BENCH-TREE-01` |
| `object/get` для `.mdo` 200 КБ (300 реквизитов) | < 100 мс | `BENCH-OBJ-01` |
| `types/search` по подстроке на 20 000 типов | < 20 мс | `BENCH-TYPE-01` |
| `object/apply` (одна команда, файл 200 КБ) до завершения записи | < 100 мс | `BENCH-APPLY-01` |
| `object/findUsages` на 35 000 файлов | < 3 с | `BENCH-USAGE-01` |
| Инкрементальная реиндексация одного файла | < 20 мс | `BENCH-INC-01` |

Бенчмарки — интеграционные тесты `#[ignore]` в `server/tests/bench_metadata.rs`, запускаются `mise run bench:server` (новая задача), результат печатается таблицей и сравнивается с бюджетом (падает при превышении на > 20 %).

Прочее: запись атомарна; никаких `panic!` на пользовательском вводе и битых файлах; все строки UI на русском (локализация через `package.nls.json` закладывается, но вторая локаль не делается); клавиатурная доступность окна объекта (Tab-порядок, ARIA-роли для дерева и палитры).

---

## 5. Безопасность и надёжность
* Писатель отказывается писать вне `root_path` проекта и по символическим ссылкам (проверка канонического пути).
* Перед записью — проверка `baseRevision`; после записи — повторное чтение и сравнение хеша.
* Удаление объекта переносит каталог в корзину ОС (`trash` crate), а не удаляет безвозвратно.
* Любой `object/apply` логируется в канал вывода строкой `applied <n> commands to Catalog.Имя (rev a1b2 -> c3d4)`.
* Webview: `Content-Security-Policy` с `nonce`, `localResourceRoots` только `dist/` и `resources/`; сообщения валидируются по схеме `messages.ts`.

---

## 6. Сценарии использования (приёмочные, вручную)

**6.A Дерево**
1. Открыть воркспейс с проектом EDT → в Activity Bar появляется дерево, статус-бар показывает «1C-Studio: индексация 12 400 / 17 600», затем дерево с разделами и счётчиками.
2. `Ctrl+Shift+O` в дереве, ввести «номенкл» → QuickPick с объектами, Enter → узел выделен и раскрыт, окно объекта открыто.
3. Правый клик на справочнике → «Открыть модуль менеджера» (модуля нет) → создан пустой `ManagerModule.bsl`, открыт в редакторе.
4. `git checkout` другой ветки → через ≤ 2 с дерево обновлено без перезапуска.

**6.B Окно объекта**
1. Клик на «Справочники → Номенклатура» → окно с вкладками слева, активна «Основные», поля заполнены, панель модулей показывает ObjectModule (есть) и ManagerModule (нет).
2. Вкладка «Данные» → «+» в реквизитах → в дереве появляется `Реквизит1` (имя уникально: `Реквизит2`, если занято), палитра справа с фокусом в поле Имя; ввод `Артикул`, Enter → файл записан, git-дифф показывает только добавленный блок `<attributes>` в каноническом месте.
3. В палитре поле Тип → QuickPick, ввод «номен» → `СправочникСсылка.Номенклатура`, выбор второго типа `Строка` с галочкой → составной тип, панель квалификаторов: длина 50 → применено.
4. Вкладка «Иерархия»: включить флажок → активируются вид иерархии и прочие поля; выбрать «Иерархия элементов» → «Размещать группы сверху» заблокировано.
5. Вкладка «Владельцы» → «+» → QuickPick справочников и ПВХ, выбран `Организации` → в списке; «Использование подчинения» = «Элементам».
6. Вкладка «Формы» → «+» → имя `ФормаЭлемента` → создан каталог формы, `Form.form`, `Module.bsl`; поле «Элемента» получает `ФормаЭлемента`, если было пусто.
7. Открыть изменённый проект в EDT → нет ошибок валидации по объекту, «Сохранить всё» не даёт диффа кроме, возможно, пустых строк.
8. Удалить реквизит, на который ссылается форма → предупреждение с путём `Forms/ФормаЭлемента/Form.form:57`, выбор «Удалить» → удалён, предупреждение остаётся в канале вывода.
9. Открыть окно документа → все поля только чтение, панель модулей работает.

---

## 7. Спецификация автотестов (TDD Acceptance Criteria)

> [!IMPORTANT]
> Написание кода реализации **ЗАПРЕЩЕНО** до создания падающих автотестов по этим сценариям. Тесты запускаются `mise run test:server`, `mise run test:client`, `mise run test:e2e`, `mise run bench:server`.

Фикстуры: `tests/fixtures/edt/simple_project` (есть), дополняется вторым справочником `Справочник2` (владелец `Справочник1`, иерархический, с формой списка) и расширением `tests/fixtures/edt/simple_extension` (`namePrefix = расш_`, один заимствованный объект). Эталоны писателя — `tests/fixtures/edt/golden/*.mdo|*.form|*.bsl`, снятые с EDT поддерживаемых версий (§3.13); каталоги `golden/<версия EDT>/`.

### 7.1 Модульные тесты Rust — проекты и индекс (`server/tests/metadata_index_test.rs`)

| ID | Сценарий | Входные данные | Ожидаемый результат |
| :--- | :--- | :--- | :--- |
| `TEST-RS-PRJ-01` | Обнаружение проекта конфигурации | Корень с `simple_project` | Один `ProjectDescriptor { kind: Configuration, name: "Конфигурация", runtime_version: Some("8.3.25") }` |
| `TEST-RS-PRJ-02` | Обнаружение расширения | Корень с `simple_project` и `simple_extension` | Два дескриптора; у расширения `kind: Extension`, `name_prefix: Some("расш_")`, `base_project` заполнен |
| `TEST-RS-PRJ-03` | Игнорирование служебных каталогов | `node_modules/x/DT-INF/PROJECT.PMF`, глубина 5 | Не найдено |
| `TEST-RS-PRJ-04` | Стабильность `id` | Два вызова discover для одного пути | Одинаковый `id` |
| `TEST-RS-IDX-01` | Shallow-разбор справочника | `Справочник1.mdo` | `IndexEntry { kind: Catalog, name: "Справочник1", uuid: "1a3a826e-…", collections: {attributes:3, tabularSections:1, forms:1, templates:1, commands:1} }` |
| `TEST-RS-IDX-02` | Shallow-разбор не строит модель | 1 МБ `.mdo` с 5 000 реквизитов | Счётчик `attributes = 5000`; пиковые аллокации прохода < 64 КБ сверх буфера чтения (счётчик аллокатора в тесте); длительность < 20 мс |
| `TEST-RS-IDX-03` | Полная индексация фикстуры | `simple_project` | `objectCount = 13` (все `.mdo` кроме Configuration), `byKind[Catalog] = 2`, `byKind[Subsystem] = 2` |
| `TEST-RS-IDX-04` | Интернирование строк | 1 000 объектов с одинаковым синонимом | В интернере одна запись синонима; размер арены ≤ 1 000 × 64 байт |
| `TEST-RS-IDX-05` | Инкрементальное обновление: изменение | После индексации изменить синоним `Справочник1.mdo`, вызвать `file_changed` | Запись обновлена, `affected = [Catalog.Справочник1]`, остальные записи не перечитывались (счётчик чтений = 1) |
| `TEST-RS-IDX-06` | Инкрементальное обновление: удаление и создание | Удалить каталог `Справочник2`, создать `Справочник3` | Индекс содержит `Справочник1`, `Справочник3`; `removed = [Catalog.Справочник2]` |
| `TEST-RS-IDX-07` | Битый `.mdo` в проекте | Один файл с незакрытым тегом | Индексация завершается `Ok`, объект пропущен, в `warnings` путь и причина |
| `TEST-RS-IDX-08` | Поиск по подстроке и аббревиатуре | Запросы `спр2`, `СПРАВОЧНИК`, `Сп1` | `спр2` → `Справочник2`; `СПРАВОЧНИК` → оба; `Сп1` → `Справочник1` первым |
| `TEST-RS-IDX-09` | Каталог типов | `simple_project` | Содержит `CatalogRef.Справочник1`, `DocumentRef.Документ1`, `EnumRef.Перечисление1`, `ChartOfCharacteristicTypesRef.ПланВидовХарактеристик1`, `Characteristic.ChartOfCharacteristicTypes.ПланВидовХарактеристик1`, все примитивы, `AnyRef`; не содержит `CatalogRef.Константа1` |
| `TEST-RS-IDX-10` | Поиск типов с пагинацией | `query: "Ref", limit: 2` | 2 элемента и `nextCursor`; второй вызов с курсором — следующие 2, без дублей |

### 7.2 Модульные тесты Rust — дерево (`server/tests/metadata_tree_test.rs`)

| ID | Сценарий | Входные данные | Ожидаемый результат |
| :--- | :--- | :--- | :--- |
| `TEST-RS-TREE-01` | Корневые узлы | discover + index обеих фикстур, `tree/children` без `nodeId` | Узел `project` «Конфигурация» и узел `extensionProject` «расш_…» с `has_children = false` |
| `TEST-RS-TREE-02` | Разделы в порядке Конфигуратора | дети узла проекта | Первый — «Общие», затем «Константы (1)», «Справочники (2)», …, последний «Внешние источники данных (0)»; пустые с `has_children = false` |
| `TEST-RS-TREE-03` | Объекты раздела отсортированы без учёта регистра | Раздел «Справочники» с `бета`, `Альфа`, `Гамма` (InMemoryRepository) | `Альфа`, `бета`, `Гамма` |
| `TEST-RS-TREE-04` | Коллекции объекта из схемы | дети `Catalog.Справочник1` | «Реквизиты (3)», «Табличные части (1)», «Формы (1)», «Команды (1)», «Макеты (1)» с `context_value` `collection.<key>` |
| `TEST-RS-TREE-05` | Вложенная табличная часть | дети `…#tabularSections/ТабличнаяЧасть1` | «Реквизиты (1)» → `Реквизит1` с `child_path = "tabularSections/ТабличнаяЧасть1/attributes/Реквизит1"` |
| `TEST-RS-TREE-06` | Вид без схемы — лист | дети `Constant.Константа1` | Пустой список, `has_children = false` у узла |
| `TEST-RS-TREE-07` | Иерархия подсистем | дети «Подсистемы» | `Подсистема1` → `ПодчиненнаяПодсистема1` |
| `TEST-RS-TREE-08` | `tree/resolve` | `Catalog.Справочник1`, `attributes/Реквизит2` | Цепочка из 5 id: проект → раздел → объект → коллекция → реквизит |
| `TEST-RS-TREE-09` | Неизвестный `nodeId` | `"bad:id"` | Ошибка `-32602 InvalidParams`, без паники |

### 7.3 Модульные тесты Rust — модель, схема, писатель, команды (`server/tests/metadata_edit_test.rs`)

| ID | Сценарий | Входные данные | Ожидаемый результат |
| :--- | :--- | :--- | :--- |
| `TEST-RS-SCH-01` | Схема справочника полна | `SchemaRegistry::get(Catalog)` | Вкладки `basics, hierarchy, owners, data, forms` с `editable = true`; `rights` отсутствует; все ключи из §2.5 присутствуют |
| `TEST-RS-SCH-02` | Схема вида без редактора | `get(Document)` | Обобщённая схема: вкладка `basics` только чтение, `editable = false` |
| `TEST-RS-SCH-03` | Канонический порядок | Схема Catalog + `golden/Справочник_ВсеПоля.mdo` | Порядок полей схемы совпадает с порядком элементов эталона; у `CatalogAttribute` и `TabularSectionAttribute` порядки различаются, как в фикстуре |
| `TEST-RS-SCH-04` | Сверка с ecore | `.references/edt-ecore/<версия>/mdclass.ecore` для каждой версии | Для каждого поля схемы: порядок равен позиции `eStructuralFeature` в классе, `default` равен `defaultValueLiteral` (тест пропускается с предупреждением, если ecore-файлов нет) |
| `TEST-RS-MDL-01` | Полная модель справочника | `Справочник1.mdo` | `properties[codeLength] = Int(9)`, `properties[hierarchical]` отсутствует → UI показывает default `false`, `collections[attributes]` 3 элемента, у `Реквизит3` `type.types = ["DocumentRef.Документ1"]`, у `Реквизит1` `string_qualifiers.length = 10`, `modules` содержит `ObjectModule {exists:false}`, `FormModule {owner:"ФормаЭлемента", exists:false}`, `CommandModule {owner:"Команда1", exists:true}` |
| `TEST-RS-MDL-02` | Неизвестное свойство | `.mdo` с `<futureProperty>x</futureProperty>` | Модель читается, свойство в `Unsupported`, предупреждений нет |
| `TEST-RS-MDL-03` | Стандартные реквизиты | Справочник иерархический с владельцем | `standard_attributes` содержит `Родитель`, `Владелец`; для плоского без владельца — нет |
| `TEST-RS-WRT-01` | Round-trip без изменений | Каждый `.mdo`, `.form` фикстур | Байт-идентичный вывод (включая BOM, EOL, отступы) |
| `TEST-RS-WRT-02` | SetProperty существующего | `codeLength = 12` | Дифф ровно одна строка; остальной файл идентичен |
| `TEST-RS-WRT-03` | SetProperty отсутствующего | `hierarchical = true` у `Справочник1` | `<hierarchical>true</hierarchical>` вставлен перед `<levelCount>` в позиции по схеме; файл равен `golden/Справочник1.hierarchical.mdo` |
| `TEST-RS-WRT-04` | Сброс в значение по умолчанию | `hierarchical = false` после 03 | Элемент удалён, файл снова равен исходному |
| `TEST-RS-WRT-05` | AddChild реквизит | `AddChild{attributes, "Артикул"}` | Блок как в §3.6 добавлен после последнего `<attributes>` и до `<tabularSections>`; UUID валидный v4; равен `golden/Справочник1.add_attribute.mdo` при подстановке UUID |
| `TEST-RS-WRT-06` | AddChild в табличную часть | `parent_path = tabularSections/ТабличнаяЧасть1` | Вложенный `<attributes>` внутри `<tabularSections>`, после существующего |
| `TEST-RS-WRT-07` | AddChild табличная часть | `AddChild{tabularSections, "Состав"}` | Блок с `producedTypes` (objectType, rowType) и именем; равен эталону |
| `TEST-RS-WRT-08` | MoveChild | `Реквизит3` вверх | Порядок `Реквизит1, Реквизит3, Реквизит2`; блоки перемещены целиком, байты блоков не изменены |
| `TEST-RS-WRT-09` | RemoveChild | `attributes/Реквизит2` | Блок удалён вместе с окружающими переводами строк, остальное идентично |
| `TEST-RS-WRT-10` | SetChildProperty тип | `Реквизит1.type = {types:["CatalogRef.Справочник2","String"], string:{length:50}}` | `<type>` содержит два `<types>` и `<stringQualifiers><length>50</length>`, старые квалификаторы удалены |
| `TEST-RS-WRT-11` | Owners | `owners = ["Catalog.Справочник1"]`, `subordinationUse = ToItems` | Два элемента вставлены в канонической позиции (эталон `golden/Справочник2.owners.mdo`) |
| `TEST-RS-WRT-12` | Localized синоним на двух языках | Конфигурация с `ru`, `en`; `synonym = [{ru:"Товары"},{en:"Goods"}]` | Два блока `<synonym>` в порядке языков конфигурации |
| `TEST-RS-WRT-13` | Сохранение EOL и BOM | Файл с CRLF и BOM | После правки CRLF и BOM сохранены |
| `TEST-RS-WRT-14` | Атомарность | Repository, у которого `rename` падает | Исходный файл не изменён, ошибка `Io`, временный файл удалён |
| `TEST-RS-WRT-15` | Значения по умолчанию по ecore | `fullTextSearch = Use` у реквизита (не дефолт), `hierarchical = false` (дефолт) | Первый элемент записан явно, второй отсутствует; поле с `default = None` всегда пишется явно |
| `TEST-RS-WRT-16` | Внутрифайловые ссылки при удалении | `RemoveChild attributes/Реквизит3` при `Реквизит2.linkByType.field = Catalog.Справочник1.Attribute.Реквизит3` | `<linkByType>` у `Реквизит2` удалён, `warnings` содержит `intraFileReferenceRemoved` с путём `attributes/Реквизит2/linkByType` |
| `TEST-RS-WRT-17` | Внутрифайловые ссылки при переименовании | `RenameChild attributes/Реквизит3 → Артикул` | `linkByType/field = Catalog.Справочник1.Attribute.Артикул`, предупреждение `intraFileReferenceUpdated`; `inputByString` на стандартные реквизиты не тронут |
| `TEST-RS-CMD-01` | Транзакция из нескольких команд | `[AddChild, SetChildProperty(type), SetChildProperty(synonym)]` | Одна запись файла (счётчик репозитория = 1), итог равен эталону |
| `TEST-RS-CMD-02` | Конфликт ревизий | `baseRevision` устаревший | `RevisionConflict { currentRevision }`, файл не изменён |
| `TEST-RS-CMD-03` | Откат при ошибке валидации в середине | `[AddChild "А", AddChild "1Б"]` | `ValidationFailed { commandIndex: 1 }`, файл не изменён |
| `TEST-RS-CMD-04` | RenameChild с использованиями | Переименовать `Реквизит1` при форме с `Объект.Реквизит1` | Применено, `warnings[0].code = "formReferencesAttribute"`, `locations` содержит `Form.form` и строку |
| `TEST-RS-CMD-05` | EnsureModule | `ManagerModule` отсутствует | Создан пустой файл без BOM (как остальные `.bsl` фикстуры), `opened_files = ["Catalogs/Справочник1/ManagerModule.bsl"]`; повторный вызов — `created = false`. Вариант: проект, где все `.bsl` с BOM → новый файл с BOM |
| `TEST-RS-CMD-06` | CreateForm | `CreateForm{name:"ФормаСписка", purpose:list}` | В `.mdo` новый `<forms>`; созданы `Forms/ФормаСписка/Form.form` (равен `golden/form_skeleton.form` с подстановкой имён) и `Module.bsl`; `defaultListForm` установлен, так как был пуст |
| `TEST-RS-CMD-07` | RemoveChild формы | Удалить `ФормаЭлемента` | Запись из `.mdo` удалена, каталог формы перемещён в корзину (InMemoryRepository фиксирует `trash`), `defaultObjectForm` очищен |
| `TEST-RS-CMD-08` | Запрет редактирования расширения | `object/apply` для объекта `simple_extension` | Ошибка `-32013 ReadOnlyProject`, файл не тронут |
| `TEST-RS-CMD-09` | Запрет SetProperty `name` объекта | `SetProperty{name}` | `ValidationFailed` с сообщением о неподдерживаемом переименовании |
| `TEST-RS-OBJ-01` | CreateObject справочник | `name: "Товары", synonym: "Товары"` | Создан `Catalogs/Товары/Товары.mdo` равный `golden/new_catalog.mdo` (с подстановкой UUID); в `Configuration.mdo` добавлен `<catalogs>Catalog.Товары</catalogs>` после существующего `<catalogs>`; индекс содержит объект |
| `TEST-RS-OBJ-02` | CreateObject в конфигурации без справочников | `Configuration.mdo` без `<catalogs>` | Элемент вставлен между `<constants>` и `<documents>` по каноническому порядку |
| `TEST-RS-OBJ-03` | CreateObject дубликат | `name: "Справочник1"` | `AlreadyExists`, файлы не изменены |
| `TEST-RS-OBJ-04` | DeleteObject с использованиями | `Catalog.Справочник2` используется типом реквизита | Без `force` — `usages` содержит `Справочник1.mdo` со строкой; с `force` — каталог в корзине, запись удалена из `Configuration.mdo` |
| `TEST-RS-USG-01` | findUsages реквизита | `Реквизит1` | Находит `Form.form` (`Объект.Реквизит1`) и не находит реквизит табличной части с тем же именем |
| `TEST-RS-VAL-01` | Идентификаторы | `""`, `"1А"`, `"Имя Пробел"`, `"Ссылка"`, строка из 81 символа, `"Нормальное_Имя1"` | Первые пять — ошибка с конкретным сообщением, последнее — ок |
| `TEST-RS-VAL-02` | Уникальность без учёта регистра | Добавить `реквизит1` при существующем `Реквизит1` | Ошибка уникальности |
| `TEST-RS-VAL-03` | Лимиты | `codeLength = 51`, `descriptionLength = 151`, `levelCount = 1` | Ошибки; граничные `50`, `150`, `2`, `10` — ок |
| `TEST-RS-VAL-04` | Зависимости | `levelCount = 5` при `limitLevelCount = false` | Ошибка «поле недоступно» |
| `TEST-RS-VAL-05` | Тип владельца | `owners = ["Document.Документ1"]` | Ошибка: недопустимый вид владельца |
| `TEST-RS-VAL-06` | Несуществующий тип | `types = ["CatalogRef.Нет"]` | Ошибка с подсказкой ближайшего имени |
| `TEST-RS-VER-01` | Выбор версии EDT | `1c-studio.toml` с `edt_version = "2026.2.2"`; без toml, но с `edt_path` на установленную EDT; без того и другого | Версия из toml; версия из каталога `plugins/` EDT; последняя известная + предупреждение |
| `TEST-RS-VER-02` | Версия ниже минимальной | `edt_version = "2024.2.5"` | `editable = false` у всех объектов, предупреждение `unsupportedEdtVersion`, `object/apply` → `ReadOnlyProject` |
| `TEST-RS-VER-03` | Round-trip по версиям | Все файлы `versions/<версия>/` каждой поддерживаемой версии | Байт-идентичны после разбора и записи без изменений |
| `TEST-RS-VER-04` | Таблица выбранной версии | Один и тот же `AddChild` при `edt_version` A и B (если таблицы различаются) | Результаты равны соответствующим `golden/<версия>/` |
| `TEST-RS-RPC-01` | Параллельные запросы | `project/index` (долгий) и `schema/get` одновременно | Ответ `schema/get` приходит до завершения индексации |
| `TEST-RS-RPC-02` | Уведомления прогресса | `project/index` фикстуры | Получено ≥ 1 `project/indexProgress` до ответа, последнее с `done == total` |
| `TEST-RS-RPC-03` | Отмена | `$/cancelRequest` во время `object/findUsages` | Ответ с ошибкой `-32800 RequestCancelled` < 100 мс, флаг отмены сброшен |
| `TEST-RS-RPC-04` | Битый ввод | Строка не-JSON, затем валидный запрос | Первый — ошибка `-32700 ParseError`, второй обработан, процесс жив |

### 7.4 Property-based тесты Rust (`server/tests/proptest_metadata.rs`)

| ID | Инвариант |
| :--- | :--- |
| `TEST-RS-PROP-01` | Shallow-разбор и полная модель не паникуют на произвольных байтах (0..16 КБ) |
| `TEST-RS-PROP-02` | Для произвольного валидного `.mdo`, сгенерированного из схемы справочника (случайные поля и реквизиты), `write(parse(x)) == x` |
| `TEST-RS-PROP-03` | Для случайной последовательности валидных `EditCommand` над моделью: `parse(write(apply(cmds))) == apply_in_memory(cmds)` |
| `TEST-RS-PROP-04` | Случайные команды, включая невалидные: процесс не паникует, невалидные возвращают `ValidationFailed`, файл не изменяется |
| `TEST-RS-PROP-05` | Валидатор идентификаторов: любая строка из допустимого алфавита длиной 1..80, не начинающаяся с цифры, — валидна; любая с символом вне алфавита — нет |

### 7.5 Тесты клиента Vitest (`mise run test:client`)

| ID | Сценарий | Запрос / Действие | Ожидаемый результат |
| :--- | :--- | :--- | :--- |
| `TEST-LSP-01` | `MetadataClient` типизирует методы | Мок `CoreProcessClient` | `treeChildren()` отправляет `{method:"tree/children", params}` и возвращает типизированный массив |
| `TEST-LSP-02` | Дерево лениво грузит детей | Мок возвращает узлы | `getChildren(undefined)` → один запрос без `nodeId`; `getChildren(node)` → запрос с `nodeId`, результат закэширован до `refresh` |
| `TEST-LSP-03` | Маппинг `TreeNodeDto` в `TreeItem` | Узлы `project`, `section`, `object`, `child`, `extensionProject` | `collapsibleState` по `has_children`, `contextValue` перенесён, `command` открытия задан для `object`/`child`, у `extensionProject` tooltip с префиксом |
| `TEST-LSP-04` | `metadata/didChange` обновляет дерево | Уведомление с `changed = [Catalog.X]` | `onDidChangeTreeData` вызван для узла объекта и его раздела |
| `TEST-LSP-05` | Поиск объекта | Ввод `спр` в QuickPick | Запрос `search/objects` с debounce 150 мс; выбор элемента → `tree/resolve` и `reveal` |
| `TEST-LSP-06` | ViewModel строит состояние по схеме | `schema(Catalog)` + модель `Справочник1` | Пять редактируемых вкладок, значения полей, у `hierarchyType` `enabled = false` при `hierarchical = false` |
| `TEST-LSP-07` | ViewModel превращает ввод в команды | Изменение `codeLength` на 12 | `pending = [{op:"setProperty", key:"codeLength", value:{type:"int", value:12}}]`, поле помечено `busy` |
| `TEST-LSP-08` | Валидация на клиенте до отправки | `levelCount = 11` | Ошибка показана локально, запрос не отправлен |
| `TEST-LSP-09` | Ошибка сервера возвращает значение | `object/apply` → `ValidationFailed` | Поле возвращает старое значение, сообщение ошибки под полем |
| `TEST-LSP-10` | Конфликт ревизий | `RevisionConflict` | `object/get` перезапрошен, показано уведомление, активная вкладка сохранена |
| `TEST-LSP-11` | Добавление реквизита | `addAttribute()` при занятых `Реквизит1..3` | Команда с именем `Реквизит4`, после ответа выбран новый элемент, фокус на поле Имя |
| `TEST-LSP-12` | TypePicker составной тип | Выбор двух типов, квалификатор строки 50 | `setChildProperty{type: {types:[a,b], stringQualifiers:{length:50}}}`; квалификаторы числа не отправляются |
| `TEST-LSP-13` | ObjectRefPicker владельцев | Схема `allowed_kinds` | `search/objects` вызван с `kinds = [Catalog, ChartOfCharacteristicTypes, ExchangePlan]` |
| `TEST-LSP-14` | Только чтение | Модель с `editable = false` | Все поля `readonly`, кнопки коллекций скрыты, панель модулей активна |
| `TEST-LSP-15` | Протокол сообщений webview | Сообщение с неизвестным `type` | Отброшено с записью в лог, исключений нет |
| `TEST-LSP-16` | Менеджер панелей | Два `open(Catalog.X)` | Одна панель, второй вызов — `reveal` |
| `TEST-LSP-17` | Сериализация панели | `serialize/deserialize` состояния | Восстановлены `projectId`, `objectRef`, вкладка, выделение |
| `TEST-LSP-18` | Удаление с использованиями | `object/delete` вернул 3 usages | Модальное предупреждение со списком, при «Удалить всё равно» — вызов с `force: true` |
| `TEST-LSP-19` | Создание справочника | `InputBox` с `1Имя` | Кнопка недоступна и сообщение валидации; с `Товары` → `object/create`, `reveal`, `openObject` |
| `TEST-LSP-20` | Рендерер webview (jsdom) | `FieldRenderer` для каждого `FieldControl` | Для каждого вида контрола рендерится ожидаемый элемент с `aria-label`, изменение вызывает callback с правильным `PropertyValue` |
| `TEST-LSP-21` | Запуск ядра | Мок `child_process.spawn` | Процесс запущен из `resolveServerBinary`, первый запрос `project/discover` отправлен после готовности |
| `TEST-LSP-22` | Корреляция и таймаут | Два запроса, ответы приходят в обратном порядке; третий без ответа 10 с | Промисы разрешены правильными результатами; третий отклонён `TimeoutError` |
| `TEST-LSP-23` | Падение и перезапуск ядра | `exit(1)` процесса | Перезапуск с задержкой 1 с, 2 с, 4 с; после третьего — уведомление пользователю, ожидающие запросы отклонены |

### 7.6 E2E тесты VS Code (`mise run test:e2e`, `@vscode/test-electron`, `client/src/e2e/`)

| ID | Сценарий | Ожидаемый результат |
| :--- | :--- | :--- |
| `TEST-E2E-01` | Открыть `simple_project` как воркспейс | Дерево `1c-studio.metadataExplorer` содержит «Справочники (2)»; индексация завершена < 5 с |
| `TEST-E2E-02` | Команда `1c-studio.openObject` для `Catalog.Справочник1` | Открыта WebviewPanel с заголовком «Справочник Справочник1» |
| `TEST-E2E-03` | Через команду тестового моста добавить реквизит `E2EРеквизит` | Файл `Справочник1.mdo` содержит `<name>E2EРеквизит</name>`; дерево показывает «Реквизиты (4)» |
| `TEST-E2E-04` | Внешняя правка файла (`fs.writeFile`) | Через ≤ 2 с дерево и панель отражают изменение |
| `TEST-E2E-05` | `1c-studio.openModule` для отсутствующего `ManagerModule` | Файл создан и открыт активным редактором |
| `TEST-E2E-06` | Создать и удалить справочник `E2EСправочник` | После создания — узел и файл есть; после удаления — узла нет, запись в `Configuration.mdo` отсутствует |

E2E работают на копии фикстуры во временном каталоге и восстанавливают её после каждого теста.

### 7.7 Ручной приёмочный прогон (фиксируется в PR чек-листом)
- [ ] На реальной конфигурации (КА или ERP): индексация < 60 с, память ядра по диспетчеру задач < 300 МБ.
- [ ] Сценарии 6.A и 6.B пройдены.
- [ ] Изменённые файлы открыты в EDT той версии, что указана в `1c-studio.toml`: нет ошибок валидации; «Сохранить всё» в EDT не даёт содержательного диффа.
- [ ] Платформа 8.3.2x: обновление конфигурации базы из этого проекта проходит (через существующий процесс команды, не через расширение).

---

## 8. Решения автора и что оставлено исполнителю

### 8.1 Решения, принятые автором спецификации (можно оспорить до утверждения)
1. **Имя справочника только для чтения**; переименование — отдельная спецификация с рефакторингом ссылок (ADR 0002 §2).
2. **Запись сразу при подтверждении поля**, без кнопки «Сохранить» и без собственного undo; откат — через git. Обоснование: окно объекта Конфигуратора тоже не имеет «отмены», а источник правды — файлы в git.
3. **Нативный QuickPick** для типов, владельцев и форм вместо собственного выпадающего списка в webview.
4. **Preact + TSX** для webview (≈ 4 КБ, собирается существующим esbuild); не React и не `@vscode/webview-ui-toolkit` (устарел).
5. **Удаление — в корзину ОС**, а не безвозвратно.
6. **Расширения** только обнаруживаются и показываются корневым узлом; любой `apply` в расширении отклоняется.
7. **Поиск использований текстовый и приблизительный**; об этом сказано в UI. Семантический поиск — после появления собственного анализатора BSL.
8. **Версии EDT**: поддерживаются версии начиная с 2026.2.2 и новее, более ранние не поддерживаются (§3.13). Эталоны и ecore хранятся по версиям; схема выбирает таблицу порядка и дефолтов по версии проекта.
9. **Новая форма — минимальный каркас** (эталон `golden/form_skeleton.form`: пустые `items`, `autoCommandBar`, основной реквизит `Объект` типа `CatalogObject.<Имя>`, `Module.bsl` пустой). Элементы формы пользователь добавит в будущем конструкторе или в EDT.
10. **Иконки** — собственные SVG в стиле Конфигуратора; оригинальные ресурсы 1С не копируются.
11. **Протокол** остаётся построчным JSON-RPC по stdio (как сейчас), а не `tower-lsp`; переход на LSP-транспорт — отдельное решение при появлении native-rust языкового бэкенда.
12. **Коллекции в дереве по видам**: для документов, регистров и прочих без полной схемы в этой версии добавляются **схемы-заготовки только с составом коллекций** (документ: реквизиты, табличные части, формы, команды, макеты; регистр сведений/накопления: измерения, ресурсы, реквизиты, формы, команды, макеты; перечисление: значения, формы, команды, макеты; отчёт/обработка: реквизиты, табличные части, формы, команды, макеты), без редактирования.
13. **Отношение к spec 004.** 005 реализует из 004 фабрику и MDO-стратегии (`TEST-EDT-01..04, 07..10` входят в DoD 005 и выполняются на шаге 2), а `FormStrategy`, `RightsStrategy` и `TEST-EDT-05/06` остаются в 004 со статусом «отложено до конструктора форм и прав». DTO `MetadataItem`/`ConfigurationMetadataTree` из 004 заменяются DTO §2.3; в 004 добавляется примечание о замещении. Shallow-режим живёт в `parser/edt/mdo_object.rs`, индекс — в `metadata/index/`.
14. **Значения по умолчанию** берутся из ecore-модели EDT (§3.11), а не из документации платформы: платформенный дефолт и ecore-дефолт различаются (пример — `fullTextSearch`). Поле без известного ecore-дефолта всегда пишется явно и никогда не удаляется писателем.
15. **Внутрифайловые ссылки** при удалении и переименовании правятся автоматически с предупреждением (§2.6), внешние — только предупреждение.
16. **Транспорт и доставка** (§2.4.1): асинхронный JSON-RPC доводится до рабочего состояния в рамках 005; бинарник кладётся в платформенный VSIX; автоскачивание ядра — вне объёма.

### 8.3 Внешние зависимости (нужны от владельца проекта до шага 7)
1. **Установленная EDT ≥ 2026.2.2** на машине исполнителя или доступ к её каталогу `plugins/` — для извлечения ecore-моделей (§3.11). Без них писатель не делается.
2. **Эталоны `golden/<версия>/`** (§3.12), созданные в EDT ≥ 2026.2.2 штатными мастерами или через MCP `1c-mcp-edt`: новый справочник «Товары» со всеми вкладками по умолчанию; тот же справочник после включения иерархии, добавления владельца, строкового реквизита, составного реквизита (ссылка + строка 50), табличной части с одним реквизитом, формы элемента и формы списка; справочник «со всеми заполненными полями» вкладок §2.5. Плюс по одному `.mdo` справочника из реального проекта на каждую поддерживаемую версию EDT для `versions/<версия>/`.
3. **Реальная конфигурация** (КА или ERP в формате EDT) для ручного прогона §7.7 и бенчмарков на реальных данных.

### 8.2 Оставлено исполнителю
* Внутреннее представление арены индекса и выбор интернера (`lasso` или собственный); структура LRU-кэша.
* Способ раннего останова shallow-разбора (по первому тегу коллекции или по лимиту байт).
* Генератор синтетического проекта для бенчмарков и их форма (criterion или ручной замер).
* Точная вёрстка webview в пределах описанной раскладки; CSS.
* Форма отображения прогресса индексации (статус-бар + `withProgress`).
* Разбиение реализации на PR (рекомендуется: 1 — проекты и индекс; 2 — дерево и поиск; 3 — схема, модель, писатель; 4 — окно объекта чтение; 5 — редактирование Данные; 6 — остальные вкладки, создание/удаление объектов; 7 — E2E и бенчмарки).
* Новые задачи `mise`: `test:e2e`, `bench:server`, `build:webview` (или включение в `build:client`).

---

## 9. Чек-лист реализации TDD (TDD Implementation Steps)

Каждый шаг выполняется по циклу RED → GREEN → REFACTOR и завершается `mise run format && mise run lint && mise run test`.

- [ ] **Шаг 0 (Фикстуры и зависимости):** `tests/fixtures/edt/** -text` в `.gitattributes`; добавить `Справочник2`, `simple_extension`; получить от владельца `golden/*` и образцы `versions/` (§8.3); скрипт `scripts/extract-edt-ecore.ts` и `.references/edt-ecore/`; примечание о замещении в spec 004; обновить `AGENTS.md` §2.6. Шаги 1–6 не зависят от эталонов и ecore и могут идти параллельно с их подготовкой.
- [ ] **Шаг 1 (RED, Rust):** `metadata_index_test.rs` — `TEST-RS-PRJ-*`, `TEST-RS-IDX-*`. `mise run test:server` падает.
- [ ] **Шаг 2 (GREEN):** `metadata/kind.rs`, `project.rs`, `index/*`, `repository.rs`; реализация до зелёного.
- [ ] **Шаг 3 (RED):** `metadata_tree_test.rs` — `TEST-RS-TREE-*`; `schema/registry.rs` со схемами-заготовками по видам.
- [ ] **Шаг 4 (GREEN):** построение дерева в `service.rs`, DTO в `rpc/dto.rs`, асинхронный диспетчер `rpc/mod.rs` (`TEST-RS-RPC-01..04` — RED перед ним), подключение в `main.rs`.
- [ ] **Шаг 5 (RED, Client):** `CoreProcessClient.spec.ts` (`TEST-LSP-21..23`), `MetadataClient.spec.ts`, `MetadataTreeProvider.spec.ts` (переписать существующий), `MetadataSearchQuickPick.spec.ts` — `TEST-LSP-01..05`. `mise run test:client` падает.
- [ ] **Шаг 6 (GREEN):** запуск и перезапуск ядра, клиент дерева, команды, активация по `DT-INF/PROJECT.PMF`, watcher → `project/fileChanged`, удаление старого `ConfigurationMetadataTree`.
- [ ] **Шаг 7 (RED, Rust):** `metadata_edit_test.rs` — `TEST-RS-SCH-*`, `TEST-RS-MDL-*`, `TEST-RS-WRT-01..04`.
- [ ] **Шаг 8 (GREEN):** `schema/catalog.rs`, `model/*`, `edit/writer.rs` (round-trip первым), `object/get`, `schema/get`.
- [ ] **Шаг 9 (RED):** `TEST-RS-WRT-05..14`, `TEST-RS-CMD-*`, `TEST-RS-VAL-*`, `TEST-RS-USG-*`, `TEST-RS-OBJ-*`.
- [ ] **Шаг 10 (GREEN):** `edit/mod.rs`, `validate.rs`, `templates.rs`, `usages.rs`, `object/apply|create|delete|findUsages`, `module/open`, `types/search`.
- [ ] **Шаг 11 (RED + GREEN, proptest):** `proptest_metadata.rs` — `TEST-RS-PROP-01..05`.
- [ ] **Шаг 12 (RED, Client):** `ObjectEditorViewModel.spec.ts`, `pickers/*.spec.ts`, `ObjectEditorPanelManager.spec.ts`, `messages.spec.ts`, `webview/renderer/*.spec.tsx` (jsdom) — `TEST-LSP-06..20`.
- [ ] **Шаг 13 (GREEN):** webview-приложение, панель, пикеры, сборка `dist/objectEditor.js`, CSP.
- [ ] **Шаг 14 (E2E):** `client/src/e2e/*.e2e.ts`, задача `mise run test:e2e`, `TEST-E2E-01..06`.
- [ ] **Шаг 15 (Бенчмарки):** `bench_metadata.rs`, генератор синтетического проекта, `mise run bench:server`; подогнать под бюджеты §4.
- [ ] **Шаг 15а (Упаковка):** `bin/server(.exe)` в VSIX, задача `mise run package:client` с `--target` по платформе; проверка установки VSIX на чистом VS Code.
- [ ] **Шаг 16 (REFACTOR + QUALITY GATE):** `mise run format`, `lint`, `test:coverage`, `audit`; ручной прогон §7.7; обновить `AGENTS.md`, `specs/README.md`, ADR 0002 → Accepted; спецификация → Implemented.
