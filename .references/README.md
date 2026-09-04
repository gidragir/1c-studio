# Справочные контексты проектов (Repomix Reference Dumps)

В этой директории хранятся сжатые контекстные дампы внешних проектов экосистемы 1С, созданные с помощью утилиты [Repomix](https://github.com/yamadashy/repomix).

ИИ-ассистент (Antigravity) использует эти файлы для точного заимствования грамматик, схем метаданных XSD, интерфейсов MCP и команд без гаданий.

---

## Рекомендуемый список дампов

| Имя файла | Исходный репозиторий | Что извлекается |
| :--- | :--- | :--- |
| `md-sparrow.md` | `yellow-hammer/md-sparrow` | Схемы данных `.mdo`, `Configuration.xml`, парсеры свойств метаданных |
| `vscode-1c-platform-tools.md` | `yellow-hammer/vscode-1c-platform-tools` | Архитектура дерева метаданных (TreeView), запуск клиента/отладки |
| `mcp-1c-platform-tools.md` | `yellow-hammer/mcp-1c-platform-tools` | Спецификация и методы MCP-сервера для ИИ |
| `1c-syntax.md` | `1c-syntax/1c-syntax` | Грамматика TextMate для BSL и языка запросов (Query), ключевые слова |
| `vsc-language-1c-bsl.md` | `1c-syntax/vsc-language-1c-bsl` | Настройки языка, скобки, сниппеты, параметры интеграции с LSP |
| `bsl-language-server.md` | `1c-syntax/bsl-language-server` | Конфигурация запуска, стандартный профиль правил и диагностик |
| `vanessa-runner.md` | `vanessa-opensource/vanessa-runner` | Рецепты выгрузки/загрузки конфигураций, запуск платформы из CLI |

---

## Как сгенерировать дамп вручную

Если у вас установлен `repomix` глобально или через `npx`:

```bash
# 1. Склонируйте нужный репозиторий во временную папку:
git clone --depth 1 https://github.com/yellow-hammer/md-sparrow.git temp/md-sparrow

# 2. Упакуйте его в сжатый контекст (только исходники без мусора):
npx repomix temp/md-sparrow --output .references/md-sparrow.md --ignore "**/target/**,**/.git/**,**/*.jar,**/*.png"

# 3. Удалите временный клон:
rm -rf temp/md-sparrow
```

Или воспользуйтесь готовым скриптом автоматизации:
```bash
mise run references:fetch
```
*(Скрипт автоматически скачивает репозитории во временный каталог, упаковывает их через repomix и удаляет временные файлы).*
