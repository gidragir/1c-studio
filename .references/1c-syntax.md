This file is a merged representation of a subset of the codebase, containing files not matching ignore patterns, combined into a single document by Repomix.

# File Summary

## Purpose
This file contains a packed representation of a subset of the repository's contents that is considered the most important context.
It is designed to be easily consumable by AI systems for analysis, code review,
or other automated processes.

## File Format
The content is organized as follows:
1. This summary section
2. Repository information
3. Directory structure
4. Repository files (if enabled)
5. Multiple file entries, each consisting of:
  a. A header with the file path (## File: path/to/file)
  b. The full contents of the file in a code block

## Usage Guidelines
- This file should be treated as read-only. Any changes should be made to the
  original repository files, not this packed version.
- When processing this file, use the file path to distinguish
  between different files in the repository.
- Be aware that this file may contain sensitive information. Handle it with
  the same level of security as you would the original repository.

## Notes
- Some files may have been excluded based on .gitignore rules and Repomix's configuration
- Binary files are not included in this packed representation. Please refer to the Repository Structure section for a complete list of file paths, including binary files
- Files matching these patterns are excluded: **/.git/**, **/node_modules/**, **/*.png, **/*.zip
- Files matching patterns in .gitignore are excluded
- Files matching default ignore patterns are excluded
- Files are sorted by Git change count (files with more changes are at the bottom)

# Directory Structure
````
spec/
  fixtures/
    grammar/
      syntax_test_bsl.bsl
      syntax_test_bsl.os
      syntax_test_sdbl.txt
  language-1s-bsl-spec.coffee
src/
  ПарсингШаблонов/
    Form/
      Форма/
        form
        module
    und/
      c7f82df0-acb9-467e-8a57-9d52da6eb739
      copyinfo
      f424619e-fce5-41ee-824f-7ba103c3d624
      root
      version
      versions
    maps.txt
    renames.txt
  РазборВДерево/
    Form/
      Форма/
        form
        module
    und/
      23e5d044-325a-422c-a76d-619a145c88ff
      afbd31e5-66b4-4c54-b5ba-7ee8b93a19a5
      copyinfo
      root
      version
      versions
    maps.txt
    renames.txt
.editorconfig
.gitignore
.travis.yml
1c-query.YAML-tmLanguage
1c.YAML-tmLanguage
ПарсингШаблонов.epf
РазборВДерево.epf
build_atom_snippets.js
build_st_snippets.js
build_vsc_snippets.js
build.os
CHANGELOG.md
CONTRIBUTING.md
LICENSE.md
package.json
publish.os
README.md
snippets.yml
````

# Files

## File: spec/fixtures/grammar/syntax_test_bsl.bsl
````
// SYNTAX TEST "source.bsl"
#Область ИмяОбласти
// <- keyword.other.section.bsl
// ^ keyword.other.section.bsl
//       ^ entity.name.section.bsl

Перем А Экспорт;
// <- storage.type.var.bsl
//    ^ variable.bsl
//      ^ storage.modifier.bsl

Перем А, Б;
//     ^ keyword.operator.bsl
//       ^ variable.bsl

Перем А Экспорт, Б;
//    ^ variable.bsl
//       ^ storage.modifier.bsl
//             ^ keyword.operator.bsl
//               ^ variable.bsl

Перем А, Б Экспорт;
//    ^ variable.bsl
//     ^ keyword.operator.bsl
//       ^ variable.bsl
//         ^ storage.modifier.bsl

Перем А Экспорт, Б Экспорт;
//    ^ variable.bsl
//       ^ storage.modifier.bsl
//             ^ keyword.operator.bsl
//               ^ variable.bsl
//                 ^ storage.modifier.bsl

#Если Сервер Тогда
// <- keyword.other.preprocessor.bsl
//    ^^^^^^ keyword.other.preprocessor.bsl

// Комментарий процедуры
// <- comment.line.double-slash.bsl
&НаСервере
// <- storage.modifier.directive.bsl
// ^ storage.modifier.directive.bsl
Процедура ИмяПроцедуры(
// <- storage.type.bsl
//        ^ entity.name.function.bsl
//                    ^ punctuation.bracket.begin.bsl
    Знач ПараметрСКонстантой,
//  ^ storage.modifier.bsl
//       ^ variable.parameter.bsl
//                          ^ keyword.operator.bsl
    ОбычныйПараметр,
//  ^ variable.parameter.bsl
    ПараметрСНекорректнымЗначением = Нелегальщина,
//                                  ^ not:invalid.illegal.bsl
//                                   ^ invalid.illegal.bsl
    ПараметрСНекорректнымЗначением =НелегальщинаБезПробела,
//                                  ^ invalid.illegal.bsl
//                                                        ^ keyword.operator.bsl
    ПараметрСДефолтнымЧисловымЗначением = 0) Экспорт
//                                      ^ keyword.operator.assignment.bsl
//                                        ^ constant.numeric.bsl
//                                         ^ punctuation.bracket.end.bsl
//                                           ^ storage.modifier.bsl
    Б = "текст с экраннированной "" кавычкой" + "и конкатенаций""";
//       ^ string.quoted.double.bsl
//                               ^^ constant.character.escape.bsl
//                                 ^ not:constant.character.escape.bsl
//                                              ^ string.quoted.double.bsl
//                                                             ^^ constant.character.escape.bsl
//                                                               ^ not:constant.character.escape.bsl
//                                                                ^ keyword.operator.bsl

    В = "многострочная
//      ^ string.quoted.double.bsl
    |строка
//  ^ string.quoted.double.bsl
    //|это комментарий
//      ^ comment.line.double-slash.bsl
    |// а это нет
//      ^ string.quoted.double.bsl
    |";
//   ^ string.quoted.double.bsl
//    ^ keyword.operator.bsl

    Г = "";
//      ^^ string.quoted.double.bsl

    ТекстЗапроса =
    "ВЫБРАТЬ
//  ^^ string.quoted.double.bsl
//   ^ keyword.control.sdbl
    |	Таблица.Поле КАК Поле,
    |	МАКСИМУМ(Таблица.Поле2) КАК Поле2
    |ИЗ
    |	Таблица КАК Таблица
    |ГДЕ
    |	Таблица.Поле = 0
    |	И Таблица.Поле <> ""Строка""
    |	И ВЫРАЗИТЬ(Таблица.Поле КАК СТРОКА) <> """"
    |	И Таблица.Поле <> ""Строка с экраннированной """" кавычкой""
    //|Закомментированная строка
//  ^ string.quoted.double.bsl comment.line.double-slash.bsl
    |// Закомметированная строка внутри запроса с кавычками ""ТЕКСТ""
//  ^ string.quoted.double.bsl
//  ^ not:comment.line.double-slash.sdbl
//   ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ comment.line.double-slash.sdbl
    |СГРУППИРОВАТЬ ПО
    |	Поле
    //|//АВТОУПОРЯДОЧИВАНИЕ";
//  ^^^^^^^^^^^^^^^^^^^^^^^^^ comment.line.double-slash.bsl
    |//АВТОУПОРЯДОЧИВАНИЕ";
//  ^^^^^^^^^^^^^^^^^^^^^^ string.quoted.double.bsl
//  ^ not:comment.line.double-slash.sdbl
//   ^^^^^^^^^^^^^^^^^^^^ comment.line.double-slash.sdbl
//                       ^ not:comment.line.double-slash.sdbl
//                        ^ keyword.operator.bsl

    // Проверка на корректность обработки FirstLineMatch и #include: source.sdbl
    СтрокаСоСловомВыбрать = "Some selected text";
//                                ^^^^^^ not:keyword.control.sdbl

    Число = 0.0 * 100;
//  ^ not:support.function.bsl
//          ^^^ constant.numeric.bsl
//              ^ keyword.operator.arithmetic.bsl

    Дата = '00010101000000';
//         ^^^^^^^^^^^^^^^^ constant.other.date.bsl
    КороткаяДата = '00010101';
//                 ^^^^^^^^^^ constant.other.date.bsl
    ДатаСРазделителями = '0001-01-01T00:00:00';
//                       ^^^^^^^^^^^^^^^^^^^^^ constant.other.date.bsl
    КороткаяДатаСРазделителями = '0001/01/01';
//                               ^^^^^^^^^^^^ constant.other.date.bsl
    СтрокаСДатойВнутри = "Литерал типа Дата: '00010101'";
//                                          ^^^^^^^^^^^^ string.quoted.double.bsl
//                                           ^^^^^^^^^^ not:constant.other.date.bsl

    Если А = 0 И НЕ Число <= 0 Тогда
//  ^ keyword.control.conditional.bsl
//         ^ keyword.operator.comparison.bsl
//           ^ constant.numeric.bsl
//             ^ keyword.operator.logical.bsl
//               ^^ keyword.operator.logical.bsl
//                        ^^ keyword.operator.comparison.bsl
//                             ^ keyword.control.conditional.bsl

        ОбычныйПараметр = Истина;
//                        ^ constant.language.bsl
    Иначе
//  ^ keyword.control.conditional.bsl
        ОбычныйПараметр = Ложь
    КонецЕсли;
//  ^ keyword.control.conditional.bsl

    Пока ЗначениеЗаполнено(Б) Цикл
//  ^ keyword.control.repeat.bsl
//       ^ support.function.bsl
//                        ^ punctuation.bracket.begin.bsl
//                         ^ not:punctuation.bracket.begin.bsl
//                          ^ punctuation.bracket.end.bsl
        Прервать;
//      ^ keyword.control.bsl
    КонецЦикла;
//  ^ keyword.control.repeat.bsl

    НевстроеннаяПроцедура();
//  ^ not:support.function.bsl

    НовыйОбъект = Новый ТаблицаЗначений;
//                ^^^^^ support.function.bsl
//                     ^ not:support.function.bsl
    НовыйОбъектСкобка = Новый("ТаблицаЗначений");
//                      ^^^^^ support.function.bsl
//                           ^ not:support.function.bsl

    ПрефиксЗначениеЗаполненоПостфикс = "";
//  ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ not:support.function.bsl

    // Проверка на корректность обработки начала и конца слова
    Объект.Сообщить().Если().Цикл().Новый;
//         ^^^^^^^^                 ^^^^^ not:support.function.bsl
//                    ^^^^ not:keyword.control.conditional.bsl
//                           ^^^^ not:keyword.control.repeat.bsl

    // Проверка подсветки глобальных свойств с точкой
    Справочники.ИмяСправочника.СоздатьЭлемент();
//  ^ support.class.bsl
    А = ХранилищеПользовательскихНастроекДинамическихСписков.Сохранить();
//      ^ support.variable.bsl

    А = 0;
//  ^ variable.assignment.bsl
//    ^ keyword.operator.assignment.bsl

    Б = А = 0;
//  ^ variable.assignment.bsl
//    ^ keyword.operator.assignment.bsl
//        ^ keyword.operator.comparison.bsl

    Если А = Б Тогда
//       ^ not:variable.assignment.bsl
//         ^ keyword.operator.comparison.bsl
    ИначеЕсли ЗначениеЗаполнено(А) = ЗначениеЗаполнено(Б) Тогда
//            ^ not:variable.assignment.bsl
//                                 ^ keyword.operator.comparison.bsl
    КонецЕсли;

    // TODO:
//     ^^^^	storage.type.class.todo

    Если А И
//       ^ not:variable.assignment.bsl
        Б = В Тогда
//      ^ not:variable.assignment.bsl       
        Б = 0;
//      ^ variable.assignment.bsl
    КонецЕсли;

КонецПроцедуры
// <- storage.type.bsl

Процедура НевстроеннаяПроцедура()
    Возврат;
//  ^ keyword.control.bsl
КонецПроцедуры

&Перед("ПередЗаписью")
// <- storage.type.annotation.bsl
// ^^^ storage.type.annotation.bsl
//     ^^^^^^^^^^^^^^ string.quoted.double.bsl
Процедура Расш1_ПередЗаписью()

КонецПроцедуры

#КонецЕсли
// <- keyword.other.preprocessor.bsl
// ^ keyword.other.preprocessor.bsl

#КонецОбласти
// <- keyword.other.section.bsl
// ^ keyword.other.section.bsl
````

## File: spec/fixtures/grammar/syntax_test_bsl.os
````
// SYNTAX TEST "source.bsl"
#native
// <- keyword.control.native.bsl

#stack
// <- keyword.control.stack.bsl

#Использовать cmdline
// <- keyword.control.import.bsl

Процедура САннотированнымиПараметрами(

  	&АннотацияДляПараметра
//  ^^^ storage.type.annotation.bsl
  	Знач Парам1,
//  ^ storage.modifier.bsl
//       ^ variable.parameter.bsl
    &АннотацияДляПараметра
//  ^^^ storage.type.annotation.bsl
    &АннотацияДляПараметра1
//  ^^^ storage.type.annotation.bsl
    &АннотацияДляПараметра2(СПараметрами = 3, 4, 5)
//  ^^^ storage.type.annotation.bsl
//                         ^ punctuation.bracket.begin.bsl
//                          ^^^ variable.annotation.bsl
//                                       ^ keyword.operator.assignment.bsl
//                                         ^ constant.numeric.bsl
//                                          ^ keyword.operator.bsl
//                                            ^ constant.numeric.bsl
//                                                ^ punctuation.bracket.end.bsl
    Знач Парам2,
//  ^ storage.modifier.bsl
//       ^ variable.parameter.bsl
    Парам3,
//  ^ variable.parameter.bsl
    Парам4 = Неопределено
//  ^ variable.parameter.bsl
) Экспорт
// <- punctuation.bracket.end.bsl
// ^ storage.modifier.bsl
КонецПроцедуры
// <- storage.type.bsl

&НаСервере
// <- storage.modifier.directive.bsl
// ^ storage.modifier.directive.bsl
&НаКлиентеНаСервереБезКонтекста
// <- storage.modifier.directive.bsl
// ^ storage.modifier.directive.bsl
&НаЧемУгодно(ДажеСПараметром = "Да", СПараметромБезЗначения, "Значение без параметра")
// <- storage.type.annotation.bsl
// ^ storage.type.annotation.bsl
//          ^ punctuation.bracket.begin.bsl
//           ^^^ variable.annotation.bsl
//                           ^ keyword.operator.assignment.bsl
//                             ^^^^ string.quoted.double.bsl
//                                 ^ keyword.operator.bsl
//                                   ^^^ variable.annotation.bsl
//                                                         ^ keyword.operator.bsl
//                                                           ^^^^ string.quoted.double.bsl
&НаЧемУгодно(ДажеДважды = Истина)
// <- storage.type.annotation.bsl
// ^ storage.type.annotation.bsl
//          ^ punctuation.bracket.begin.bsl
//           ^^^ variable.annotation.bsl
//                      ^ keyword.operator.assignment.bsl
//                        ^ constant.language.bsl
Процедура ТестДолжен_ПроверитьПолучениеАннотацийМетода() Экспорт

КонецПроцедуры
````

## File: spec/fixtures/grammar/syntax_test_sdbl.txt
````
// SYNTAX TEST "source.sdbl"
ВЫБРАТЬ
// <- keyword.control.sdbl
// Комментарий запроса
// <- comment.line.double-slash.sdbl
    "Многострочная
//  ^ string.quoted.double.sdbl
    // это Комментарий
//  ^ comment.line.double-slash.sdbl
    с экранированной "" кавычкой
//                   ^^ constant.character.escape.sdbl
    строка" КАК Поле,
//  ^^^^^^^ string.quoted.double.sdbl
//  ^ string.quoted.double.sdbl
//          ^^^ keyword.control.sdbl
//              ^ not:keyword.control.sdbl
//                  ^ keyword.operator.sdbl
    Неопределено КАК Поле2,
//  ^ constant.language.sdbl
    0.0 КАК ДробноеЧисло,
//  ^^^ constant.numeric.sdbl
    0 КАК ЦелоеЧисло,
//  ^ constant.numeric.sdbl
    ВЫБОР КОГДА НЕ 0 = 0 * 1 ТОГДА ИСТИНА ИНАЧЕ ЛОЖЬ КОНЕЦ КАК Условие,
//  ^^^^^ keyword.control.conditional.sdbl
//        ^^^^^ keyword.control.conditional.sdbl
//              ^^ keyword.operator.logical.sdbl
//                   ^ keyword.operator.comparison.sdbl
//                       ^ keyword.operator.arithmetic.sdbl
//                           ^^^^^ keyword.control.conditional.sdbl
//                                        ^^^^^ keyword.control.conditional.sdbl
//                                                   ^^^^^ keyword.control.conditional.sdbl
    ГОД(ДАТАВРЕМЯ(1, 1, 1)) КАК Функция,
//  ^^^ support.function.sdbl
//     ^ not:support.function.sdbl
//      ^ support.function.sdbl
    ВЫРАЗИТЬ(0 КАК Число) КАК Выражение,
//  ^ keyword.control.sdbl
//                 ^^^^^ support.type.sdbl
    ВЫБОР КОГДА Неопределено ССЫЛКА Справочник.Справочник1 ТОГДА ИСТИНА КОНЕЦ КАК Ссылка,
//                           ^^^^^^ keyword.operator.logical.sdbl
//                                                                                ^^^^^^ not:keyword.operator.logical.sdbl
    ВЫБОР КОГДА Справочник.Справочник2 Есть NULL ТОГДА 0 ИНАЧЕ Справочник.Количество КОНЕЦ КАК Количество,
//                                     ^^^^^^^^^ keyword.operator.logical.sdbl
    ВЫБОР КОГДА Справочник.Справочник2 Есть НЕ NULL ТОГДА Справочник.Количество ИНАЧЕ 0 КОНЕЦ КАК Количество1,
//                                     ^^^^^^^^^^^^ keyword.operator.logical.sdbl
    ВЫБОР КОГДА Справочник.Справочник2 Is NULL ТОГДА 0 ИНАЧЕ Справочник.Количество КОНЕЦ КАК kolvo,
//                                     ^^^^^^^ keyword.operator.logical.sdbl
    ВЫБОР КОГДА Справочник.Справочник2 Is NOT NULL ТОГДА Справочник.Количество ИНАЧЕ 0 КОНЕЦ КАК kolvo1,
//                                     ^^^^^^^^^^^ keyword.operator.logical.sdbl   

    &Параметр КАК Параметр
//  ^^^^^^^^^ variable.parameter.sdbl
````

## File: spec/language-1s-bsl-spec.coffee
````coffeescript
grammarTest = require 'atom-grammar-test'
path = require 'path'

describe "language-1c-bsl", ->

  beforeEach ->
    waitsForPromise ->
      atom.packages.activatePackage('1c-syntax')

  grammarTest path.join(__dirname, 'fixtures/grammar/syntax_test_bsl.bsl')
  grammarTest path.join(__dirname, 'fixtures/grammar/syntax_test_bsl.os')
  grammarTest path.join(__dirname, 'fixtures/grammar/syntax_test_sdbl.txt')
````

## File: src/ПарсингШаблонов/Form/Форма/form
````
{27,
{18,
{
{1,1,
{"ru","Парсинг шаблонов"}
},10,3},
{09ccdc77-ea1a-4a6d-ab1c-3435eada2433,
{1,
{
{13,1,
{3,4,
{0}
},
{3,4,
{0}
},
{7,3,0,1,100},0,
{3,3,
{-22}
},
{3,4,
{0}
},
{3,4,
{0}
},
{3,3,
{-7}
},
{3,3,
{-21}
},
{3,0,
{0},0,0,0,48312c09-257f-4b29-b280-284dd89efc1e},
{1,0},0,0},25,1,
{0,7,1},3,
{0,3,1},
{0,7,1},
{0,8,1},2,
{0,2,2},
{0,3,2},6,
{0,2,3},
{0,3,3},
{0,6,3},
{0,7,3},
{0,8,3},
{0,10,3},0,0,
{4,1,
{4,0,
{0},"",-1,-1,1,0,""},
{4,0,
{0},"",-1,-1,1,0,""},
{4,0,
{0},"",-1,-1,1,0,""}
},0,1,
{1,1,
{4,
{1,1,
{"ru","Страница1"}
},
{4,0,
{4,0,
{0},"",-1,-1,1,0,""},
{4,0,
{0},"",-1,-1,1,0,""},
{4,0,
{0},"",-1,-1,1,0,""}
},-1,1,1,"Страница1",1,
{3,4,
{0}
},
{3,4,
{0}
}
}
},1,1,0,4,
{2,8,1,1,1,0,0,0,0},
{2,33,0,1,2,0,0,0,0},
{2,392,1,1,3,0,0,8,0},
{2,285,0,1,4,0,0,33,0},0,4294967295,5,64,0,
{3,4,
{0}
},0,0,57,0},
{0}
},
{7,
{e69bf21d-97b2-4f37-86db-675aea9ec2cb,2,
{2,
{
{13,1,
{3,4,
{0}
},
{3,4,
{0}
},
{7,3,0,1,100},0,
{3,3,
{-22}
},
{3,4,
{0}
},
{3,4,
{0}
},
{3,4,
{0}
},
{3,3,
{-21}
},
{3,0,
{0},4,1,0,00000000-0000-0000-0000-000000000000},
{1,0},0,0},9,2,1,0,1,1,
{5,7f71de98-1a28-42be-9636-feb0c4ad2d6f,48,1,0,1,
{5,b78f2e80-ec68-11d4-9dcf-0050bae2bc79,4,0,0,
{0,0,
{0}
}
}
},b78f2e80-ec68-11d4-9dcf-0050bae2bc79,4,9d0a2e40-b978-11d4-84b6-008048da06df,0,0,0}
},
{8,0,0,400,25,1,
{0,
{2,-1,6,0},
{2,-1,6,0}
},
{0,
{2,2,0,25},
{2,-1,6,0}
},
{0,
{2,0,2,0},
{2,-1,6,0}
},
{0,
{2,0,3,0},
{2,-1,6,0}
},
{0,
{2,-1,6,0},
{2,-1,6,0}
},
{0,
{2,-1,6,0},
{2,-1,6,0}
},1,
{0,2,1},0,0,0,0,0,0,0,1,1,0},
{14,"КоманднаяПанель1",0,0,0,0},
{0}
},
{e69bf21d-97b2-4f37-86db-675aea9ec2cb,3,
{2,
{
{13,1,
{3,4,
{0}
},
{3,4,
{0}
},
{7,3,0,1,100},0,
{3,3,
{-22}
},
{3,4,
{0}
},
{3,4,
{0}
},
{3,4,
{0}
},
{3,3,
{-21}
},
{3,0,
{0},7,1,0,00000000-0000-0000-0000-000000000000},
{1,0},0,0},9,2,0,2,0,1,
{5,a9c5b27b-f50a-44ed-9596-b2d4305835c4,5,1,5,
{6,f27d7c5b-0dff-40e4-938f-fc621d2d78f7,1,fbe38877-b914-4fd5-8540-07dde06ba2e1,
{6,2,00000000-0000-0000-0000-000000000000,142,
{1,0,357c6a54-357d-425d-a2bd-22f4f6e86c87,2147483647,0},0,1},0},
{6,4f12828b-26db-4341-be8d-4fce344eed6c,1,e1692cc2-605b-4535-84dd-28440238746c,
{3,"ОсновныеДействияФормыВыгрузить",
{1,"ОсновныеДействияФормыВыгрузить",
{1,2,
{"ru","Выгрузить"},
{"en","Выгрузить"}
},
{1,2,
{"ru","Выгрузить"},
{"en","Выгрузить"}
},
{1,2,
{"ru","Выгрузить"},
{"en","Выгрузить"}
},
{4,0,
{0},"",-1,-1,1,0,""},
{0,0,0}
}
},0},
{6,522adfd5-6137-43e9-8e90-1ed58ef0b67c,1,abde0c9a-18a6-4e0c-bbaa-af26b911b3e6,
{1,9d0a2e40-b978-11d4-84b6-008048da06df,0},0},
{6,9602b1ff-3511-4db7-9090-814e1ed7cd62,1,e1692cc2-605b-4535-84dd-28440238746c,
{3,"ОсновныеДействияФормыЗагрузить",
{1,"ОсновныеДействияФормыЗагрузить",
{1,2,
{"ru","Загрузить"},
{"en","Загрузить"}
},
{1,2,
{"ru","Загрузить"},
{"en","Загрузить"}
},
{1,2,
{"ru","Загрузить"},
{"en","Загрузить"}
},
{4,0,
{0},"",-1,-1,1,0,""},
{0,0,0}
}
},0},
{6,7362d0d5-7c3d-4d83-8c9a-fef13da7707e,1,e1692cc2-605b-4535-84dd-28440238746c,
{3,"КнопкаВыполнитьНажатие",
{1,"КнопкаВыполнитьНажатие",
{1,2,
{"ru","Кнопка выполнить нажатие"},
{"en","Кнопка выполнить нажатие"}
},
{1,2,
{"ru","Кнопка выполнить нажатие"},
{"en","Кнопка выполнить нажатие"}
},
{1,2,
{"ru","Кнопка выполнить нажатие"},
{"en","Кнопка выполнить нажатие"}
},
{4,0,
{0},"",-1,-1,1,0,""},
{0,0,0}
}
},0},1,
{5,b78f2e80-ec68-11d4-9dcf-0050bae2bc79,4,0,5,4f12828b-26db-4341-be8d-4fce344eed6c,
{8,"Выгрузить",0,1,
{1,2,
{"ru","Выгрузить"},
{"en","Выгрузить"}
},0,a9c5b27b-f50a-44ed-9596-b2d4305835c4,5,1e2,0,0,1,0,0,0,0},9602b1ff-3511-4db7-9090-814e1ed7cd62,
{8,"Загрузить",0,1,
{1,2,
{"ru","Загрузить"},
{"en","Загрузить"}
},0,a9c5b27b-f50a-44ed-9596-b2d4305835c4,4,1e2,0,0,1,0,0,0,0},7362d0d5-7c3d-4d83-8c9a-fef13da7707e,
{8,"ОсновныеДействияФормыВыполнить",0,1,
{1,2,
{"ru","Заполнить список шаблонов"},
{"en","Выполнить"}
},1,a9c5b27b-f50a-44ed-9596-b2d4305835c4,1,1e2,0,1,1,0,1,0,0},522adfd5-6137-43e9-8e90-1ed58ef0b67c,
{8,"Разделитель",0,1,
{1,0},0,a9c5b27b-f50a-44ed-9596-b2d4305835c4,2,1e2,2,1,1,0,1,0,0},f27d7c5b-0dff-40e4-938f-fc621d2d78f7,
{8,"ОсновныеДействияФормыЗакрыть",0,1,
{1,2,
{"ru","Закрыть"},
{"en","Закрыть"}
},1,a9c5b27b-f50a-44ed-9596-b2d4305835c4,3,1e2,0,1,1,0,1,0,0},
{-1,0,
{0}
}
}
},b78f2e80-ec68-11d4-9dcf-0050bae2bc79,4,24fe3d03-dcf5-4ccf-aba0-c0b0120b84a5,1,0,0}
},
{8,0,293,400,318,1,
{0,
{2,3,1,-25},
{2,-1,6,0}
},
{0,
{2,0,1,0},
{2,-1,6,0}
},
{0,
{2,0,2,0},
{2,-1,6,0}
},
{0,
{2,0,3,0},
{2,-1,6,0}
},
{0,
{2,-1,6,0},
{2,-1,6,0}
},
{0,
{2,-1,6,0},
{2,-1,6,0}
},1,
{0,3,1},1,
{0,3,0},0,0,0,0,0,1,7,1,1},
{14,"ОсновныеДействияФормы",0,0,0,0},
{0}
},
{ea83fe3a-ac3c-4cce-8045-3dddf35b28b1,6,
{5,
{"Pattern",
{"#",e603c0f2-92fb-4d47-8f38-a44a381cf235}
},
{
{13,1,
{3,4,
{0}
},
{3,4,
{0}
},
{7,3,0,1,100},0,
{3,3,
{-22}
},
{3,4,
{0}
},
{3,4,
{0}
},
{3,3,
{-7}
},
{3,3,
{-21}
},
{3,1,
{-18},0,0,0},
{1,0},0,0},
{17,117644833,
{3,4,
{0}
},
{3,4,
{0}
},
{3,4,
{0}
},
{3,4,
{0}
},
{3,0,
{12741203}
},
{3,3,
{-15}
},
{3,3,
{-13}
},2,2,0,0,0,0,0,1,1,
{7,2,0,
{-20},1,100},
{7,2,0,
{-20},1,100},2,0,1,
{0},0,0,0,0,0,0,0}
},
{9ab3fa70-d2e0-4e44-baac-730682272ed2,
{4,1,1,
{0}
}
},
{0}
},
{8,8,33,392,140,1,
{0,
{2,-1,6,0},
{2,-1,6,0}
},
{0,
{2,7,0,-2},
{2,-1,6,0}
},
{0,
{2,-1,6,0},
{2,-1,6,0}
},
{0,
{2,0,3,-8},
{2,-1,6,0}
},
{0,
{2,-1,6,0},
{2,-1,6,0}
},
{0,
{2,-1,6,0},
{2,-1,6,0}
},0,0,0,0,0,0,0,3,2,0,0},
{14,"ДеревоДанных",4294967295,0,0,0},
{0}
},
{36e52348-5d60-4770-8e89-a16ed50a2006,7,
{0,
{
{13,1,
{3,4,
{0}
},
{3,4,
{0}
},
{7,3,0,1,100},1,
{3,3,
{-22}
},
{3,4,
{0}
},
{3,4,
{0}
},
{3,3,
{-7}
},
{3,3,
{-21}
},
{3,0,
{-18},0,0,0,48312c09-257f-4b29-b280-284dd89efc1e},
{1,0},0,0},2,1,0}
},
{8,8,142,392,146,1,
{0,
{2,7,1,-4},
{2,-1,6,0}
},
{0,
{2,0,0,146},
{2,0,1,-172}
},
{0,
{2,-1,6,0},
{2,-1,6,0}
},
{0,
{2,0,3,-8},
{2,-1,6,0}
},
{0,
{2,-1,6,0},
{2,-1,6,0}
},
{0,
{2,-1,6,0},
{2,-1,6,0}
},1,
{0,6,1},2,
{0,7,0},
{0,8,0},0,0,0,0,0,2,3,0,0},
{14,"Разделитель1",4294967295,0,0,0},
{0}
},
{ea83fe3a-ac3c-4cce-8045-3dddf35b28b1,8,
{5,
{"Pattern",
{"#",b58d94e1-a555-4045-aab3-dbfd55d727d7}
},
{
{13,1,
{3,4,
{0}
},
{3,4,
{0}
},
{7,3,0,1,100},0,
{3,3,
{-22}
},
{3,4,
{0}
},
{3,4,
{0}
},
{3,3,
{-7}
},
{3,3,
{-21}
},
{3,1,
{-18},0,0,0},
{1,0},0,0},
{17,117578765,
{3,4,
{0}
},
{3,4,
{0}
},
{3,4,
{0}
},
{3,4,
{0}
},
{3,0,
{12741203}
},
{3,3,
{-15}
},
{3,3,
{-13}
},2,2,0,0,0,0,0,1,1,
{7,2,0,
{-20},1,100},
{7,2,0,
{-20},1,100},2,0,1,
{6,
{c2cf1953-2796-4fe2-b78c-ff84140b124e,
{1,
{8,
{16,
{1,1,
{"ru","N"}
},
{1,0},
{1,0},28,0,-2,-1,-1,12590594,
{4,0,
{0},"",-1,-1,1,0,""},
{4,0,
{0},"",-1,-1,1,0,""},
{4,0,
{0},"",-1,-1,1,0,""},16,16,d2314b5d-8da4-4e0f-822b-45e7500eae09,
{3,4,
{0}
},
{3,4,
{0}
},
{3,4,
{0}
},
{3,4,
{0}
},
{3,4,
{0}
},
{3,4,
{0}
},
{7,3,0,1,100},
{7,3,0,1,100},
{7,3,0,1,100},1,0,0,4,0,"НомерСтроки",
{},4,1,
{1,0},
{"Pattern"},0,1,00000000-0000-0000-0000-000000000000},
{-2},
{-1},
{-1}
},0,0}
},
{c2cf1953-2796-4fe2-b78c-ff84140b124e,
{1,
{8,
{16,
{1,2,
{"ru","Название"},
{"en","Название"}
},
{1,0},
{1,0},1e2,1,0,-1,-1,12590592,
{4,0,
{0},"",-1,-1,1,0,""},
{4,0,
{0},"",-1,-1,1,0,""},
{4,0,
{0},"",-1,-1,1,0,""},16,16,d2314b5d-8da4-4e0f-822b-45e7500eae09,
{3,4,
{0}
},
{3,4,
{0}
},
{3,4,
{0}
},
{3,4,
{0}
},
{3,4,
{0}
},
{3,4,
{0}
},
{7,3,0,1,100},
{7,3,0,1,100},
{7,3,0,1,100},1,0,0,4,0,"Название",
{},15,0,
{1,0},
{"Pattern",
{"S"}
},0,1,381ed624-9217-4e63-85db-c4c3cb87daae,
{
{#base64:AgFTS2/0iI3BTqDV67a9oKcNfVDBDcIwDIQvUpfIO5Fip23iLZAQAxTolwfqr8pk
PBgJsQGJ3ZbSCpqozt3Z8Tmv7Ya/5/3Rky52vdo3XdferorBQcViF/NRNjgNGTld
5mBHdYm9dtqmVLA2pgNnuBwM4q+aNZYKvyQQPgy7MRByl7SYBc1N0w+JaRBxWHNU
ijl1VHGKSn0lJXrIsqwZyDvrSor+qNMNa3NzQ7X3HqEap+KZqPF16S5ogFoyZdWi
CYGcwWBPZwKqGvLSfenfygT8jsON3BLEihiIbw==},0}
},
{0,eaceaa7f-8004-44c0-adda-37146abefa19},
{-1},
{-1}
},0,0}
},
{c2cf1953-2796-4fe2-b78c-ff84140b124e,
{1,
{8,
{16,
{1,2,
{"ru","Это группа"},
{"en","ЭтоГруппа"}
},
{1,0},
{1,0},1e2,2,1,-1,-1,12590592,
{4,0,
{0},"",-1,-1,1,0,""},
{4,0,
{0},"",-1,-1,1,0,""},
{4,0,
{0},"",-1,-1,1,0,""},16,16,d2314b5d-8da4-4e0f-822b-45e7500eae09,
{3,4,
{0}
},
{3,4,
{0}
},
{3,4,
{0}
},
{3,4,
{0}
},
{3,4,
{0}
},
{3,4,
{0}
},
{7,3,0,1,100},
{7,3,0,1,100},
{7,3,0,1,100},1,0,0,4,0,"ЭтоГруппа",
{},15,0,
{1,0},
{"Pattern",
{"N",1,0,1}
},0,1,381ed624-9217-4e63-85db-c4c3cb87daae,
{
{#base64:AgFTS2/0iI3BTqDV67a9oKcNfU87DsIwDIW1Ui+R2ZHipG3qSyAWDlCgKwPqVuVk
DByJkZXYaQO0giSy4+fPe35uN3Iet/tIUBaj2nfD0F8vSoKdAgQDGMoiMJAeuohG
76BiZ+bsMvbguBnQmBA/UuHYaWt/9azj1OGXgMU3Imo0tswSr6AIQhqNpQR/XcwW
I6OIUwcVsle8OebyCE9VRnIa+XFepaY/2TxhLe5TUOO9t1jPW8lO1PmmcmerkXrS
Vd1b3bbktG3N8URIdUc+sS/1M7XQxXHTRKHEJCUJCC8=},0}
},
{0,c85a225f-76d7-4074-8f46-970b8157f93f},
{-1},
{-1}
},0,0}
},
{c2cf1953-2796-4fe2-b78c-ff84140b124e,
{1,
{8,
{16,
{1,2,
{"ru","Предопределенный"},
{"en","Предопределенный"}
},
{1,0},
{1,0},1e2,3,2,-1,-1,12590592,
{4,0,
{0},"",-1,-1,1,0,""},
{4,0,
{0},"",-1,-1,1,0,""},
{4,0,
{0},"",-1,-1,1,0,""},16,16,d2314b5d-8da4-4e0f-822b-45e7500eae09,
{3,4,
{0}
},
{3,4,
{0}
},
{3,4,
{0}
},
{3,4,
{0}
},
{3,4,
{0}
},
{3,4,
{0}
},
{7,3,0,1,100},
{7,3,0,1,100},
{7,3,0,1,100},1,0,0,4,0,"Предопределенный",
{},15,0,
{1,0},
{"Pattern",
{"N",1,0,1}
},0,1,381ed624-9217-4e63-85db-c4c3cb87daae,
{
{#base64:AgFTS2/0iI3BTqDV67a9oKcNfU87DsIwDIW1Ui+R2ZHipG3qSyAWDlCgKwPqVuVk
DByJkZXYaQO0giSy4+fPe35uN3Iet/tIUBaj2nfD0F8vSoKdAgQDGMoiMJAeuohG
76BiZ+bsMvbguBnQmBA/UuHYaWt/9azj1OGXgMU3Imo0tswSr6AIQhqNpQR/XcwW
I6OIUwcVsle8OebyCE9VRnIa+XFepaY/2TxhLe5TUOO9t1jPW8lO1PmmcmerkXrS
Vd1b3bbktG3N8URIdUc+sS/1M7XQxXHTRKHEJCUJCC8=},0}
},
{0,e792f055-6634-4833-9fc1-f4de5a612c04},
{-1},
{-1}
},0,0}
},
{c2cf1953-2796-4fe2-b78c-ff84140b124e,
{1,
{8,
{16,
{1,2,
{"ru","Заменять строку"},
{"en","ЗаменятьСтроку"}
},
{1,0},
{1,0},1e2,4,3,-1,-1,12590592,
{4,0,
{0},"",-1,-1,1,0,""},
{4,0,
{0},"",-1,-1,1,0,""},
{4,0,
{0},"",-1,-1,1,0,""},16,16,d2314b5d-8da4-4e0f-822b-45e7500eae09,
{3,4,
{0}
},
{3,4,
{0}
},
{3,4,
{0}
},
{3,4,
{0}
},
{3,4,
{0}
},
{3,4,
{0}
},
{7,3,0,1,100},
{7,3,0,1,100},
{7,3,0,1,100},1,0,0,4,0,"ЗаменятьСтроку",
{},15,0,
{1,0},
{"Pattern",
{"S"}
},0,1,381ed624-9217-4e63-85db-c4c3cb87daae,
{
{#base64:AgFTS2/0iI3BTqDV67a9oKcNfVDBDcIwDIQvUpfIO5Fip23iLZAQAxTolwfqr8pk
PBgJsQGJ3ZbSCpqozt3Z8Tmv7Ya/5/3Rky52vdo3XdferorBQcViF/NRNjgNGTld
5mBHdYm9dtqmVLA2pgNnuBwM4q+aNZYKvyQQPgy7MRByl7SYBc1N0w+JaRBxWHNU
ijl1VHGKSn0lJXrIsqwZyDvrSor+qNMNa3NzQ7X3HqEap+KZqPF16S5ogFoyZdWi
CYGcwWBPZwKqGvLSfenfygT8jsON3BLEihiIbw==},0}
},
{0,7b435acd-51df-4567-9c4b-931a05668148},
{-1},
{-1}
},0,0}
},
{c2cf1953-2796-4fe2-b78c-ff84140b124e,
{1,
{8,
{16,
{1,2,
{"ru","Шаблон"},
{"en","Шаблон"}
},
{1,0},
{1,0},1e2,5,4,-1,-1,12590592,
{4,0,
{0},"",-1,-1,1,0,""},
{4,0,
{0},"",-1,-1,1,0,""},
{4,0,
{0},"",-1,-1,1,0,""},16,16,d2314b5d-8da4-4e0f-822b-45e7500eae09,
{3,4,
{0}
},
{3,4,
{0}
},
{3,4,
{0}
},
{3,4,
{0}
},
{3,4,
{0}
},
{3,4,
{0}
},
{7,3,0,1,100},
{7,3,0,1,100},
{7,3,0,1,100},1,0,0,4,0,"Шаблон",
{},15,0,
{1,0},
{"Pattern",
{"S"}
},0,1,381ed624-9217-4e63-85db-c4c3cb87daae,
{
{#base64:AgFTS2/0iI3BTqDV67a9oKcNfVDBDcIwDIQvUpfIO5Fip23iLZAQAxTolwfqr8pk
PBgJsQGJ3ZbSCpqozt3Z8Tmv7Ya/5/3Rky52vdo3XdferorBQcViF/NRNjgNGTld
5mBHdYm9dtqmVLA2pgNnuBwM4q+aNZYKvyQQPgy7MRByl7SYBc1N0w+JaRBxWHNU
ijl1VHGKSn0lJXrIsqwZyDvrSor+qNMNa3NzQ7X3HqEap+KZqPF16S5ogFoyZdWi
CYGcwWBPZwKqGvLSfenfygT8jsON3BLEihiIbw==},0}
},
{0,ce09648e-2701-4fbd-bb3d-c67ff9132ced},
{-1},
{-1}
},0,0}
}
},0,0,0,0,0,0,0}
},
{51d1e122-c0f3-496f-901e-806df8206ba9,
{2,1,
{0,1}
}
},
{0}
},
{8,8,149,392,259,1,
{0,
{2,7,1,3},
{2,-1,6,0}
},
{0,
{2,0,1,-59},
{2,-1,6,0}
},
{0,
{2,-1,6,0},
{2,-1,6,0}
},
{0,
{2,0,3,-8},
{2,-1,6,0}
},
{0,
{2,-1,6,0},
{2,-1,6,0}
},
{0,
{2,-1,6,0},
{2,-1,6,0}
},0,2,
{0,9,0},
{0,10,0},0,0,0,0,0,4,4,0,0},
{14,"ТаблицаШаблонов",4294967295,0,0,0},
{0}
},
{0fc7e20d-f241-460c-bdf4-5ad88e5474a5,9,
{3,
{
{13,1,
{3,4,
{0}
},
{3,4,
{0}
},
{7,3,0,1,100},0,
{3,3,
{-22}
},
{3,4,
{0}
},
{3,4,
{0}
},
{3,3,
{-7}
},
{3,3,
{-21}
},
{3,0,
{0},0,0,0,48312c09-257f-4b29-b280-284dd89efc1e},
{1,0},0,0},10,
{1,1,
{"ru","Выгрузить в файл:"}
},0,1,0,0,0,
{0,0,0},0,
{1,0},1,
{4,0,
{4,0,
{0},"",-1,-1,1,0,""},
{4,0,
{0},"",-1,-1,1,0,""},
{4,0,
{0},"",-1,-1,1,0,""}
},4,0,0,0},
{0}
},
{8,8,266,104,285,1,
{0,
{2,8,1,7},
{2,-1,6,0}
},
{0,
{2,9,0,19},
{2,-1,6,0}
},
{0,
{2,-1,6,0},
{2,-1,6,0}
},
{0,
{2,9,2,96},
{2,-1,6,0}
},
{0,
{2,-1,6,0},
{2,-1,6,0}
},
{0,
{2,-1,6,0},
{2,-1,6,0}
},1,
{0,9,1},0,1,
{0,9,3},0,0,0,0,5,5,0,0},
{14,"НадписьВыгрузитьВФайл",4294967295,0,0,0},
{0}
},
{381ed624-9217-4e63-85db-c4c3cb87daae,10,
{9,
{"Pattern",
{"S"}
},
{
{
{13,1,
{3,4,
{0}
},
{3,4,
{0}
},
{7,3,0,1,100},0,
{3,3,
{-22}
},
{3,4,
{0}
},
{3,4,
{0}
},
{3,3,
{-7}
},
{3,3,
{-21}
},
{3,1,
{-18},0,0,0},
{1,0},0,0},29,0,0,1,0,0,1,0,0,0,1,0,0,0,0,0,4,0,
{"U"},
{"U"},"",0,1,0,0,0,0,
{4,0,
{0},"",-1,-1,1,0,""},
{4,0,
{0},"",-1,-1,1,0,""},0,0,0,
{0,0,0},
{1,0},0,0,0,0,0,0,0,16777215}
},
{1,
{9a7643d2-19e9-45e2-8893-280bc9195a97,
{4,
{"U"},
{"U"},0,"",0,0}
}
},
{1,
{2,e1692cc2-605b-4535-84dd-28440238746c,
{3,"ВыгрузитьВФайлНачалоВыбора",
{1,"ВыгрузитьВФайлНачалоВыбора",
{1,2,
{"ru","Выгрузить в файл начало выбора"},
{"en","Выгрузить в файл начало выбора"}
},
{1,2,
{"ru","Выгрузить в файл начало выбора"},
{"en","Выгрузить в файл начало выбора"}
},
{1,2,
{"ru","Выгрузить в файл начало выбора"},
{"en","Выгрузить в файл начало выбора"}
},
{4,0,
{0},"",-1,-1,1,0,""},
{0,0,0}
}
}
}
},0,1,0,
{1,0},0},
{8,109,264,392,285,1,
{0,
{2,8,1,5},
{2,-1,6,0}
},
{0,
{2,10,0,21},
{2,-1,6,0}
},
{0,
{2,-1,6,0},
{2,-1,6,0}
},
{0,
{2,0,3,-8},
{2,-1,6,0}
},
{0,
{2,-1,6,0},
{2,-1,6,0}
},
{0,
{2,-1,6,0},
{2,-1,6,0}
},1,
{0,10,1},0,0,0,0,0,0,6,6,0,0},
{14,"ВыгрузитьВФайл",4294967295,0,0,0},
{0}
}
}
},400,318,1,0,1,4,4,92,400,318,96},
{
{1},6,
{3,
{
{1},0,0,1,"ОбработкаОбъект",
{"Pattern",
{"#",7d04ea5b-5eaf-46c2-a476-3a789e029f64}
}
},
{
{3},1,0,1,"ДеревоДанных",
{"Pattern",
{"#",e603c0f2-92fb-4d47-8f38-a44a381cf235}
}
},
{
{5},1,0,1,"ВыгрузитьВФайл",
{"Pattern",
{"S"}
}
}
},
{3,
{6,
{1,
{3}
}
},
{8,
{2,
{1},
{0,cde12599-0469-4970-8826-6d28875c58ee}
}
},
{10,
{1,
{5}
}
}
}
},
{59d6c227-97d3-46f6-84a0-584c5a2807e1,1,
{2,0,
{0,0},
{0},1}
},
{2,
{70001,e1692cc2-605b-4535-84dd-28440238746c,
{3,"ПриОткрытии",
{1,"ПриОткрытии",
{1,2,
{"ru","При открытии"},
{"en","При открытии"}
},
{1,2,
{"ru","При открытии"},
{"en","При открытии"}
},
{1,2,
{"ru","При открытии"},
{"en","При открытии"}
},
{4,0,
{0},"",-1,-1,1,0,""},
{0,0,0}
}
}
},
{70003,e1692cc2-605b-4535-84dd-28440238746c,
{3,"ПриЗакрытии",
{1,"ПриЗакрытии",
{1,2,
{"ru","При закрытии"},
{"en","При закрытии"}
},
{1,2,
{"ru","При закрытии"},
{"en","При закрытии"}
},
{1,2,
{"ru","При закрытии"},
{"en","При закрытии"}
},
{4,0,
{0},"",-1,-1,1,0,""},
{0,0,0}
}
}
}
},1,4,1,0,0,0,
{0},
{0},
{4,0,
{4,0,
{0},"",-1,-1,1,0,""},
{4,0,
{0},"",-1,-1,1,0,""},
{4,0,
{0},"",-1,-1,1,0,""}
},1,2,0,0,1,1}
````

## File: src/ПарсингШаблонов/Form/Форма/module
````
Перем ФайлШаблонов;
Перем СтруктураШаблона;

Процедура КнопкаВыполнитьНажатие(Кнопка)
	ТаблицаШаблонов.Очистить();
	Для Каждого Строка Из ДеревоДанных.Строки Цикл
		Перебор(Строка);
	КонецЦикла;
	
КонецПроцедуры

Процедура Перебор(СтрокаРодителя)
	
	Для Каждого ПодчСтрока Из СтрокаРодителя.Строки Цикл
		Если СтрокаРодителя.Строки.Индекс(ПодчСтрока) = 0 И ПодчСтрока.БазовыйТип = "Строка"  Тогда
			СтрокаШаблонов = ТаблицаШаблонов.Добавить();
		КонецЕсли;
		Если СтрокаШаблонов<>Неопределено Тогда
			СтрокаШаблонов[СтруктураШаблона.Получить(СтрокаРодителя.Строки.Индекс(ПодчСтрока))] = ПодчСтрока.Значение;
		КонецЕсли;
		Перебор(ПодчСтрока);
	КонецЦикла;
	
КонецПроцедуры

Процедура ОсновныеДействияФормыЗагрузить(Кнопка)
	
	ДиалогВыбораФайла = Новый ДиалогВыбораФайла(РежимДиалогаВыбораФайла.Открытие);
	ДиалогВыбораФайла.Фильтр = "Дерево значений(*.ДЗ)|*.ДЗ";
	Если ДиалогВыбораФайла.Выбрать() Тогда
		ФайлШаблонов = ДиалогВыбораФайла.ПолноеИмяФайла;
		ДеревоДанных = ЗначениеИзФайла(ФайлШаблонов);
		ЭлементыФормы.ДеревоДанных.СоздатьКолонки();
		ЭлементыФормы.ДеревоДанных.НачальноеОтображениеДерева = НачальноеОтображениеДерева.РаскрыватьВсеУровни;
	КонецЕсли; 
	
КонецПроцедуры

Процедура ПриЗакрытии()
	СохранитьЗначение("ПарсингШаблонов|ФайлШаблонов",ФайлШаблонов);
	СохранитьЗначение("ПарсингШаблонов|ВыгрузитьВФайл",ВыгрузитьВФайл);
КонецПроцедуры

Процедура ПриОткрытии()
	ФайлШаблонов = ВосстановитьЗначение("ПарсингШаблонов|ФайлШаблонов");
	ВыгрузитьВФайл = ВосстановитьЗначение("ПарсингШаблонов|ВыгрузитьВФайл");
	Файл = Новый Файл(ФайлШаблонов);
	Если ФайлШаблонов<>Неопределено И Файл.Существует() Тогда
		ДеревоДанных = ЗначениеИзФайла(ФайлШаблонов);
		ЭлементыФормы.ДеревоДанных.СоздатьКолонки();
		ЭлементыФормы.ДеревоДанных.НачальноеОтображениеДерева = НачальноеОтображениеДерева.РаскрыватьВсеУровни;
	КонецЕсли;
	СтруктураШаблона = Новый Массив;
	СтруктураШаблона.Добавить("Название");
	СтруктураШаблона.Добавить("ЭтоГруппа");
	СтруктураШаблона.Добавить("Предопределенный");
	СтруктураШаблона.Добавить("ЗаменятьСтроку");
	СтруктураШаблона.Добавить("Шаблон");
	
КонецПроцедуры

Процедура ВыгрузитьВФайлНачалоВыбора(Элемент, СтандартнаяОбработка)
	
	ДиалогВыбораФайла = Новый ДиалогВыбораФайла(РежимДиалогаВыбораФайла.Сохранение);
	ДиалогВыбораФайла.Заголовок = "Выберите файл для сохранения.";
	
	Если ДиалогВыбораФайла.Выбрать() Тогда
		ВыгрузитьВФайл = ДиалогВыбораФайла.ПолноеИмяФайла;
	КонецЕсли;
	
КонецПроцедуры


Процедура ОсновныеДействияФормыВыгрузить(Кнопка)
	
	Текст = Новый ЗаписьТекста(ВыгрузитьВФайл, КодировкаТекста.UTF8, , , Символы.ПС);
	//Текст.ЗаписатьСтроку("%YAML 1.2");
	//Текст.ЗаписатьСтроку("---");
	Текст.ЗаписатьСтроку("");

	Для каждого СтрокаШаблонов Из ТаблицаШаблонов Цикл
		Если СтрокаШаблонов.ЭтоГруппа<>1 Тогда
			ЗаписатьШаблон(СтрокаШаблонов,Текст);
		КонецЕсли;
	КонецЦикла;
	
	Текст.Закрыть();
	
КонецПроцедуры

Процедура ЗаписатьШаблон(СтрокаШаблонов,Текст)
		
	//  snippet:
	//    description: Для Каждого
	//    tabTrigger: для каждого
	//    scope: source.bsl
	//    content: |+
	//      "Вкусный 
	//      сочный
	//      сниппет c $0 позиционированием курсора
	//      и $1 двумя $2 параметрами,
	//	    	иногда с отступами,
	//	    	которые оформляются жесткими табами
	//      и могут заканчиваться в любом месте" 
	
	Текст.ЗаписатьСтроку("- description: " + СтрокаШаблонов.Название);
	Текст.ЗаписатьСтроку("  tabTrigger: " + СтрЗаменить(СтрЗаменить(СтрЗаменить(СтрокаШаблонов.ЗаменятьСтроку,"[",""),"]","")," ",""));
	Текст.ЗаписатьСтроку("  scope: source.bsl");
	Текст.ЗаписатьСтроку(СформироватьПолеContent(СтрокаШаблонов.Шаблон)); 
	
КонецПроцедуры

Функция СформироватьПолеContent(Шаблон)
	
	СтрокаСПараметрами = ПроставитьНомераПараметров(СтрЗаменить(Шаблон,"<?>","$0"));
	Если СтрЧислоСтрок(СтрокаСПараметрами) = 1 Тогда
		СтрокаContent = "  content: """ + СтрокаСПараметрами + """";
	Иначе
		
		СтрокаСОтступами = "";
		Для сч = 1 по СтрЧислоСтрок(СтрокаСПараметрами) Цикл
			
			СтрокаСОтступами = СтрокаСОтступами + "    " + СтрПолучитьСтроку(СтрокаСПараметрами, сч) + Символы.ПС;
			
		КонецЦикла; 	
		УдалитьПоследнийСимволВСтроке(СтрокаСОтступами, 1);
		
		СтрокаContent = "  content: |+" + Символы.ПС + СтрокаСОтступами;
		
	КонецЕсли;
	
	Возврат СтрокаContent;
	
КонецФункции

Процедура УдалитьПоследнийСимволВСтроке(Текст, ЧислоСимволов = 1)
	
	Текст = Лев(Текст, СтрДлина(Текст) - ЧислоСимволов);
	
КонецПроцедуры 

Функция ПроставитьНомераПараметров(Знач Шаблон)
	РегулярноеВыражение = Новый COMОбъект("VBScript.RegExp");
	РегулярноеВыражение.IgnoreCase=истина;
	РегулярноеВыражение.Global=истина;
	РегулярноеВыражение.Multiline=истина;
	РегулярноеВыражение.Pattern="<\?""?([^"",]*)""?([^>]*)>";
	НомерПараметра = 1;
	Matches=РегулярноеВыражение.Execute(Шаблон); //,"$ "+НомерПараметра+" $1");
	Для Каждого Match Из Matches Цикл
		Шаблон = СтрЗаменить(Шаблон,Match.Value,?(Match.SubMatches(0)<>"","${"+НомерПараметра+":"+СтрЗаменить(ТРег(Match.SubMatches(0))," ","")+"}","$"+НомерПараметра));
		НомерПараметра = НомерПараметра + 1;
	КонецЦикла;
	
	Если СтрЧислоСтрок(Шаблон) = 1 Тогда
		Шаблон = СтрЗаменить(Шаблон,"""","\""");
	КонецЕсли;
	
	Возврат Шаблон;
	
КонецФункции
````

## File: src/ПарсингШаблонов/und/c7f82df0-acb9-467e-8a57-9d52da6eb739
````
{1,
{c7f82df0-acb9-467e-8a57-9d52da6eb739},1,
{c3831ec8-d8d5-4f93-8a22-f9bfae07327f,
{1,
{4,7d04ea5b-5eaf-46c2-a476-3a789e029f64,80e87145-a8cf-449d-9563-3321c7370d0e,
{0,
{1,
{0,0,1e5ec09c-39a3-480e-b477-1b3a9563d9bc},"ПарсингШаблонов",
{1,"ru","Парсинг шаблонов"},"",0,0}
},f424619e-fce5-41ee-824f-7ba103c3d624,"",00000000-0000-0000-0000-000000000000},4,
{2bcef0d1-0981-11d6-b9b8-0050bae0a95d,1,
{
{0,
{11,b58d94e1-a555-4045-aab3-dbfd55d727d7,dc575711-9246-4898-89d2-856abe4158d0,98c830a7-d572-49d8-b396-180f34b939cd,688d2f12-4c8c-4215-a681-1c755a37524f,
{0,
{1,
{0,0,cde12599-0469-4970-8826-6d28875c58ee},"ТаблицаШаблонов",
{1,"ru","Таблица шаблонов"},"",0,0}
},0,
{1,
{1,1,
{-3},510405d3-2a0c-4fea-960a-7fee59b32f9b,
{12,23,1183c14f-f814-49c6-9233-a3c26b3f64cf,
{"#",9ad557b1-249e-48dc-824b-3e149ecf10a6,
{3,0,0}
},2723eb98-b4c1-498a-a6f3-70444757902f,
{"#",98ea8e5a-b586-442b-b944-6e3447734aa7,0},2bbba66b-fabf-4863-8ba3-54b3c64c896e,
{"B",0},2c8143d5-4248-4c43-8bfb-307c0be2e415,
{"B",0},33c74a4d-561f-4bc0-9eaa-8d21c893c0a9,
{"#",ad3615c5-aae6-4725-89be-91827523abd9,
{ad3615c5-aae6-4725-89be-91827523abd9,0}
},3eaf5a8b-06d6-47b0-ac7d-a9698247f499,
{"U"},4690ff70-e3fa-4914-9127-6a9acc5fc949,
{"#",87024738-fc2a-4436-ada1-df79d395c424,
{0}
},4de03908-56f4-4396-a61e-17253afca9ac,
{"B",0},580c29e2-8af4-4258-882a-7cf8073e61c8,
{"#",87024738-fc2a-4436-ada1-df79d395c424,
{0}
},6c4f7074-e7d4-48eb-b31b-132873666262,
{"#",157fa490-4ce9-11d4-9415-008048da11f9,
{1,00000000-0000-0000-0000-000000000000}
},6e3a1131-37a3-4da5-8895-572d9d0c9db6,
{"#",ace3fd07-11b2-477e-ab7f-36f0ea37c8dd,
{ace3fd07-11b2-477e-ab7f-36f0ea37c8dd,2}
},7ba608f2-e654-42a3-8885-334fe88ca910,
{"#",12ca4003-ac70-450e-b897-37faf86bd313,0},88149a78-9448-4767-867b-0e650d165d2e,
{"#",87024738-fc2a-4436-ada1-df79d395c424,
{0}
},90ae4b5d-e0fd-49ef-a008-d67c1e75038c,
{"B",0},b02800e9-a8d1-42ab-9a12-f673e92be968,
{"B",0},c65a541f-0b91-4f33-bc88-fbaaa57f9992,
{"U"},cf4abea3-37b2-11d4-940f-008048da11f9,
{"#",87024738-fc2a-4436-ada1-df79d395c424,
{0}
},cf4abea4-37b2-11d4-940f-008048da11f9,
{"S",""},d4232326-022b-421e-b6d3-88e418f74327,
{"#",3b8e6bdd-d648-49d5-af2f-d46d84f87dd5,
{3b8e6bdd-d648-49d5-af2f-d46d84f87dd5,1}
},e3da683b-c54a-457a-a243-b9b4f9bf76dd,
{"#",b76a58b9-2a56-4e46-bb31-8e04ad9f31ae,
{5004,0}
},e6b3f5f3-bdf3-4ad0-bc60-7323b3feb208,
{"U"},f49e4ced-4033-4e6c-8755-9fbaaccd6078,
{"S",""},fcf503b8-1c06-454a-970c-06413e64aee5,
{"#",f2eaae14-91a7-47b9-9d69-097877f41580,
{0,0}
}
}
}
},
{0}
}
},1,
{5d24a9d1-098e-11d6-b9b8-0050bae0a95d,5,
{
{0,
{27,
{2,
{1,
{0,0,eaceaa7f-8004-44c0-adda-37146abefa19},"Название",
{1,"ru","Название"},"",0,0},
{"Pattern",
{"S"}
}
},0,
{0},
{0},0,"",0,
{"U"},
{"U"},0,00000000-0000-0000-0000-000000000000,2,0,
{5004,0},
{3,0,0},
{0,0},0,
{0},
{"S",""},0,0,0}
},0},
{
{0,
{27,
{2,
{1,
{0,0,c85a225f-76d7-4074-8f46-970b8157f93f},"ЭтоГруппа",
{1,"ru","Это группа"},"",0,0},
{"Pattern",
{"N",1,0,1}
}
},0,
{0},
{0},0,"",0,
{"U"},
{"U"},0,00000000-0000-0000-0000-000000000000,2,0,
{5004,0},
{3,0,0},
{0,0},0,
{0},
{"S",""},0,0,0}
},0},
{
{0,
{27,
{2,
{1,
{0,0,e792f055-6634-4833-9fc1-f4de5a612c04},"Предопределенный",
{1,"ru","Предопределенный"},"",0,0},
{"Pattern",
{"N",1,0,1}
}
},0,
{0},
{0},0,"",0,
{"U"},
{"U"},0,00000000-0000-0000-0000-000000000000,2,0,
{5004,0},
{3,0,0},
{0,0},0,
{0},
{"S",""},0,0,0}
},0},
{
{0,
{27,
{2,
{1,
{0,0,7b435acd-51df-4567-9c4b-931a05668148},"ЗаменятьСтроку",
{1,"ru","Заменять строку"},"",0,0},
{"Pattern",
{"S"}
}
},0,
{0},
{0},0,"",0,
{"U"},
{"U"},0,00000000-0000-0000-0000-000000000000,2,0,
{5004,0},
{3,0,0},
{0,0},0,
{0},
{"S",""},0,0,0}
},0},
{
{0,
{27,
{2,
{1,
{0,0,ce09648e-2701-4fbd-bb3d-c67ff9132ced},"Шаблон",
{1,"ru","Шаблон"},"",0,0},
{"Pattern",
{"S"}
}
},0,
{0},
{0},0,"",0,
{"U"},
{"U"},0,00000000-0000-0000-0000-000000000000,2,0,
{5004,0},
{3,0,0},
{0,0},0,
{0},
{"S",""},0,0,0}
},0}
}
}
},
{3daea016-69b7-4ed4-9453-127911372fe6,0},
{d5b0e5ed-256d-401c-9c36-f630cafd8a62,1,f424619e-fce5-41ee-824f-7ba103c3d624},
{ec6bb5e5-b7a8-4d75-bec9-658107a699cf,0}
}
}
}
````

## File: src/ПарсингШаблонов/und/copyinfo
````
{4,
{8,
{1e5ec09c-39a3-480e-b477-1b3a9563d9bc,1e5ec09c-39a3-480e-b477-1b3a9563d9bc,1,
{c3831ec8-d8d5-4f93-8a22-f9bfae07327f,"ПарсингШаблонов"}
},
{7b435acd-51df-4567-9c4b-931a05668148,7b435acd-51df-4567-9c4b-931a05668148,2,
{2bcef0d1-0981-11d6-b9b8-0050bae0a95d,"ТаблицаШаблонов"},
{5d24a9d1-098e-11d6-b9b8-0050bae0a95d,"ЗаменятьСтроку"}
},
{c85a225f-76d7-4074-8f46-970b8157f93f,c85a225f-76d7-4074-8f46-970b8157f93f,2,
{2bcef0d1-0981-11d6-b9b8-0050bae0a95d,"ТаблицаШаблонов"},
{5d24a9d1-098e-11d6-b9b8-0050bae0a95d,"ЭтоГруппа"}
},
{cde12599-0469-4970-8826-6d28875c58ee,cde12599-0469-4970-8826-6d28875c58ee,1,
{2bcef0d1-0981-11d6-b9b8-0050bae0a95d,"ТаблицаШаблонов"}
},
{ce09648e-2701-4fbd-bb3d-c67ff9132ced,ce09648e-2701-4fbd-bb3d-c67ff9132ced,2,
{2bcef0d1-0981-11d6-b9b8-0050bae0a95d,"ТаблицаШаблонов"},
{5d24a9d1-098e-11d6-b9b8-0050bae0a95d,"Шаблон"}
},
{e792f055-6634-4833-9fc1-f4de5a612c04,e792f055-6634-4833-9fc1-f4de5a612c04,2,
{2bcef0d1-0981-11d6-b9b8-0050bae0a95d,"ТаблицаШаблонов"},
{5d24a9d1-098e-11d6-b9b8-0050bae0a95d,"Предопределенный"}
},
{eaceaa7f-8004-44c0-adda-37146abefa19,eaceaa7f-8004-44c0-adda-37146abefa19,2,
{2bcef0d1-0981-11d6-b9b8-0050bae0a95d,"ТаблицаШаблонов"},
{5d24a9d1-098e-11d6-b9b8-0050bae0a95d,"Название"}
},
{f424619e-fce5-41ee-824f-7ba103c3d624,f424619e-fce5-41ee-824f-7ba103c3d624,1,
{d5b0e5ed-256d-401c-9c36-f630cafd8a62,"Форма"}
}
},
{2,
{7d04ea5b-5eaf-46c2-a476-3a789e029f64,1e5ec09c-39a3-480e-b477-1b3a9563d9bc,0},
{b58d94e1-a555-4045-aab3-dbfd55d727d7,cde12599-0469-4970-8826-6d28875c58ee,0}
},
{1,
{
{0,cde12599-0469-4970-8826-6d28875c58ee},7d04ea5b-5eaf-46c2-a476-3a789e029f64,
{-1}
}
},
{0,0},
{0}
}
````

## File: src/ПарсингШаблонов/und/f424619e-fce5-41ee-824f-7ba103c3d624
````
{1,
{1,
{0,
{12,
{1,
{0,0,f424619e-fce5-41ee-824f-7ba103c3d624},"Форма",
{1,"ru","Форма"},"",0,1,32e087ab-1491-49b6-aba7-43571b41ac2b,3},0,0,
{2,
{"#",1708fdaa-cbce-4289-b373-07a5a74bee91,1},
{"#",1708fdaa-cbce-4289-b373-07a5a74bee91,2}
}
},
{0}
}
},0}
````

## File: src/ПарсингШаблонов/und/root
````
{2,c7f82df0-acb9-467e-8a57-9d52da6eb739,}
````

## File: src/ПарсингШаблонов/und/version
````
{
{216,0}
}
````

## File: src/ПарсингШаблонов/und/versions
````
{1,8,"",2b8544c9-9c13-493b-8366-39741024a020,"c7f82df0-acb9-467e-8a57-9d52da6eb739",c7b406f6-9055-48b5-8143-c1af4a9aef7a,"copyinfo",aa1631a4-e0b2-43ef-a242-c82d702bff5d,"f424619e-fce5-41ee-824f-7ba103c3d624",308f611d-d18b-4672-abab-06182721a753,"f424619e-fce5-41ee-824f-7ba103c3d624.0",c36bbc25-9d65-4813-a360-f274fd57ddda,"root",c3c38178-62ed-4434-8569-59f644fdc4a5,"version",3fe2b057-4fed-4028-8f2a-ae3fc98667d0,"versions",79240192-cc9d-43b6-b87e-f8a584f9730f}
````

## File: src/ПарсингШаблонов/maps.txt
````

````

## File: src/ПарсингШаблонов/renames.txt
````
c7f82df0-acb9-467e-8a57-9d52da6eb739-->und\c7f82df0-acb9-467e-8a57-9d52da6eb739
copyinfo-->und\copyinfo
f424619e-fce5-41ee-824f-7ba103c3d624-->und\f424619e-fce5-41ee-824f-7ba103c3d624
f424619e-fce5-41ee-824f-7ba103c3d624.0-->Form\Форма
root-->und\root
version-->und\version
versions-->und\versions
````

## File: src/РазборВДерево/Form/Форма/form
````
{27,
{16,
{
{1,1,
{"ru","Разбор в дерево"}
},51,3},
{09ccdc77-ea1a-4a6d-ab1c-3435eada2433,
{1,
{
{13,1,
{3,4,
{0}
},
{3,4,
{0}
},
{7,3,0,1,100},0,
{3,3,
{-22}
},
{3,4,
{0}
},
{3,4,
{0}
},
{3,3,
{-7}
},
{3,3,
{-21}
},
{3,0,
{0},0,0,0,48312c09-257f-4b29-b280-284dd89efc1e},
{1,0},0,0},25,0,3,
{0,3,1},
{0,9,1},
{0,28,0},1,
{0,2,2},6,
{0,2,3},
{0,3,2},
{0,3,3},
{0,5,3},
{0,9,3},
{0,28,3},0,0,
{4,1,
{3,0,
{0},"",-1,-1,1,0},
{3,0,
{0},"",-1,-1,1,0},
{3,0,
{0},"",-1,-1,1,0}
},0,1,
{1,1,
{4,
{1,1,
{"ru","Команды"}
},
{4,0,
{3,0,
{0},"",-1,-1,1,0},
{3,0,
{0},"",-1,-1,1,0},
{3,0,
{0},"",-1,-1,1,0}
},-1,1,1,"Команды",1,
{3,4,
{0}
},
{3,4,
{0}
}
}
},1,0,0,4,
{2,8,1,1,1,0,0,0,0},
{2,29,0,1,2,0,0,0,0},
{2,482,1,1,3,0,0,5,0},
{2,178,0,1,4,0,0,28,0},0,4294967295,5,64,0,
{3,4,
{0}
},0,0,57,0},
{0}
},
{7,
{e69bf21d-97b2-4f37-86db-675aea9ec2cb,2,
{2,
{
{13,1,
{3,4,
{0}
},
{3,4,
{0}
},
{7,3,0,1,100},0,
{3,3,
{-22}
},
{3,4,
{0}
},
{3,4,
{0}
},
{3,4,
{0}
},
{3,3,
{-21}
},
{3,0,
{0},4,1,0,00000000-0000-0000-0000-000000000000},
{1,0},0,0},9,2,1,0,1,1,
{5,11925f73-2c1c-4825-b2d9-761324bdd73b,437,1,0,1,
{5,b78f2e80-ec68-11d4-9dcf-0050bae2bc79,4,0,0,
{0,0,
{0}
}
}
},b78f2e80-ec68-11d4-9dcf-0050bae2bc79,4,9d0a2e40-b978-11d4-84b6-008048da06df,0,0,0}
},
{8,0,0,482,25,1,
{0,
{2,-1,6,0},
{2,-1,6,0}
},
{0,
{2,2,0,25},
{2,-1,6,0}
},
{0,
{2,0,2,0},
{2,-1,6,0}
},
{0,
{2,0,3,-5},
{2,-1,6,0}
},
{0,
{2,-1,6,0},
{2,-1,6,0}
},
{0,
{2,-1,6,0},
{2,-1,6,0}
},1,
{0,2,1},0,0,0,0,0,0,1,6,1,0},
{14,"КоманднаяПанель1",0,0,0,0},
{0}
},
{e69bf21d-97b2-4f37-86db-675aea9ec2cb,3,
{2,
{
{13,1,
{3,4,
{0}
},
{3,4,
{0}
},
{7,3,0,1,100},0,
{3,3,
{-22}
},
{3,4,
{0}
},
{3,4,
{0}
},
{3,4,
{0}
},
{3,3,
{-21}
},
{3,0,
{0},7,1,0,00000000-0000-0000-0000-000000000000},
{1,0},0,0},9,2,0,2,0,1,
{5,a4c07762-6a08-4c8d-bf45-babf700e895b,9,1,4,
{6,81de6b2a-ca04-43a2-99d1-f7abc8e6db05,1,e1692cc2-605b-4535-84dd-28440238746c,
{3,"ОсновныеДействияФормыРазобратьСОпределениемТипов",
{1,"ОсновныеДействияФормыРазобратьСОпределениемТипов",
{1,2,
{"ru","Разобрать с определением типов"},
{"en","Разобрать с определением типов"}
},
{1,2,
{"ru","Разобрать с определением типов"},
{"en","Разобрать с определением типов"}
},
{1,2,
{"ru","Разобрать с определением типов"},
{"en","Разобрать с определением типов"}
},
{3,0,
{0},"",-1,-1,1,0},
{0,0,0}
}
},0},
{6,f90d7f7a-8d2e-483c-b22d-5332200561d0,1,e1692cc2-605b-4535-84dd-28440238746c,
{3,"ОсновныеДействияФормыСохранить",
{1,"ОсновныеДействияФормыСохранить",
{1,2,
{"ru","Сохранить"},
{"en","Сохранить"}
},
{1,2,
{"ru","Сохранить"},
{"en","Сохранить"}
},
{1,2,
{"ru","Сохранить"},
{"en","Сохранить"}
},
{3,0,
{0},"",-1,-1,1,0},
{0,0,0}
}
},0},
{6,3aa28ff5-ac76-4b8e-b0d5-0d93427e8a44,1,fbe38877-b914-4fd5-8540-07dde06ba2e1,
{6,2,00000000-0000-0000-0000-000000000000,142,
{1,0,357c6a54-357d-425d-a2bd-22f4f6e86c87,2147483647,0},0,1},0},
{6,7e49ae9e-87ef-462e-aa91-5256fd2c4883,1,abde0c9a-18a6-4e0c-bbaa-af26b911b3e6,
{1,9d0a2e40-b978-11d4-84b6-008048da06df,0},0},1,
{5,b78f2e80-ec68-11d4-9dcf-0050bae2bc79,4,0,4,f90d7f7a-8d2e-483c-b22d-5332200561d0,
{8,"Сохранить",0,1,
{1,2,
{"ru","Сохранить"},
{"en","Сохранить"}
},0,a4c07762-6a08-4c8d-bf45-babf700e895b,9,1e2,0,0,1,0,0,0,0},81de6b2a-ca04-43a2-99d1-f7abc8e6db05,
{8,"РазобратьСОпределениемТипов",0,1,
{1,2,
{"ru","Разобрать в дерево"},
{"en","Разобрать с определением типов"}
},1,a4c07762-6a08-4c8d-bf45-babf700e895b,5,1e2,0,0,1,0,0,0,0},7e49ae9e-87ef-462e-aa91-5256fd2c4883,
{8,"Разделитель",0,1,
{1,0},0,a4c07762-6a08-4c8d-bf45-babf700e895b,2,1e2,2,1,1,0,0,0,0},3aa28ff5-ac76-4b8e-b0d5-0d93427e8a44,
{8,"ОсновныеДействияФормыЗакрыть",0,1,
{1,1,
{"ru","Закрыть"}
},1,a4c07762-6a08-4c8d-bf45-babf700e895b,3,1e2,0,1,1,0,0,0,0},
{-1,0,
{0}
}
}
},b78f2e80-ec68-11d4-9dcf-0050bae2bc79,4,874be2b3-9400-40c0-a856-e9103176e7d0,5,0,0}
},
{8,197,181,482,206,1,
{0,
{2,3,1,-25},
{2,-1,6,0}
},
{0,
{2,0,1,0},
{2,-1,6,0}
},
{0,
{2,0,3,-290},
{2,-1,6,0}
},
{0,
{2,0,3,-5},
{2,-1,6,0}
},
{0,
{2,-1,6,0},
{2,-1,6,0}
},
{0,
{2,-1,6,0},
{2,-1,6,0}
},1,
{0,3,1},1,
{0,3,0},0,0,0,0,0,2,4,1,1},
{14,"ОсновныеДействияФормы",0,0,0,0},
{0}
},
{0fc7e20d-f241-460c-bdf4-5ad88e5474a5,4,
{3,
{
{13,1,
{3,4,
{0}
},
{3,4,
{0}
},
{7,3,0,1,100},0,
{3,3,
{-22}
},
{3,4,
{0}
},
{3,4,
{0}
},
{3,3,
{-7}
},
{3,3,
{-21}
},
{3,0,
{0},0,0,0,48312c09-257f-4b29-b280-284dd89efc1e},
{1,0},0,0},8,
{1,1,
{"ru","Файл:"}
},0,1,0,0,0,
{0,0,0},0,
{1,0},1,
{4,0,
{3,0,
{0},"",-1,-1,1,0},
{3,0,
{0},"",-1,-1,1,0},
{3,0,
{0},"",-1,-1,1,0}
},4,0},
{0}
},
{8,8,29,46,48,1,
{0,
{2,-1,6,0},
{2,-1,6,0}
},
{0,
{2,4,0,19},
{2,-1,6,0}
},
{0,
{2,-1,6,0},
{2,-1,6,0}
},
{0,
{2,4,2,38},
{2,-1,6,0}
},
{0,
{2,-1,6,0},
{2,-1,6,0}
},
{0,
{2,-1,6,0},
{2,-1,6,0}
},1,
{0,4,1},0,1,
{0,4,3},0,0,0,0,3,1,0,0},
{14,"НадписьФайл",4294967295,0,0,0},
{0}
},
{381ed624-9217-4e63-85db-c4c3cb87daae,5,
{9,
{"Pattern",
{"S",255,1}
},
{
{
{13,1,
{3,4,
{0}
},
{3,4,
{0}
},
{7,3,0,1,100},0,
{3,3,
{-22}
},
{3,4,
{0}
},
{3,4,
{0}
},
{3,3,
{-7}
},
{3,3,
{-21}
},
{3,1,
{-18},0,0,0},
{1,1,
{"ru","Файл"}
},0,0},29,0,0,1,0,0,1,0,0,0,1,0,0,255,0,0,4,0,
{"U"},
{"U"},"",0,1,0,0,0,0,
{3,0,
{0},"",-1,-1,1,0},
{3,0,
{0},"",-1,-1,1,0},0,0,0,
{0,0,0},
{1,0},0,0,0,0,0,0,0,16777215}
},
{1,
{9a7643d2-19e9-45e2-8893-280bc9195a97,
{4,
{"U"},
{"U"},0,"",0,0}
}
},
{2,
{2,e1692cc2-605b-4535-84dd-28440238746c,
{3,"ФайлНачалоВыбора",
{1,"ФайлНачалоВыбора",
{1,2,
{"ru","Файл начало выбора"},
{"en","Файл начало выбора"}
},
{1,2,
{"ru","Файл начало выбора"},
{"en","Файл начало выбора"}
},
{1,2,
{"ru","Файл начало выбора"},
{"en","Файл начало выбора"}
},
{3,0,
{0},"",-1,-1,1,0},
{0,0,0}
}
}
},
{2147483647,e1692cc2-605b-4535-84dd-28440238746c,
{3,"ФайлПриИзменении",
{1,"ФайлПриИзменении",
{1,2,
{"ru","Файл при изменении"},
{"en","Файл при изменении"}
},
{1,2,
{"ru","Файл при изменении"},
{"en","Файл при изменении"}
},
{1,2,
{"ru","Файл при изменении"},
{"en","Файл при изменении"}
},
{3,0,
{0},"",-1,-1,1,0},
{0,0,0}
}
}
}
},0,1,0,
{1,0},0},
{8,46,29,482,48,1,
{0,
{2,-1,6,0},
{2,-1,6,0}
},
{0,
{2,5,0,19},
{2,-1,6,0}
},
{0,
{2,-1,6,0},
{2,-1,6,0}
},
{0,
{2,0,3,-5},
{2,-1,6,0}
},
{0,
{2,-1,6,0},
{2,-1,6,0}
},
{0,
{2,-1,6,0},
{2,-1,6,0}
},1,
{0,5,1},0,0,0,0,0,0,4,2,0,0},
{14,"Файл",4294967295,0,0,0},
{0}
},
{ea83fe3a-ac3c-4cce-8045-3dddf35b28b1,9,
{5,
{"Pattern",
{"#",e603c0f2-92fb-4d47-8f38-a44a381cf235}
},
{
{13,1,
{3,4,
{0}
},
{3,4,
{0}
},
{7,3,0,1,100},0,
{3,3,
{-22}
},
{3,4,
{0}
},
{3,4,
{0}
},
{3,3,
{-7}
},
{3,3,
{-21}
},
{3,1,
{-18},0,0,0},
{1,1,
{"ru","Дерево"}
},0,0},
{15,117644833,
{3,4,
{0}
},
{3,4,
{0}
},
{3,4,
{0}
},
{3,4,
{0}
},
{3,3,
{-14}
},
{3,3,
{-15}
},
{3,3,
{-13}
},2,2,0,0,0,0,0,1,1,
{7,2,0,
{-20},1,100},
{7,2,0,
{-20},1,100},0,0,1,
{0},0,0,0,0}
},
{9ab3fa70-d2e0-4e44-baac-730682272ed2,
{4,1,1,
{0}
}
},
{1,
{35,e1692cc2-605b-4535-84dd-28440238746c,
{3,"ДеревоПриАктивизацииСтроки",
{1,"ДеревоПриАктивизацииСтроки",
{1,2,
{"ru","Дерево при активизации строки"},
{"en","Дерево при активизации строки"}
},
{1,2,
{"ru","Дерево при активизации строки"},
{"en","Дерево при активизации строки"}
},
{1,2,
{"ru","Дерево при активизации строки"},
{"en","Дерево при активизации строки"}
},
{3,0,
{0},"",-1,-1,1,0},
{0,0,0}
}
}
}
}
},
{8,8,53,482,178,1,
{0,
{2,-1,6,0},
{2,-1,6,0}
},
{0,
{2,0,1,-28},
{2,-1,6,0}
},
{0,
{2,-1,6,0},
{2,-1,6,0}
},
{0,
{2,0,3,-5},
{2,-1,6,0}
},
{0,
{2,-1,6,0},
{2,-1,6,0}
},
{0,
{2,-1,6,0},
{2,-1,6,0}
},0,0,0,0,0,0,0,5,3,0,0},
{14,"Дерево",4294967295,0,0,0},
{0}
},
{381ed624-9217-4e63-85db-c4c3cb87daae,28,
{9,
{"Pattern",
{"S"}
},
{
{
{13,1,
{3,4,
{0}
},
{3,4,
{0}
},
{7,3,0,1,100},0,
{3,3,
{-22}
},
{3,4,
{0}
},
{3,4,
{0}
},
{3,3,
{-7}
},
{3,3,
{-21}
},
{3,1,
{-18},0,0,0},
{1,0},0,0},29,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,4,0,
{"U"},
{"U"},"",0,1,0,0,0,0,
{3,0,
{0},"",-1,-1,1,0},
{3,0,
{0},"",-1,-1,1,0},0,0,0,
{0,0,0},
{1,0},0,0,0,0,0,0,0,16777215}
},
{1,
{9a7643d2-19e9-45e2-8893-280bc9195a97,
{4,
{"U"},
{"U"},0,"",0,0}
}
},
{1,
{2147483647,e1692cc2-605b-4535-84dd-28440238746c,
{3,"ПолеВводаТекущийИндексПриИзменении",
{1,"ПолеВводаТекущийИндексПриИзменении",
{1,2,
{"ru","Поле ввода текущий индекс при изменении"},
{"en","Поле ввода текущий индекс при изменении"}
},
{1,2,
{"ru","Поле ввода текущий индекс при изменении"},
{"en","Поле ввода текущий индекс при изменении"}
},
{1,2,
{"ru","Поле ввода текущий индекс при изменении"},
{"en","Поле ввода текущий индекс при изменении"}
},
{3,0,
{0},"",-1,-1,1,0},
{0,0,0}
}
}
}
},0,0,0,
{1,0},0},
{8,8,184,192,203,1,
{0,
{2,0,1,-22},
{2,-1,6,0}
},
{0,
{2,28,0,19},
{2,-1,6,0}
},
{0,
{2,-1,6,0},
{2,-1,6,0}
},
{0,
{2,0,3,-295},
{2,-1,6,0}
},
{0,
{2,-1,6,0},
{2,-1,6,0}
},
{0,
{2,-1,6,0},
{2,-1,6,0}
},1,
{0,28,1},0,0,0,0,0,0,6,5,1,1},
{14,"ПолеВводаТекущийИндекс",4294967295,0,0,0},
{0}
},
{6ff79819-710e-4145-97cd-1618da79e3e2,51,
{1,
{
{13,1,
{3,4,
{0}
},
{3,4,
{0}
},
{7,3,0,1,100},1,
{3,3,
{-22}
},
{3,4,
{0}
},
{3,4,
{0}
},
{3,3,
{-7}
},
{3,3,
{-21}
},
{3,0,
{0},0,0,0,48312c09-257f-4b29-b280-284dd89efc1e},
{1,0},0,0},13,
{1,1,
{"ru","Кнопка1"}
},1,1,0,0,0,
{3,0,
{0},"",-1,-1,1,0},
{0,0,0},0,0,0,0,0},
{0}
},
{8,396,2,449,21,1,
{0,
{2,-1,6,0},
{2,-1,6,0}
},
{0,
{2,51,0,19},
{2,-1,6,0}
},
{0,
{2,-1,6,0},
{2,-1,6,0}
},
{0,
{2,51,2,53},
{2,-1,6,0}
},
{0,
{2,-1,6,0},
{2,-1,6,0}
},
{0,
{2,-1,6,0},
{2,-1,6,0}
},1,
{0,51,1},0,1,
{0,51,3},0,0,0,0,0,7,0,0},
{14,"Кнопка1",4294967295,0,0,0},
{0}
}
}
},487,206,1,0,1,4,4,297},
{
{0},25,
{2,
{
{0},0,0,1,"ОбработкаОбъект",
{"Pattern",
{"#",75c8c918-9750-4a6e-b4e5-6555bd801788}
}
},
{
{10},1,0,1,"ТекущийИндекс",
{"Pattern",
{"S"}
}
}
},
{3,
{5,
{2,
{0},
{0,06786bca-849f-45f9-8a83-08d2e2b217f7}
}
},
{9,
{2,
{0},
{0,3bcbd6d7-e66c-4891-be28-bff44c20177c}
}
},
{28,
{1,
{10}
}
}
}
},
{59d6c227-97d3-46f6-84a0-584c5a2807e1,1,
{2,1,
{0,1,
{"#",91f722a0-4cc1-11d6-a3c9-0050bae0a776,
{3,06786bca-849f-45f9-8a83-08d2e2b217f7,"Файл",0}
}
},
{0},1}
},
{2,
{70000,e1692cc2-605b-4535-84dd-28440238746c,
{3,"ПередОткрытием",
{1,"ПередОткрытием",
{1,2,
{"ru","Перед открытием"},
{"en","Перед открытием"}
},
{1,2,
{"ru","Перед открытием"},
{"en","Перед открытием"}
},
{1,2,
{"ru","Перед открытием"},
{"en","Перед открытием"}
},
{3,0,
{0},"",-1,-1,1,0},
{0,0,0}
}
}
},
{70001,e1692cc2-605b-4535-84dd-28440238746c,
{3,"ПриОткрытии",
{1,"ПриОткрытии",
{1,2,
{"ru","При открытии"},
{"en","При открытии"}
},
{1,2,
{"ru","При открытии"},
{"en","При открытии"}
},
{1,2,
{"ru","При открытии"},
{"en","При открытии"}
},
{3,0,
{0},"",-1,-1,1,0},
{0,0,0}
}
}
}
},1,4,1,0,0,0,
{0},
{0},
{4,0,
{3,1,
{0,093dd4ed-e03c-4fc6-a95a-01f51379cccf},"",-1,-1,1,0},
{3,0,
{0},"",-1,-1,1,0},
{3,0,
{0},"",-1,-1,1,0}
},1,2,0,0,1,1}
````

## File: src/РазборВДерево/Form/Форма/module
````
Перем БазовыеТипыПустое;
Перем БазовыеТипыЧисло;
Перем БазовыеТипыСтрока;
Перем БазовыеТипыУникальныйИдентификатор;
Перем БазовыеТипыСсылка;
Перем БазовыеТипыДвоичныеДанные;
Перем БазовыеТипыДвоичныеДанные82;
Перем БазовыеТипыЧислоСПоказателем;
Перем БазовыеТипыСписок;
Перем БазовыеТипыНеизвестно;

Перем RegExp;

Перем ТипСтрока;
Перем ТипЧисло;
Перем ТипДата;
Перем ТипУИД;
Перем ТипБулево;

Процедура ОсновныеДействияФормыРазобратьСОпределениемТипов(Кнопка)
	
	Если ЭтаФорма.ТекущийЭлемент = ЭлементыФормы.ПолеВводаТекущийИндекс и ЭлементыФормы.ПолеВводаТекущийИндекс.ВыделенныйТекст<>"" Тогда
		ЭлементыФормы.ПолеВводаТекущийИндекс.Значение=ЭлементыФормы.ПолеВводаТекущийИндекс.ВыделенныйТекст;
		Возврат;
	КонецЕсли;
	
	ТекИндекс = "";
	стр = Файл;
	тпоз = 0;
	поз = Найти(стр, "\");
	Пока поз > 0 Цикл
		тпоз = тпоз + поз;
		стр = Сред(стр, поз + 1);
		поз = Найти(стр, "\");
	КонецЦикла;
	
	поз = Найти(стр, ":");
	Если поз > 0 Тогда
		тпоз = тпоз + поз;
		ТекИндекс = Сред(Файл, тпоз + 1);
		Файл = Лев(Файл, тпоз - 1);
	КонецЕсли;
	
	оФайл = Новый Файл(Файл);
	Если Не оФайл.Существует() Тогда
		Сообщить("Файл """ + Файл + """ не существует!", СтатусСообщения.Важное);
		Возврат;
	КонецЕсли;
	Текст = Новый ТекстовыйДокумент;
	Текст.Прочитать(Файл);
	
	//ОбщаяОбработка = Обработки.Общая.Создать();
	//ОбщаяОбработка.ТекстВДерево(Текст, Дерево);
	ТекстВДерево(Текст, Дерево);
	ЭлементыФормы.Дерево.СоздатьКолонки();
	
	Если Не ПустаяСтрока(ТекИндекс) Тогда
		ТекущийИндекс = ТекИндекс;
		ПолеВводаТекущийИндексПриИзменении(ЭлементыФормы.ПолеВводаТекущийИндекс);
	КонецЕсли;
КонецПроцедуры

Процедура ДеревоПриАктивизацииСтроки(Элемент)
	ТекущийИндекс = "";
	ТекСтрока = ЭлементыФормы.Дерево.ТекущаяСтрока;
	ТекущийИндекс = "";
	Пока ТекСтрока <> Неопределено Цикл
		СтрокиРодителя = ?(ТекСтрока.Родитель = Неопределено, Дерево.Строки, ТекСтрока.Родитель.Строки);
		ТекущийИндекс = Строка(СтрокиРодителя.Индекс(ТекСтрока)) + ?(ПустаяСтрока(ТекущийИндекс), "", ":" + ТекущийИндекс);
		ТекСтрока = ТекСтрока.Родитель;
	КонецЦикла;
КонецПроцедуры

Процедура ФайлНачалоВыбора(Элемент, СтандартнаяОбработка)
	Диалог = Новый ДиалогВыбораФайла(РежимДиалогаВыбораФайла.Открытие);
	Если Диалог.Выбрать() Тогда
		Файл = Диалог.ПолноеИмяФайла;
	КонецЕсли;
КонецПроцедуры

Процедура ПолеВводаТекущийИндексПриИзменении(Элемент)
	Если ПустаяСтрока(ТекущийИндекс) Тогда
		Возврат;
	КонецЕсли;
	ТекСтрока = Дерево;
	
	стр = ТекущийИндекс;
	
	поз = Найти(стр, ":");
	Пока поз > 0 Цикл
		стрч = Лев(стр, поз - 1);
		стр = Сред(стр, поз + 1);
		Попытка
			Ин = + стрч;
			ТекСтрока = ТекСтрока.Строки[Ин];
		Исключение
		КонецПопытки;
		поз = Найти(стр, ":");
	КонецЦикла;
	Попытка
		Ин = + стр;
		ТекСтрока = ТекСтрока.Строки[Ин];
	Исключение
	КонецПопытки;
	
	Если ТекСтрока = Дерево Тогда
		Возврат;
	КонецЕсли;
	
	ЭлементыФормы.Дерево.ТекущаяСтрока = ТекСтрока;
	Если ЭлементыФормы.Дерево.ТекущаяКолонка = Неопределено Тогда
		ЭлементыФормы.Дерево.ТекущаяКолонка = ЭлементыФормы.Дерево.Колонки[0];
	КонецЕсли;
КонецПроцедуры

Процедура ФайлПриИзменении(Элемент)
	
	ОсновныеДействияФормыРазобратьСОпределениемТипов(Элемент);
	ЭтаФорма.ТекущийЭлемент = ЭлементыФормы.ПолеВводаТекущийИндекс;
	
КонецПроцедуры

Процедура ПриОткрытии()
	КлючУникальности = Новый УникальныйИдентификатор();
КонецПроцедуры

Функция ТекстВДерево(Текст, _Дерево = Неопределено) 
	Тип_ПустоеЗначение = БазовыеТипыПустое;
	Тип_Строка = БазовыеТипыСтрока;
	Тип_Вложенное = БазовыеТипыСписок;

	// Режимы парсера
	Режим_ОжиданиеЗначения = 0;
	Режим_ВводСтроки = 1;
	Режим_ВводЗначения = 2;
	Режим_ОжиданиеРазделителя = 3;
	
	Если ТипЗнч(_Дерево) = Тип("ДеревоЗначений") Тогда
		_Дерево.Колонки.Очистить();
	Иначе
		_Дерево = Новый ДеревоЗначений;
	КонецЕсли;
	
	_Дерево.Колонки.Добавить("БазовыйТип");
	_Дерево.Колонки.Добавить("Значение");
	
	ТекущаяСтрока = _Дерево.Строки.Добавить();
	
	Режим = Режим_ОжиданиеЗначения;
	ВременноеЗначение = "";
	
	Для НомерСтрокиВходнойСтроки = 1 По Текст.КоличествоСтрок() Цикл
		//Если НомерСтрокиВходнойСтроки % 300 = 0 Тогда
		//	Прогресс();
		//КонецЕсли;
		
		текВходнаяСтрока = Текст.ПолучитьСтроку(НомерСтрокиВходнойСтроки) + Символы.ПС;
		
		Пока Не ПустаяСтрока(текВходнаяСтрока) Цикл
			Если Режим = Режим_ОжиданиеЗначения Тогда
				текВходнаяСтрока = СокрЛ(текВходнаяСтрока);
				ОчереднойСимвол = Лев(текВходнаяСтрока, 1);
				текВходнаяСтрока = Сред(текВходнаяСтрока, 2);
				Если ОчереднойСимвол = "{" Тогда
					ТекущаяСтрока.БазовыйТип = Тип_Вложенное;
					ТекущаяСтрока = ТекущаяСтрока.Строки.Добавить();
				ИначеЕсли ОчереднойСимвол = """" Тогда
					ТекущаяСтрока.БазовыйТип = Тип_Строка;
					ВременноеЗначение = "";
					Режим = Режим_ВводСтроки;
				ИначеЕсли ОчереднойСимвол = "," Тогда
					ТекущаяСтрока.БазовыйТип = Тип_ПустоеЗначение;
					ТекущаяСтрока = ТекущаяСтрока.Родитель.Строки.Добавить();
				ИначеЕсли ОчереднойСимвол = "}" Тогда
					ТекущаяСтрока.БазовыйТип = Тип_ПустоеЗначение;
					ТекущаяСтрока = ТекущаяСтрока.Родитель;
					Если ТекущаяСтрока.Строки.Количество() = 1 Тогда
						ТекущаяСтрока.Строки.Очистить();
					КонецЕсли;
					Режим = Режим_ОжиданиеРазделителя;
				Иначе
					ВременноеЗначение = ОчереднойСимвол;
					Режим = Режим_ВводЗначения;
				КонецЕсли;
			ИначеЕсли Режим = Режим_ВводСтроки Тогда
				поз = Найти(текВходнаяСтрока, """");
				Если поз = 0 Тогда
					ВременноеЗначение = ВременноеЗначение + текВходнаяСтрока;
					текВходнаяСтрока = "";
				Иначе
					ВременноеЗначение = ВременноеЗначение + Лев(текВходнаяСтрока, поз - 1);
					текВходнаяСтрока = Сред(текВходнаяСтрока, поз + 1);
					Если Лев(текВходнаяСтрока, 1) = """" Тогда
						ВременноеЗначение = ВременноеЗначение + """";
						текВходнаяСтрока = Сред(текВходнаяСтрока, 2);
					Иначе
						ТекущаяСтрока.Значение = ВременноеЗначение;
						Режим = Режим_ОжиданиеРазделителя;
					КонецЕсли;
				КонецЕсли;
			ИначеЕсли Режим = Режим_ВводЗначения Тогда
				поз1 = Найти(текВходнаяСтрока, ",");
				поз2 = Найти(текВходнаяСтрока, "}");
				Если поз1 = 0 Тогда
					Если поз2 = 0 Тогда
						ВременноеЗначение = ВременноеЗначение + текВходнаяСтрока;
						текВходнаяСтрока = "";
					Иначе
						ВременноеЗначение = ВременноеЗначение + Лев(текВходнаяСтрока, поз2 - 1);
						текВходнаяСтрока = Сред(текВходнаяСтрока, поз2 + 1);
						ТекущаяСтрока.Значение = ВременноеЗначение;
						КлассифицироватьЗначение(ТекущаяСтрока);
						ТекущаяСтрока = ТекущаяСтрока.Родитель;
						Режим = Режим_ОжиданиеРазделителя;
					КонецЕсли;
				Иначе
					Если поз2 = 0 Тогда
						ВременноеЗначение = ВременноеЗначение + Лев(текВходнаяСтрока, поз1 - 1);
						текВходнаяСтрока = Сред(текВходнаяСтрока, поз1 + 1);
						ТекущаяСтрока.Значение = ВременноеЗначение;
						КлассифицироватьЗначение(ТекущаяСтрока);
						ТекущаяСтрока = ТекущаяСтрока.Родитель.Строки.Добавить();
						Режим = Режим_ОжиданиеЗначения;
					Иначе
						Если поз1 < поз2 Тогда
							ВременноеЗначение = ВременноеЗначение + Лев(текВходнаяСтрока, поз1 - 1);
							текВходнаяСтрока = Сред(текВходнаяСтрока, поз1 + 1);
							ТекущаяСтрока.Значение = ВременноеЗначение;
							КлассифицироватьЗначение(ТекущаяСтрока);
							ТекущаяСтрока = ТекущаяСтрока.Родитель.Строки.Добавить();
							Режим = Режим_ОжиданиеЗначения;
						Иначе
							ВременноеЗначение = ВременноеЗначение + Лев(текВходнаяСтрока, поз2 - 1);
							текВходнаяСтрока = Сред(текВходнаяСтрока, поз2 + 1);
							ТекущаяСтрока.Значение = ВременноеЗначение;
							КлассифицироватьЗначение(ТекущаяСтрока);
							ТекущаяСтрока = ТекущаяСтрока.Родитель;
							Режим = Режим_ОжиданиеРазделителя;
						КонецЕсли;
					КонецЕсли;
				КонецЕсли;
				
			ИначеЕсли Режим = Режим_ОжиданиеРазделителя Тогда
				текВходнаяСтрока = СокрЛ(текВходнаяСтрока);
				ОчереднойСимвол = Лев(текВходнаяСтрока, 1);
				текВходнаяСтрока = Сред(текВходнаяСтрока, 2);
				Если ОчереднойСимвол = "," Тогда
					ТекущаяСтрока = ТекущаяСтрока.Родитель.Строки.Добавить();
					Режим = Режим_ОжиданиеЗначения;
				ИначеЕсли ОчереднойСимвол = "}" Тогда
					ТекущаяСтрока = ТекущаяСтрока.Родитель;
				Иначе
					Сообщение("Недопустимый символ " + ОчереднойСимвол + " (Код символа " + КодСимвола(ОчереднойСимвол) + ") в режиме ожидания разделителя", СтатусСообщения.Внимание);
				КонецЕсли;
				
			КонецЕсли;
			
		КонецЦикла;
		
	КонецЦикла;
	
	Возврат _Дерево;
КонецФункции

Процедура КлассифицироватьЗначение(ТекущаяСтрока)
	
	// Число
	RegExp.Pattern = "^-?[0-9]+\.?[0-9]*$";
	Если RegExp.Test(ТекущаяСтрока.Значение) Тогда
		ТекущаяСтрока.БазовыйТип = БазовыеТипыЧисло;
		Возврат;
	КонецЕсли;
	
	// UUID
	RegExp.Pattern = "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$";
	Если RegExp.Test(ТекущаяСтрока.Значение) Тогда
		ТекущаяСтрока.БазовыйТип = БазовыеТипыУникальныйИдентификатор;
		Возврат;
	КонецЕсли;
	
	// Ссылка
	RegExp.Pattern = "^[0-9]+:[0-9a-fA-F]{32}$";
	Если RegExp.Test(ТекущаяСтрока.Значение) Тогда
		ТекущаяСтрока.БазовыйТип = БазовыеТипыСсылка;
		Возврат;
	КонецЕсли;
	
	// base64
	RegExp.Pattern = "^#base64:[0-9a-zA-Z\+=\r\n\/]+$";
	Если RegExp.Test(ТекущаяСтрока.Значение) Тогда
		ТекущаяСтрока.БазовыйТип = БазовыеТипыДвоичныеДанные;
		Возврат;
	КонецЕсли;
	
	// Число с показателем степени
	RegExp.Pattern = "^-?[0-9]+\.?[0-9]*e-?[0-9]+$";
	Если RegExp.Test(ТекущаяСтрока.Значение) Тогда
		ТекущаяСтрока.БазовыйТип = БазовыеТипыЧислоСПоказателем;
		Возврат;
	КонецЕсли;
	
	// base64 (8.2)
	RegExp.Pattern = "^[0-9a-zA-Z\+=\r\n\/]+$";
	Если RegExp.Test(ТекущаяСтрока.Значение) Тогда
		//ТекущаяСтрока.БазовыйТип = БазовыеТипыДвоичныеДанные82;
		ТекущаяСтрока.БазовыйТип = БазовыеТипыДвоичныеДанные;
		Возврат;
	КонецЕсли;
	
	// data
	RegExp.Pattern = "^#data:[0-9a-zA-Z\+=\r\n\/]+$";
	Если RegExp.Test(ТекущаяСтрока.Значение) Тогда
		ТекущаяСтрока.БазовыйТип = БазовыеТипыДвоичныеДанные;
		Возврат;
	КонецЕсли;
	
	ТекущаяСтрока.БазовыйТип = БазовыеТипыНеизвестно;
	Сообщение("Не удалось определить тип значения " + Символы.ПС + ТекущаяСтрока.Значение, СтатусСообщения.Внимание); 
	
КонецПроцедуры //КлассифицироватьЗначение(ТекущаяСтрока)

Процедура Сообщение(ТекстСообщения, ВажностьСообщения = Неопределено)
	Если ВажностьСообщения = Неопределено Тогда
		ВажностьСообщения = СтатусСообщения.Обычное; 
	КонецЕсли;
	Сообщить("<" + ТекущаяДата() + "> " + ТекстСообщения, ВажностьСообщения);
КонецПроцедуры //Сообщение()

Процедура ОсновныеДействияФормыСохранить(Кнопка)
	
	ДиалогВыбораФайла = Новый ДиалогВыбораФайла(РежимДиалогаВыбораФайла.Сохранение);
	ДиалогВыбораФайла.Фильтр = "Дерево значений(*.ДЗ)|*.ДЗ";
	Если ДиалогВыбораФайла.Выбрать() Тогда
		ЗначениеВФайл(ДиалогВыбораФайла.ПолноеИмяФайла, Дерево);
	КонецЕсли; 

КонецПроцедуры

БазовыеТипыПустое = "Пусто";
БазовыеТипыЧисло = "Число";
БазовыеТипыСтрока = "Строка";
БазовыеТипыУникальныйИдентификатор = "GUID";
БазовыеТипыСсылка = "Ссылка";
БазовыеТипыДвоичныеДанные = "Base64";
БазовыеТипыЧислоСПоказателем = "Число с показателем";
БазовыеТипыСписок = "Список";
БазовыеТипыНеизвестно = "Неизвестно";


//БазовыеТипыПустое = 0;
//БазовыеТипыЧисло = 1;
//БазовыеТипыСтрока = 2;
//БазовыеТипыУникальныйИдентификатор = 3;
//БазовыеТипыСсылка = 4;
//БазовыеТипыДвоичныеДанные = 5;
//БазовыеТипыЧислоСПоказателем = 6;
//БазовыеТипыСписок = 7;
//БазовыеТипыДвоичныеДанные82 = 8;
//БазовыеТипыНеизвестно = 9;

RegExp = Новый COMОбъект("VBScript.RegExp");
RegExp.MultiLine = Ложь;
RegExp.Global = Истина;
RegExp.IgnoreCase = Ложь;

ТипСтрока = Тип("Строка");
ТипЧисло = Тип("Число");
ТипДата = Тип("Дата");
ТипУИД = Тип("УникальныйИдентификатор");
ТипБулево = Тип("Булево");
````

## File: src/РазборВДерево/und/23e5d044-325a-422c-a76d-619a145c88ff
````
{1,
{23e5d044-325a-422c-a76d-619a145c88ff},1,
{c3831ec8-d8d5-4f93-8a22-f9bfae07327f,
{1,
{4,75c8c918-9750-4a6e-b4e5-6555bd801788,033cb44f-34a5-47d0-81bb-2271fd3509c0,
{0,
{0,
{0,0,436a6863-a30c-4d1c-b312-e0d862300fb9},"РазборВДерево",
{1,"ru","Разбор в дерево"},""}
},afbd31e5-66b4-4c54-b5ba-7ee8b93a19a5,"",00000000-0000-0000-0000-000000000000},4,
{2bcef0d1-0981-11d6-b9b8-0050bae0a95d,0},
{3daea016-69b7-4ed4-9453-127911372fe6,0},
{d5b0e5ed-256d-401c-9c36-f630cafd8a62,1,afbd31e5-66b4-4c54-b5ba-7ee8b93a19a5},
{ec6bb5e5-b7a8-4d75-bec9-658107a699cf,2,
{
{0,
{27,
{2,
{0,
{0,0,3bcbd6d7-e66c-4891-be28-bff44c20177c},"Дерево",
{1,"ru","Дерево"},""},
{"Pattern",
{"#",e603c0f2-92fb-4d47-8f38-a44a381cf235}
}
},0,
{0},
{0},0,"",0,
{"U"},
{"U"},0,00000000-0000-0000-0000-000000000000,2,0,
{5004,0},
{3,0,0},
{0,0},0,
{0},
{"S",""},0,0,0}
},0},
{
{0,
{27,
{2,
{0,
{0,0,06786bca-849f-45f9-8a83-08d2e2b217f7},"Файл",
{1,"ru","Файл"},""},
{"Pattern",
{"S",255,1}
}
},0,
{0},
{0},0,"",0,
{"U"},
{"U"},0,00000000-0000-0000-0000-000000000000,2,0,
{5004,0},
{3,0,0},
{0,0},0,
{0},
{"S",""},0,0,0}
},0}
}
}
}
}
````

## File: src/РазборВДерево/und/afbd31e5-66b4-4c54-b5ba-7ee8b93a19a5
````
{1,
{1,
{0,
{12,
{0,
{0,0,afbd31e5-66b4-4c54-b5ba-7ee8b93a19a5},"Форма",
{1,"ru","Форма"},""},0,0,
{2,
{"#",1708fdaa-cbce-4289-b373-07a5a74bee91,1},
{"#",1708fdaa-cbce-4289-b373-07a5a74bee91,2}
}
},
{0}
}
},0}
````

## File: src/РазборВДерево/und/copyinfo
````
{4,
{4,
{06786bca-849f-45f9-8a83-08d2e2b217f7,06786bca-849f-45f9-8a83-08d2e2b217f7,1,
{ec6bb5e5-b7a8-4d75-bec9-658107a699cf,"Файл"}
},
{3bcbd6d7-e66c-4891-be28-bff44c20177c,3bcbd6d7-e66c-4891-be28-bff44c20177c,1,
{ec6bb5e5-b7a8-4d75-bec9-658107a699cf,"Дерево"}
},
{436a6863-a30c-4d1c-b312-e0d862300fb9,436a6863-a30c-4d1c-b312-e0d862300fb9,1,
{c3831ec8-d8d5-4f93-8a22-f9bfae07327f,"РазборВДерево"}
},
{afbd31e5-66b4-4c54-b5ba-7ee8b93a19a5,afbd31e5-66b4-4c54-b5ba-7ee8b93a19a5,1,
{d5b0e5ed-256d-401c-9c36-f630cafd8a62,"Форма"}
}
},
{1,
{75c8c918-9750-4a6e-b4e5-6555bd801788,436a6863-a30c-4d1c-b312-e0d862300fb9,0}
},
{2,
{
{0,06786bca-849f-45f9-8a83-08d2e2b217f7},75c8c918-9750-4a6e-b4e5-6555bd801788,
{-1}
},
{
{0,3bcbd6d7-e66c-4891-be28-bff44c20177c},75c8c918-9750-4a6e-b4e5-6555bd801788,
{-1}
}
},
{0,0},
{0}
}
````

## File: src/РазборВДерево/und/root
````
{2,23e5d044-325a-422c-a76d-619a145c88ff,}
````

## File: src/РазборВДерево/und/version
````
{
{216,0}
}
````

## File: src/РазборВДерево/und/versions
````
{1,8,"",6dbdcefb-3137-4e01-abda-f51d8f2de102,"versions",efb6d931-61bc-4e59-b4bd-c3a42e8b242c,"root",5e82a3dc-c4c3-4ee5-9418-454af886b9b6,"afbd31e5-66b4-4c54-b5ba-7ee8b93a19a5.0",1d226593-7cb8-4c4f-8c72-093cd8637233,"23e5d044-325a-422c-a76d-619a145c88ff",7427e878-712e-4198-9a6e-a822e40d4e46,"afbd31e5-66b4-4c54-b5ba-7ee8b93a19a5",84a54875-1b43-4eda-8fc0-7844f1b5e8f5,"version",c1463288-0d2c-422c-94ff-87a01a790b36,"copyinfo",55ea88c0-1df9-492e-84af-012ac17a5278}
````

## File: src/РазборВДерево/maps.txt
````

````

## File: src/РазборВДерево/renames.txt
````
23e5d044-325a-422c-a76d-619a145c88ff-->und\23e5d044-325a-422c-a76d-619a145c88ff
afbd31e5-66b4-4c54-b5ba-7ee8b93a19a5-->und\afbd31e5-66b4-4c54-b5ba-7ee8b93a19a5
afbd31e5-66b4-4c54-b5ba-7ee8b93a19a5.0-->Form\Форма
copyinfo-->und\copyinfo
root-->und\root
version-->und\version
versions-->und\versions
````

## File: .editorconfig
````
# EditorConfig helps developers define and maintain consistent
# coding styles between different editors and IDEs
# editorconfig.org

root = true

[*]
indent_style = space
indent_size = 2
end_of_line = crlf
charset = utf-8
trim_trailing_whitespace = true
insert_final_newline = true

[*.md]
trim_trailing_whitespace = false

[*.os]
intent_style = tab
indent_size = 4
````

## File: .gitignore
````
node_modules
build
1c.tmLanguage
1c-query.tmLanguage

1c-query\.json

1c\.json

grammars/
````

## File: .travis.yml
````yaml
language: node_js

notifications:
  email:
    on_success: never
    on_failure: change

install:
  - npm install

script:
  - 'mkdir grammars' 
  - 'node_modules/.bin/yaml2json --pretty 1c.YAML-tmLanguage > 1c.json' 
  - 'node_modules/.bin/yaml2json --pretty 1c-query.YAML-tmLanguage > 1c-query.json' 
  - 'node_modules/.bin/json2cson 1c.json > grammars/1c.cson --2spaces'
  - 'node_modules/.bin/json2cson 1c-query.json > grammars/1c-query.cson --2spaces'
  - 'curl -s https://raw.githubusercontent.com/atom/ci/master/build-package.sh | sh'

git:
  depth: 10

sudo: false

os:
  - linux
  - osx

env:
  global:
    - APM_TEST_PACKAGES=""

  matrix:
    - ATOM_CHANNEL=stable
    - ATOM_CHANNEL=beta

addons:
  apt:
    packages:
    - build-essential
    - git
    - libgnome-keyring-dev
    - fakeroot

branches:
  only:
    - master
    - develop
    - /^greenkeeper/.*$/
````

## File: 1c-query.YAML-tmLanguage
````
# [PackageDev] target_format: plist, ext: tmLanguage
---
name: 1C (Query)
scopeName: source.sdbl
fileTypes: [sdbl, query]
firstLineMatch: (?i)Выбрать|Select(\s+Разрешенные|\s+Allowed)?(\s+Различные|\s+Distinct)?(\s+Первые|\s+Top)?.*
uuid: d94265d3-2270-4ff2-ba36-649fbb4160df

patterns:

  - name: comment.line.double-slash.sdbl
    match: (^\s*//.*$)

  - name: comment.line.double-slash.sdbl
    begin: //
    end: $

  - name: string.quoted.double.sdbl
    begin: \"
    end: \"(?![\"])
    patterns:
    - name: constant.character.escape.sdbl
      match: \"\"
    - name: comment.line.double-slash.sdbl
      match: (^\s*//.*$)

  - name: constant.language.sdbl
    match: (?i)(?<=[^\wа-яё\.]|^)(Неопределено|Undefined|Истина|True|Ложь|False|NULL)(?=[^\wа-яё\.]|$)

  - name: constant.numeric.sdbl
    match: (?<=[^\wа-яё\.]|^)(\d+\.?\d*)(?=[^\wа-яё\.]|$)

  - name: keyword.control.conditional.sdbl
    match: (?i)(?<=[^\wа-яё\.]|^)(Выбор|Case|Когда|When|Тогда|Then|Иначе|Else|Конец|End)(?=[^\wа-яё\.]|$)

  - name: keyword.operator.logical.sdbl
    match: (?i)(?<!КАК\s|AS\s)(?<=[^\wа-яё\.]|^)(НЕ|NOT|И|AND|ИЛИ|OR|В\s+ИЕРАРХИИ|IN\s+HIERARCHY|В|In|Между|Between|Есть(\s+НЕ)?\s+NULL|Is(\s+NOT)?\s+NULL|Ссылка|Refs|Подобно|Like)(?=[^\wа-яё\.]|$)

  - name: keyword.operator.comparison.sdbl
    match: <=|>=|=|<|>

  - name: keyword.operator.arithmetic.sdbl
    match: (\+|-|\*|/|%)

  - name: keyword.operator.sdbl
    match: (,|;)

  - name: keyword.control.sdbl
    match: (?i)(?<=[^\wа-яё\.]|^)(Выбрать|Select|Разрешенные|Allowed|Различные|Distinct|Первые|Top|Как|As|ПустаяТаблица|EmptyTable|Поместить|Into|Уничтожить|Drop|Из|From|((Левое|Left|Правое|Right|Полное|Full)\s+(Внешнее\s+|Outer\s+)?Соединение|Join)|((Внутреннее|Inner)\s+Соединение|Join)|Где|Where|(Сгруппировать\s+По(\s+Группирующим\s+Наборам)?)|(Group\s+By(\s+Grouping\s+Set)?)|Имеющие|Having|Объединить(\s+Все)?|Union(\s+All)?|(Упорядочить\s+По)|(Order\s+By)|Автоупорядочивание|Autoorder|Итоги|Totals|По(\s+Общие)?|By(\s+Overall)?|(Только\s+)?Иерархия|(Only\s+)?Hierarchy|Периодами|Periods|Индексировать|Index|Выразить|Cast|Возр|Asc|Убыв|Desc|Для\s+Изменения|(For\s+Update(\s+Of)?)|Спецсимвол|Escape|СгруппированоПо|GroupedBy)(?=[^\wа-яё\.]|$)

  - comment: "Функции языка запросов"
    name: support.function.sdbl
    match: (?i)(?<=[^\wа-яё\.]|^)(Значение|Value|ДатаВремя|DateTime|Тип|Type)(?=\()

  - comment: "Функции работы со строками"
    name: support.function.sdbl
    match: (?i)(?<=[^\wа-яё\.]|^)(Подстрока|Substring|НРег|Lower|ВРег|Upper|Лев|Left|Прав|Right|ДлинаСтроки|StringLength|СтрНайти|StrFind|СтрЗаменить|StrReplace|СокрЛП|TrimAll|СокрЛ|TrimL|СокрП|TrimR)(?=\()

  - comment: "Функции работы с датами"
    name: support.function.sdbl
    match: (?i)(?<=[^\wа-яё\.]|^)(Год|Year|Квартал|Quarter|Месяц|Month|ДеньГода|DayOfYear|День|Day|Неделя|Week|ДеньНедели|Weekday|Час|Hour|Минута|Minute|Секунда|Second|НачалоПериода|BeginOfPeriod|КонецПериода|EndOfPeriod|ДобавитьКДате|DateAdd|РазностьДат|DateDiff|Полугодие|HalfYear|Декада|TenDays)(?=\()

  - comment: "Функции работы с числами"
    name: support.function.sdbl
    match: (?i)(?<=[^\wа-яё\.]|^)(ACOS|COS|ASIN|SIN|ATAN|TAN|EXP|POW|LOG|LOG10|Цел|Int|Окр|Round|SQRT)(?=\()

  - comment: "Агрегатные функции"
    name: support.function.sdbl
    match: (?i)(?<=[^\wа-яё\.]|^)(Сумма|Sum|Среднее|Avg|Минимум|Min|Максимум|Max|Количество|Count)(?=\()

  - comment: "Прочие функции"
    name: support.function.sdbl
    match: (?i)(?<=[^\wа-яё\.]|^)(ЕстьNULL|IsNULL|Представление|Presentation|ПредставлениеСсылки|RefPresentation|ТипЗначения|ValueType|АвтономерЗаписи|RecordAutoNumber|РазмерХранимыхДанных|StoredDataSize|УникальныйИдентификатор|UUID)(?=\()

  - name: support.type.sdbl
    match: (?i)(?<=[^\wа-яё\.])(Число|Number|Строка|String|Дата|Date|Булево|Boolean)(?=[^\wа-яё\.]|$)

  - name: variable.parameter.sdbl
    match: (&[\wа-яё]+)
````

## File: 1c.YAML-tmLanguage
````
# [PackageDev] target_format: plist, ext: tmLanguage
---
name: 1C (BSL)
scopeName: source.bsl
fileTypes: [bsl, os]
uuid: cf0633ff-beee-424a-a2f7-3dce4093e139

patterns:

  - include: '#basic'
  - include: '#miscellaneous'
  
  - comment: "Proc and function definition"
    begin: '(?i:(?<=[^\wа-яё\.]|^)(Процедура|Procedure|Функция|Function)\s+([a-zа-яё0-9_]+)\s*(\())'
    beginCaptures:
      '1': {name: storage.type.bsl}
      '2': {name: entity.name.function.bsl}
      '3': {name: punctuation.bracket.begin.bsl}
    end: '(?i:(\))\s*((Экспорт|Export)(?=[^\wа-яё\.]|$))?)'
    endCaptures:
      '1': {name: punctuation.bracket.end.bsl}
      '2': {name: storage.modifier.bsl}
    patterns:
    - include: '#annotations'
    - include: '#basic'
    - name: keyword.operator.assignment.bsl
      match: (=)
    - name: storage.modifier.bsl
      match: (?i:(?<=[^\wа-яё\.]|^)(Знач|Val)(?=[^\wа-яё\.]|$))
    - name: invalid.illegal.bsl
      match: (?<=[^\wа-яё\.]|^)((?<==)(?i)[a-zа-яё0-9_]+)(?=[^\wа-яё\.]|$)
    - name: invalid.illegal.bsl
      match: (?<=[^\wа-яё\.]|^)((?<==\s)\s*(?i)[a-zа-яё0-9_]+)(?=[^\wа-яё\.]|$)
    - name: variable.parameter.bsl
      match: (?i:[a-zа-яё0-9_]+)

  - comment: "Define of variable"
    begin: (?i:(?<=[^\wа-яё\.]|^)(Перем|Var)\s+([a-zа-яё0-9_]+)\s*)
    beginCaptures:
      '1': {name: storage.type.var.bsl}
      '2': {name: variable.bsl}
    end: (;)
    endCaptures:
      '1': {name: keyword.operator.bsl}
    patterns:
    - name: keyword.operator.bsl
      match: (,)
    - name: storage.modifier.bsl
      match: (?i:(?<=[^\wа-яё\.]|^)(Экспорт|Export)(?=[^\wа-яё\.]|$))
    - name: variable.bsl
      match: (?i:[a-zа-яё0-9_]+)

  - comment: "Conditional"
    name: meta.conditional.bsl
    begin: (?i:(?<=;|^)\s*(Если|If))
    beginCaptures:
     '1': {name: keyword.control.conditional.bsl}
    end: (?i:(Тогда|Then))
    endCaptures:
      '1': {name: keyword.control.conditional.bsl}
    patterns:
     - include: '#basic'
     - include: '#miscellaneous'


  - comment: "Variable assignment"
    name: meta.var-single-variable.bsl
    begin: (?i:(?<=;|^)\s*([\wа-яё]+))\s*(=)
    beginCaptures:
     '1': {name: variable.assignment.bsl}
     '2': {name: keyword.operator.assignment.bsl}
    end: (?i:(?=(;|Иначе|Конец|Els|End)))
    patterns:
     - include: '#basic'
     - include: '#miscellaneous'

  - name: storage.type.bsl
    match: (?i:(?<=[^\wа-яё\.]|^)(КонецПроцедуры|EndProcedure|КонецФункции|EndFunction)(?=[^\wа-яё\.]|$))

  - name: keyword.control.import.bsl
    match: (?i)#(Использовать|Use)(?=[^\wа-яё\.]|$)
    
  - name: keyword.control.native.bsl
    match: (?i)#native

  - name: keyword.control.stack.bsl
    match: (?i)#stack

  - name: keyword.control.bsl
    match: (?i:(?<=[^\wа-яё\.]|^)(Прервать|Break|Продолжить|Continue|Возврат|Return)(?=[^\wа-яё\.]|$))

  - name: keyword.control.conditional.bsl
    match: (?i:(?<=[^\wа-яё\.]|^)(Если|If|Иначе|Else|ИначеЕсли|ElsIf|Тогда|Then|КонецЕсли|EndIf)(?=[^\wа-яё\.]|$))

  - name: keyword.control.exception.bsl
    match: (?i:(?<=[^\wа-яё\.]|^)(Попытка|Try|Исключение|Except|КонецПопытки|EndTry|ВызватьИсключение|Raise)(?=[^\wа-яё\.]|$))

  - name: keyword.control.repeat.bsl
    match: (?i:(?<=[^\wа-яё\.]|^)(Пока|While|(Для|For)(\s+(Каждого|Each))?|Из|In|По|To|Цикл|Do|КонецЦикла|EndDo)(?=[^\wа-яё\.]|$))

  - name: storage.modifier.directive.bsl
    match: (?i:&(НаКлиенте((НаСервере(БезКонтекста)?)?)|AtClient((AtServer(NoContext)?)?)|НаСервере(БезКонтекста)?|AtServer(NoContext)?))

  - include: '#annotations'

  - name: keyword.other.preprocessor.bsl
    match: (?i:#(Если|If|ИначеЕсли|ElsIf|Иначе|Else|КонецЕсли|EndIf).*(Тогда|Then)?)

  - comment: "Region start"
    begin: (?i)(#(Область|Region))(\s+([\wа-яё]+))?
    beginCaptures:
      '1': {name: keyword.other.section.bsl}
      '4': {name: entity.name.section.bsl}
    end: $

  - comment: "Region end"
    name: keyword.other.section.bsl
    match: (?i)#(КонецОбласти|EndRegion)

  - comment: "Delete start"
    name: keyword.other.section.bsl
    match: (?i)#(Удаление|Delete)

  - comment: "Delete end"
    name: keyword.other.section.bsl
    match: (?i)#(КонецУдаления|EndDelete)

  - comment: "Inster start"
    name: keyword.other.section.bsl
    match: (?i)#(Вставка|Insert)

  - comment: "Insert end"
    name: keyword.other.section.bsl
    match: (?i)#(КонецВставки|EndInsert)

repository:
  miscellaneous:
    patterns:
    - name: keyword.operator.logical.bsl
      match: (?i:(?<=[^\wа-яё\.]|^)(НЕ|NOT|И|AND|ИЛИ|OR)(?=[^\wа-яё\.]|$))
    - name: keyword.operator.comparison.bsl
      match: <=|>=|=|<|>
    - name: keyword.operator.arithmetic.bsl
      match: (\+|-|\*|/|%)
    - name: keyword.operator.bsl
      match: (;|\?)
    - comment: "Functions w/o brackets"
      name: support.function.bsl
      match: (?i:(?<=[^\wа-яё\.]|^)(Новый|New)(?=[^\wа-яё\.]|$))
    - comment: "Глобальный контекст - функции работы со значениями типа Строка"
      name: support.function.bsl
      match: |-
        (?x)(?i:(?<=[^\wа-яё\.]|^)(
        СтрДлина|StrLen|
        СокрЛ|TrimL|
        СокрП|TrimR|
        СокрЛП|TrimAll|
        Лев|Left|
        Прав|Right|
        Сред|Mid|
        СтрНайти|StrFind|
        ВРег|Upper|
        НРег|Lower|
        ТРег|Title|
        Символ|Char|
        КодСимвола|CharCode|
        ПустаяСтрока|IsBlankString|
        СтрЗаменить|StrReplace|
        СтрЧислоСтрок|StrLineCount|
        СтрПолучитьСтроку|StrGetLine|
        СтрЧислоВхождений|StrOccurrenceCount|
        СтрСравнить|StrCompare|
        СтрНачинаетсяС|StrStartWith|
        СтрЗаканчиваетсяНа|StrEndsWith|
        СтрРазделить|StrSplit|
        СтрСоединить|StrConcat
        )\s*(?=\())
    - comment: "Глобальный контекст - функции работы со значениями типа Число"
      name: support.function.bsl
      match: |-
        (?x)(?i:(?<=[^\wа-яё\.]|^)(
        Цел|Int|
        Окр|Round|
        ACos|
        ASin|
        ATan|
        Cos|
        Exp|
        Log|
        Log10|
        Pow|
        Sin|
        Sqrt|
        Tan
        )\s*(?=\())
    - comment: "Глобальный контекст - функции работы со значениями типа Дата"
      name: support.function.bsl
      match: |-
        (?x)(?i:(?<=[^\wа-яё\.]|^)(
        Год|Year|
        Месяц|Month|
        День|Day|
        Час|Hour|
        Минута|Minute|
        Секунда|Second|
        НачалоГода|BegOfYear|
        НачалоДня|BegOfDay|
        НачалоКвартала|BegOfQuarter|
        НачалоМесяца|BegOfMonth|
        НачалоМинуты|BegOfMinute|
        НачалоНедели|BegOfWeek|
        НачалоЧаса|BegOfHour|
        КонецГода|EndOfYear|
        КонецДня|EndOfDay|
        КонецКвартала|EndOfQuarter|
        КонецМесяца|EndOfMonth|
        КонецМинуты|EndOfMinute|
        КонецНедели|EndOfWeek|
        КонецЧаса|EndOfHour|
        НеделяГода|WeekOfYear|
        ДеньГода|DayOfYear|
        ДеньНедели|WeekDay|
        ТекущаяДата|CurrentDate|
        ДобавитьМесяц|AddMonth
        )\s*(?=\())
    - comment: "Глобальный контекст - функции работы со значениями типа Тип"
      name: support.function.bsl
      match: (?i:(?<=[^\wа-яё\.]|^)(Тип|Type|ТипЗнч|TypeOf)\s*(?=\())
    - comment: "Глобальный контекст - функции преобразования значений"
      name: support.function.bsl
      match: (?i:(?<=[^\wа-яё\.]|^)(Булево|Boolean|Число|Number|Строка|String|Дата|Date)\s*(?=\())
    - comment: "Глобальный контекст - процедуры и функции интерактивной работы"
      name: support.function.bsl
      match: |-
        (?x)(?i:(?<=[^\wа-яё\.]|^)(
        ПоказатьВопрос|ShowQueryBox|
        Вопрос|DoQueryBox|
        ПоказатьПредупреждение|ShowMessageBox|
        Предупреждение|DoMessageBox|
        Сообщить|Message|
        ОчиститьСообщения|ClearMessages|
        ОповеститьОбИзменении|NotifyChanged|
        Состояние|Status|
        Сигнал|Beep|
        ПоказатьЗначение|ShowValue|
        ОткрытьЗначение|OpenValue|
        Оповестить|Notify|
        ОбработкаПрерыванияПользователя|UserInterruptProcessing|
        ОткрытьСодержаниеСправки|OpenHelpContent|
        ОткрытьИндексСправки|OpenHelpIndex|
        ОткрытьСправку|OpenHelp|
        ПоказатьИнформациюОбОшибке|ShowErrorInfo|
        КраткоеПредставлениеОшибки|BriefErrorDescription|
        ПодробноеПредставлениеОшибки|DetailErrorDescription|
        ПолучитьФорму|GetForm|
        ЗакрытьСправку|CloseHelp|
        ПоказатьОповещениеПользователя|ShowUserNotification|
        ОткрытьФорму|OpenForm|
        ОткрытьФормуМодально|OpenFormModal|
        АктивноеОкно|ActiveWindow|
        ВыполнитьОбработкуОповещения|ExecuteNotifyProcessing
        )\s*(?=\())
    - comment: "Глобальный контекст - функции для вызова диалога ввода данных"
      name: support.function.bsl
      match: |-
        (?x)(?i:(?<=[^\wа-яё\.]|^)(
        ПоказатьВводЗначения|ShowInputValue|
        ВвестиЗначение|InputValue|
        ПоказатьВводЧисла|ShowInputNumber|
        ВвестиЧисло|InputNumber|
        ПоказатьВводСтроки|ShowInputString|
        ВвестиСтроку|InputString|
        ПоказатьВводДаты|ShowInputDate|
        ВвестиДату|InputDate
        )\s*(?=\())
    - comment: "Глобальный контекст - функции форматирования"
      name: support.function.bsl
      match: |-
        (?x)(?i:(?<=[^\wа-яё\.]|^)(
        Формат|Format|
        ЧислоПрописью|NumberInWords|
        НСтр|NStr|
        ПредставлениеПериода|PeriodPresentation|
        СтрШаблон|StrTemplate
        )\s*(?=\())
    - comment: "Глобальный контекст - функции обращения к конфигурации"
      name: support.function.bsl
      match: |-
        (?x)(?i:(?<=[^\wа-яё\.]|^)(
        ПолучитьОбщийМакет|GetCommonTemplate|
        ПолучитьОбщуюФорму|GetCommonForm|
        ПредопределенноеЗначение|PredefinedValue|
        ПолучитьПолноеИмяПредопределенногоЗначения|GetPredefinedValueFullName
        )\s*(?=\())
    - comment: "Глобальный контекст - процедуры и функции сеанса работы"
      name: support.function.bsl
      match: |-
        (?x)(?i:(?<=[^\wа-яё\.]|^)(
        ПолучитьЗаголовокСистемы|GetCaption|
        ПолучитьСкоростьКлиентскогоСоединения|GetClientConnectionSpeed|
        ПодключитьОбработчикОжидания|AttachIdleHandler|
        УстановитьЗаголовокСистемы|SetCaption|
        ОтключитьОбработчикОжидания|DetachIdleHandler|
        ИмяКомпьютера|ComputerName|
        ЗавершитьРаботуСистемы|Exit|
        ИмяПользователя|UserName|
        ПрекратитьРаботуСистемы|Terminate|
        ПолноеИмяПользователя|UserFullName|
        ЗаблокироватьРаботуПользователя|LockApplication|
        КаталогПрограммы|BinDir|
        КаталогВременныхФайлов|TempFilesDir|
        ПравоДоступа|AccessRight|
        РольДоступна|IsInRole|
        ТекущийЯзык|CurrentLanguage|
        ТекущийКодЛокализации|CurrentLocaleCode|
        СтрокаСоединенияИнформационнойБазы|InfoBaseConnectionString|
        ПодключитьОбработчикОповещения|AttachNotificationHandler|
        ОтключитьОбработчикОповещения|DetachNotificationHandler|
        ПолучитьСообщенияПользователю|GetUserMessages|
        ПараметрыДоступа|AccessParameters|
        ПредставлениеПриложения|ApplicationPresentation|
        ТекущийЯзыкСистемы|CurrentSystemLanguage|
        ЗапуститьСистему|RunSystem|
        ТекущийРежимЗапуска|CurrentRunMode|
        УстановитьЧасовойПоясСеанса|SetSessionTimeZone|
        ЧасовойПоясСеанса|SessionTimeZone|
        ТекущаяДатаСеанса|CurrentSessionDate|
        УстановитьКраткийЗаголовокПриложения|SetShortApplicationCaption|
        ПолучитьКраткийЗаголовокПриложения|GetShortApplicationCaption|
        ПредставлениеПрава|RightPresentation|
        ВыполнитьПроверкуПравДоступа|VerifyAccessRights|
        РабочийКаталогДанныхПользователя|UserDataWorkDir|
        КаталогДокументов|DocumentsDir|
        ПолучитьИнформациюЭкрановКлиента|GetClientDisplaysInformation|
        ТекущийВариантОсновногоШрифтаКлиентскогоПриложения|ClientApplicationBaseFontCurrentVariant|
        ТекущийВариантИнтерфейсаКлиентскогоПриложения|ClientApplicationInterfaceCurrentVariant|
        УстановитьЗаголовокКлиентскогоПриложения|SetClientApplicationCaption|
        ПолучитьЗаголовокКлиентскогоПриложения|GetClientApplicationCaption|
        НачатьПолучениеКаталогаВременныхФайлов|BeginGettingTempFilesDir|
        НачатьПолучениеКаталогаДокументов|BeginGettingDocumentsDir|
        НачатьПолучениеРабочегоКаталогаДанныхПользователя|BeginGettingUserDataWorkDir|
        ПодключитьОбработчикЗапросаНастроекКлиентаЛицензирования|AttachLicensingClientParametersRequestHandler|
        ОтключитьОбработчикЗапросаНастроекКлиентаЛицензирования|DetachLicensingClientParametersRequestHandler|
        КаталогБиблиотекиМобильногоУстройства|MobileDeviceLibraryDir
        )\s*(?=\())
    - comment: "Глобальный контекст - процедуры и функции сохранения значений"
      name: support.function.bsl
      match: |-
        (?x)(?i:(?<=[^\wа-яё\.]|^)(
        ЗначениеВСтрокуВнутр|ValueToStringInternal|
        ЗначениеИзСтрокиВнутр|ValueFromStringInternal|
        ЗначениеВФайл|ValueToFile|
        ЗначениеИзФайла|ValueFromFile
        )\s*(?=\())
    - comment: "Глобальный контекст - Процедуры и функции работы с операционной системой"
      name: support.function.bsl
      match: |-
        (?x)(?i:(?<=[^\wа-яё\.]|^)(
        КомандаСистемы|System|
        ЗапуститьПриложение|RunApp|
        ПолучитьCOMОбъект|GetCOMObject|
        ПользователиОС|OSUsers|
        НачатьЗапускПриложения|BeginRunningApplication
        )\s*(?=\())
    - comment: "Глобальный контекст - Процедуры и функции работы с внешними компонентами"
      name: support.function.bsl
      match: |-
        (?x)(?i:(?<=[^\wа-яё\.]|^)(
        ПодключитьВнешнююКомпоненту|AttachAddIn|
        НачатьУстановкуВнешнейКомпоненты|BeginInstallAddIn|
        УстановитьВнешнююКомпоненту|InstallAddIn|
        НачатьПодключениеВнешнейКомпоненты|BeginAttachingAddIn
        )\s*(?=\())
    - comment: "Глобальный контекст - Процедуры и функции работы с файлами"
      name: support.function.bsl
      match: |-
        (?x)(?i:(?<=[^\wа-яё\.]|^)(
        КопироватьФайл|FileCopy|
        ПереместитьФайл|MoveFile|
        УдалитьФайлы|DeleteFiles|
        НайтиФайлы|FindFiles|
        СоздатьКаталог|CreateDirectory|
        ПолучитьИмяВременногоФайла|GetTempFileName|
        РазделитьФайл|SplitFile|
        ОбъединитьФайлы|MergeFiles|
        ПолучитьФайл|GetFile|
        НачатьПомещениеФайла|BeginPutFile|
        ПоместитьФайл|PutFile|
        ЭтоАдресВременногоХранилища|IsTempStorageURL|
        УдалитьИзВременногоХранилища|DeleteFromTempStorage|
        ПолучитьИзВременногоХранилища|GetFromTempStorage|
        ПоместитьВоВременноеХранилище|PutToTempStorage|
        ПодключитьРасширениеРаботыСФайлами|AttachFileSystemExtension|
        НачатьУстановкуРасширенияРаботыСФайлами|BeginInstallFileSystemExtension|
        УстановитьРасширениеРаботыСФайлами|InstallFileSystemExtension|
        ПолучитьФайлы|GetFiles|
        ПоместитьФайлы|PutFiles|
        ЗапроситьРазрешениеПользователя|RequestUserPermission|
        ПолучитьМаскуВсеФайлы|GetAllFilesMask|
        ПолучитьМаскуВсеФайлыКлиента|GetClientAllFilesMask|
        ПолучитьМаскуВсеФайлыСервера|GetServerAllFilesMask|
        ПолучитьРазделительПути|GetPathSeparator|
        ПолучитьРазделительПутиКлиента|GetClientPathSeparator|
        ПолучитьРазделительПутиСервера|GetServerPathSeparator|
        НачатьПодключениеРасширенияРаботыСФайлами|BeginAttachingFileSystemExtension|
        НачатьЗапросРазрешенияПользователя|BeginRequestingUserPermission|
        НачатьПоискФайлов|BeginFindingFiles|
        НачатьСозданиеКаталога|BeginCreatingDirectory|
        НачатьКопированиеФайла|BeginCopyingFile|
        НачатьПеремещениеФайла|BeginMovingFile|
        НачатьУдалениеФайлов|BeginDeletingFiles|
        НачатьПолучениеФайлов|BeginGettingFiles|
        НачатьПомещениеФайлов|BeginPuttingFiles|
        НачатьСозданиеДвоичныхДанныхИзФайла|BeginCreateBinaryDataFromFile
        )\s*(?=\())
    - comment: "Глобальный контекст - Процедуры и функции работы с информационной базой"
      name: support.function.bsl
      match: |-
        (?x)(?i:(?<=[^\wа-яё\.]|^)(
        НачатьТранзакцию|BeginTransaction|
        ЗафиксироватьТранзакцию|CommitTransaction|
        ОтменитьТранзакцию|RollbackTransaction|
        УстановитьМонопольныйРежим|SetExclusiveMode|
        МонопольныйРежим|ExclusiveMode|
        ПолучитьОперативнуюОтметкуВремени|GetRealTimeTimestamp|
        ПолучитьСоединенияИнформационнойБазы|GetInfoBaseConnections|
        НомерСоединенияИнформационнойБазы|InfoBaseConnectionNumber|
        КонфигурацияИзменена|ConfigurationChanged|
        КонфигурацияБазыДанныхИзмененаДинамически|DataBaseConfigurationChangedDynamically|
        УстановитьВремяОжиданияБлокировкиДанных|SetLockWaitTime|
        ОбновитьНумерациюОбъектов|RefreshObjectsNumbering|
        ПолучитьВремяОжиданияБлокировкиДанных|GetLockWaitTime|
        КодЛокализацииИнформационнойБазы|InfoBaseLocaleCode|
        УстановитьМинимальнуюДлинуПаролейПользователей|SetUserPasswordMinLength|
        ПолучитьМинимальнуюДлинуПаролейПользователей|GetUserPasswordMinLength|
        ИнициализироватьПредопределенныеДанные|InitializePredefinedData|
        УдалитьДанныеИнформационнойБазы|EraseInfoBaseData|
        УстановитьПроверкуСложностиПаролейПользователей|SetUserPasswordStrengthCheck|
        ПолучитьПроверкуСложностиПаролейПользователей|GetUserPasswordStrengthCheck|
        ПолучитьСтруктуруХраненияБазыДанных|GetDBStorageStructureInfo|
        УстановитьПривилегированныйРежим|SetPrivilegedMode|
        ПривилегированныйРежим|PrivilegedMode|
        ТранзакцияАктивна|TransactionActive|
        НеобходимостьЗавершенияСоединения|ConnectionStopRequest|
        НомерСеансаИнформационнойБазы|InfoBaseSessionNumber|
        ПолучитьСеансыИнформационнойБазы|GetInfoBaseSessions|
        ЗаблокироватьДанныеДляРедактирования|LockDataForEdit|
        УстановитьСоединениеСВнешнимИсточникомДанных|ConnectExternalDataSource|
        РазблокироватьДанныеДляРедактирования|UnlockDataForEdit|
        РазорватьСоединениеСВнешнимИсточникомДанных|DisconnectExternalDataSource|
        ПолучитьБлокировкуСеансов|GetSessionsLock|
        УстановитьБлокировкуСеансов|SetSessionsLock|
        ОбновитьПовторноИспользуемыеЗначения|RefreshReusableValues|
        УстановитьБезопасныйРежим|SetSafeMode|
        БезопасныйРежим|SafeMode|
        ПолучитьДанныеВыбора|GetChoiceData|
        УстановитьЧасовойПоясИнформационнойБазы|SetInfoBaseTimeZone|
        ПолучитьЧасовойПоясИнформационнойБазы|GetInfoBaseTimeZone|
        ПолучитьОбновлениеКонфигурацииБазыДанных|GetDataBaseConfigurationUpdate|
        УстановитьБезопасныйРежимРазделенияДанных|SetDataSeparationSafeMode|
        БезопасныйРежимРазделенияДанных|DataSeparationSafeMode|
        УстановитьВремяЗасыпанияПассивногоСеанса|SetPassiveSessionHibernateTime|
        ПолучитьВремяЗасыпанияПассивногоСеанса|GetPassiveSessionHibernateTime|
        УстановитьВремяЗавершенияСпящегоСеанса|SetHibernateSessionTerminateTime|
        ПолучитьВремяЗавершенияСпящегоСеанса|GetHibernateSessionTerminateTime|
        ПолучитьТекущийСеансИнформационнойБазы|GetCurrentInfoBaseSession|
        ПолучитьИдентификаторКонфигурации|GetConfigurationID|
        УстановитьНастройкиКлиентаЛицензирования|SetLicensingClientParameters|
        ПолучитьИмяКлиентаЛицензирования|GetLicensingClientName|
        ПолучитьДополнительныйПараметрКлиентаЛицензирования|GetLicensingClientAdditionalParameter|
        ПолучитьОтключениеБезопасногоРежима|GetSafeModeDisabled|
        УстановитьОтключениеБезопасногоРежима|SetSafeModeDisabled
        )\s*(?=\())
    - comment: "Глобальный контекст - Процедуры и функции работы с данными информационной базы"
      name: support.function.bsl
      match: |-
        (?x)(?i:(?<=[^\wа-яё\.]|^)(
        НайтиПомеченныеНаУдаление|FindMarkedForDeletion|
        НайтиПоСсылкам|FindByRef|
        УдалитьОбъекты|DeleteObjects|
        УстановитьОбновлениеПредопределенныхДанныхИнформационнойБазы|SetInfoBasePredefinedDataUpdate|
        ПолучитьОбновлениеПредопределенныхДанныхИнформационнойБазы|GetInfoBasePredefinedData
        )\s*(?=\())
    - comment: "Глобальный контекст - Процедуры и функции работы с XML"
      name: support.function.bsl
      match: |-
        (?x)(?i:(?<=[^\wа-яё\.]|^)(
        XMLСтрока|XMLString|
        XMLЗначение|XMLValue|
        XMLТип|XMLType|
        XMLТипЗнч|XMLTypeOf|
        ИзXMLТипа|FromXMLType|
        ВозможностьЧтенияXML|CanReadXML|
        ПолучитьXMLТип|GetXMLType|
        ПрочитатьXML|ReadXML|
        ЗаписатьXML|WriteXML|
        НайтиНедопустимыеСимволыXML|FindDisallowedXMLCharacters|
        ИмпортМоделиXDTO|ImportXDTOModel|
        СоздатьФабрикуXDTO|CreateXDTOFactory
        )\s*(?=\())
    - comment: "Глобальный контекст - Процедуры и функции работы с JSON"
      name: support.function.bsl
      match: |-
        (?x)(?i:(?<=[^\wа-яё\.]|^)(
        ЗаписатьJSON|WriteJSON|
        ПрочитатьJSON|ReadJSON|
        ПрочитатьДатуJSON|ReadJSONDate|
        ЗаписатьДатуJSON|WriteJSONDate
        )\s*(?=\())
    - comment: "Глобальный контекст - Процедуры и функции работы с журналом регистрации"
      name: support.function.bsl
      match: |-
        (?x)(?i:(?<=[^\wа-яё\.]|^)(
        ЗаписьЖурналаРегистрации|WriteLogEvent|
        ПолучитьИспользованиеЖурналаРегистрации|GetEventLogUsing|
        УстановитьИспользованиеЖурналаРегистрации|SetEventLogUsing|
        ПредставлениеСобытияЖурналаРегистрации|EventLogEventPresentation|
        ВыгрузитьЖурналРегистрации|UnloadEventLog|
        ПолучитьЗначенияОтбораЖурналаРегистрации|GetEventLogFilterValues|
        УстановитьИспользованиеСобытияЖурналаРегистрации|SetEventLogEventUse|
        ПолучитьИспользованиеСобытияЖурналаРегистрации|GetEventLogEventUse|
        СкопироватьЖурналРегистрации|CopyEventLog|
        ОчиститьЖурналРегистрации|ClearEventLog
        )\s*(?=\())
    - comment: "Глобальный контекст - Процедуры и функции работы с универсальными объектами"
      name: support.function.bsl
      match: |-
        (?x)(?i:(?<=[^\wа-яё\.]|^)(
        ЗначениеВДанныеФормы|ValueToFormData|
        ДанныеФормыВЗначение|FormDataToValue|
        КопироватьДанныеФормы|CopyFormData|
        УстановитьСоответствиеОбъектаИФормы|SetObjectAndFormConformity|
        ПолучитьСоответствиеОбъектаИФормы|GetObjectAndFormConformity
        )\s*(?=\())
    - comment: "Глобальный контекст - Процедуры и функции работы с функциональными опциями"
      name: support.function.bsl
      match: |-
        (?x)(?i:(?<=[^\wа-яё\.]|^)(
        ПолучитьФункциональнуюОпцию|GetFunctionalOption|
        ПолучитьФункциональнуюОпциюИнтерфейса|GetInterfaceFunctionalOption|
        УстановитьПараметрыФункциональныхОпцийИнтерфейса|SetInterfaceFunctionalOptionParameters|
        ПолучитьПараметрыФункциональныхОпцийИнтерфейса|GetInterfaceFunctionalOptionParameters|
        ОбновитьИнтерфейс|RefreshInterface
        )\s*(?=\())
    - comment: "Глобальный контекст - Процедуры и функции работы с криптографией"
      name: support.function.bsl
      match: |-
        (?x)(?i:(?<=[^\wа-яё\.]|^)(
        УстановитьРасширениеРаботыСКриптографией|InstallCryptoExtension|
        НачатьУстановкуРасширенияРаботыСКриптографией|BeginInstallCryptoExtension|
        ПодключитьРасширениеРаботыСКриптографией|AttachCryptoExtension|
        НачатьПодключениеРасширенияРаботыСКриптографией|BeginAttachingCryptoExtension
        )\s*(?=\())
    - comment: "Глобальный контекст - Процедуры и функции работы со стандартным интерфейсом OData"
      name: support.function.bsl
      match: |-
        (?x)(?i:(?<=[^\wа-яё\.]|^)(
        УстановитьСоставСтандартногоИнтерфейсаOData|SetStandardODataInterfaceContent|
        ПолучитьСоставСтандартногоИнтерфейсаOData|GetStandardODataInterfaceContent
        )\s*(?=\())
    - comment: "Глобальный контекст - Процедуры и функции работы с двоичными данными"
      name: support.function.bsl
      match: (?i:(?<=[^\wа-яё\.]|^)(СоединитьБуферыДвоичныхДанных|ConcatBinaryDataBuffers)\s*(?=\())
    - comment: "Глобальный контекст - Прочие процедуры и функции"
      name: support.function.bsl
      match: |-
        (?x)(?i:(?<=[^\wа-яё\.]|^)(
        Мин|Min|
        Макс|Max|
        ОписаниеОшибки|ErrorDescription|
        Вычислить|Eval|
        ИнформацияОбОшибке|ErrorInfo|
        Base64Значение|Base64Value|
        Base64Строка|Base64String|
        ЗаполнитьЗначенияСвойств|FillPropertyValues|
        ЗначениеЗаполнено|ValueIsFilled|
        ПолучитьПредставленияНавигационныхСсылок|GetURLsPresentations|
        НайтиОкноПоНавигационнойСсылке|FindWindowByURL|
        ПолучитьОкна|GetWindows|
        ПерейтиПоНавигационнойСсылке|GotoURL|
        ПолучитьНавигационнуюСсылку|GetURL|
        ПолучитьДопустимыеКодыЛокализации|GetAvailableLocaleCodes|
        ПолучитьНавигационнуюСсылкуИнформационнойБазы|GetInfoBaseURL|
        ПредставлениеКодаЛокализации|LocaleCodePresentation|
        ПолучитьДопустимыеЧасовыеПояса|GetAvailableTimeZones|
        ПредставлениеЧасовогоПояса|TimeZonePresentation|
        ТекущаяУниверсальнаяДата|CurrentUniversalDate|
        ТекущаяУниверсальнаяДатаВМиллисекундах|CurrentUniversalDateInMilliseconds|
        МестноеВремя|ToLocalTime|
        УниверсальноеВремя|ToUniversalTime|
        ЧасовойПояс|TimeZone|
        СмещениеЛетнегоВремени|DaylightTimeOffset|
        СмещениеСтандартногоВремени|StandardTimeOffset|
        КодироватьСтроку|EncodeString|
        РаскодироватьСтроку|DecodeString|
        Найти|Find|
        ПродолжитьВызов|ProceedWithCall
        )\s*(?=\())
    - comment: "Глобальный контекст - События приложения и сеанса"
      name: support.function.bsl
      match: |-
        (?x)(?i:(?<=[^\wа-яё\.]|^)(
        ПередНачаломРаботыСистемы|BeforeStart|
        ПриНачалеРаботыСистемы|OnStart|
        ПередЗавершениемРаботыСистемы|BeforeExit|
        ПриЗавершенииРаботыСистемы|OnExit|
        ОбработкаВнешнегоСобытия|ExternEventProcessing|
        УстановкаПараметровСеанса|SessionParametersSetting|
        ПриИзмененииПараметровЭкрана|OnChangeDisplaySettings
        )\s*(?=\())
    - comment: "Глобальный контекст - Свойства (классы)"
      name: support.class.bsl
      match: |-
        (?x)(?i:(?<=[^\wа-яё\.]|^)(
        WSСсылки|WSReferences|
        БиблиотекаКартинок|PictureLib|
        БиблиотекаМакетовОформленияКомпоновкиДанных|DataCompositionAppearanceTemplateLib|
        БиблиотекаСтилей|StyleLib|
        БизнесПроцессы|BusinessProcesses|
        ВнешниеИсточникиДанных|ExternalDataSources|
        ВнешниеОбработки|ExternalDataProcessors|
        ВнешниеОтчеты|ExternalReports|
        Документы|Documents|
        ДоставляемыеУведомления|DeliverableNotifications|
        ЖурналыДокументов|DocumentJournals|
        Задачи|Tasks|
        ИнформацияОбИнтернетСоединении|InternetConnectionInformation|
        ИспользованиеРабочейДаты|WorkingDateUse|
        ИсторияРаботыПользователя|UserWorkHistory|
        Константы|Constants|
        КритерииОтбора|FilterCriteria|
        Метаданные|Metadata|
        Обработки|DataProcessors|
        ОтправкаДоставляемыхУведомлений|DeliverableNotificationSend|
        Отчеты|Reports|
        ПараметрыСеанса|SessionParameters|
        Перечисления|Enums|
        ПланыВидовРасчета|ChartsOfCalculationTypes|
        ПланыВидовХарактеристик|ChartsOfCharacteristicTypes|
        ПланыОбмена|ExchangePlans|
        ПланыСчетов|ChartsOfAccounts|
        ПолнотекстовыйПоиск|FullTextSearch|
        ПользователиИнформационнойБазы|InfoBaseUsers|
        Последовательности|Sequences|
        РасширенияКонфигурации|ConfigurationExtensions|
        РегистрыБухгалтерии|AccountingRegisters|
        РегистрыНакопления|AccumulationRegisters|
        РегистрыРасчета|CalculationRegisters|
        РегистрыСведений|InformationRegisters|
        РегламентныеЗадания|ScheduledJobs|
        СериализаторXDTO|XDTOSerializer|
        Справочники|Catalogs|
        СредстваГеопозиционирования|LocationTools|
        СредстваКриптографии|CryptoToolsManager|
        СредстваМультимедиа|MultimediaTools|
        СредстваОтображенияРекламы|AdvertisingPresentationTools|
        СредстваПочты|MailTools|
        СредстваТелефонии|TelephonyTools|
        ФабрикаXDTO|XDTOFactory|
        ФайловыеПотоки|FileStreams|
        ФоновыеЗадания|BackgroundJobs|
        ХранилищаНастроек|SettingsStorages|
        ВстроенныеПокупки|InAppPurchases|
        ОтображениеРекламы|AdRepresentation|
        ПанельЗадачОС|OSTaskbar|
        ПроверкаВстроенныхПокупок|InAppPurchasesValidation
        )(?=[^\wа-яё]|$))
    - comment: "Глобальный контекст - Свойства (переменные)"
      name: support.variable.bsl
      match: |-
        (?x)(?i:(?<=[^\wа-яё\.]|^)(
        ГлавныйИнтерфейс|MainInterface|
        ГлавныйСтиль|MainStyle|
        ПараметрЗапуска|LaunchParameter|
        РабочаяДата|WorkingDate|
        ХранилищеВариантовОтчетов|ReportsVariantsStorage|
        ХранилищеНастроекДанныхФорм|FormDataSettingsStorage|
        ХранилищеОбщихНастроек|CommonSettingsStorage|
        ХранилищеПользовательскихНастроекДинамическихСписков|DynamicListsUserSettingsStorage|
        ХранилищеПользовательскихНастроекОтчетов|ReportsUserSettingsStorage|
        ХранилищеСистемныхНастроек|SystemSettingsStorage
        )(?=[^\wа-яё]|$))

  query:
    begin: (?i)(?<=[^\wа-яё\.]|^)(Выбрать|Select(\s+Разрешенные|\s+Allowed)?(\s+Различные|\s+Distinct)?(\s+Первые|\s+Top)?)(?=[^\wа-яё\.]|$)
    beginCaptures:
      '1': {name: keyword.control.sdbl}
    end: (?=\"[^\"])
    patterns:
    - name: comment.line.double-slash.bsl
      begin: ^\s*//
      end: $
    - name: comment.line.double-slash.sdbl
      match: (//((\"\")|[^\"])*)
    - name: string.quoted.double.sdbl
      match: \"\"[^"]*\"\"
    - include: source.sdbl

  basic:
    patterns:
    - name: comment.line.double-slash.bsl
      begin: //
      end: $
    - name: string.quoted.double.bsl
      begin: \"
      end: \"(?![\"])
      patterns:
      - include: '#query'
      - name: constant.character.escape.bsl
        match: \"\"
      - name: comment.line.double-slash.bsl
        match: (^\s*//.*$)
    - name: constant.language.bsl
      match: (?i:(?<=[^\wа-яё\.]|^)(Неопределено|Undefined|Истина|True|Ложь|False|NULL)(?=[^\wа-яё\.]|$))
    - name: constant.numeric.bsl
      match: (?<=[^\wа-яё\.]|^)(\d+\.?\d*)(?=[^\wа-яё\.]|$)
    - name: constant.other.date.bsl
      match: \'((\d{4}[^\d\']*\d{2}[^\d\']*\d{2})([^\d\']*\d{2}[^\d\']*\d{2}([^\d\']*\d{2})?)?)\'
    - name: keyword.operator.bsl
      match: (,)
    - name: punctuation.bracket.begin.bsl
      match: (\()
    - name: punctuation.bracket.end.bsl
      match: (\))
      
  annotations:
    patterns:
            
      - comment: "Annotations with parameters"
        begin: '(?i)(&([a-zа-яё0-9_]+))\s*(\()'
        beginCaptures:
          '1': {name: storage.type.annotation.bsl}
          '3': {name: punctuation.bracket.begin.bsl}
        end: '(\))'
        endCaptures:
          '1': {name: punctuation.bracket.end.bsl}
        patterns:
        - include: '#annotations'
        - include: '#basic'
        - name: keyword.operator.assignment.bsl
          match: (=)
        - name: invalid.illegal.bsl
          match: (?<=[^\wа-яё\.]|^)((?<==)(?i)[a-zа-яё0-9_]+)(?=[^\wа-яё\.]|$)
        - name: invalid.illegal.bsl
          match: (?<=[^\wа-яё\.]|^)((?<==\s)\s*(?i)[a-zа-яё0-9_]+)(?=[^\wа-яё\.]|$)
        - name: variable.annotation.bsl
          match: (?i)[a-zа-яё0-9_]+
          
      - comment: "Annotations without parameters"
        name: storage.type.annotation.bsl
        match: (?i)(&([a-zа-яё0-9_]+))
````

## File: build_atom_snippets.js
````javascript
var CSON = require('cson');
var fs = require('fs');
var yaml = require('yamljs');

var jsonObject = yaml.load('snippets.yml');
var atomSnippets = {};
var snippetsArray = {};
var seen = {};

for (snippetObject of jsonObject) {

  atomSnippet = {};
  atomSnippet.prefix = snippetObject.tabTrigger;
  atomSnippet.body = snippetObject.content;
  atomSnippet.description = snippetObject.description;

  seen[snippetObject.tabTrigger] = 1 + (seen[snippetObject.tabTrigger] === undefined ? 0 : seen[snippetObject.tabTrigger]);
  if (seen[snippetObject.tabTrigger] > 1) {
    atomSnippet.prefix = atomSnippet.prefix + seen[snippetObject.tabTrigger]; 
  } 
  snippetsArray[atomSnippet.description] = atomSnippet;

};

atomSnippets['.source.bsl'] = snippetsArray;

fs.writeFileSync('./build/language-1c-bsl.cson', CSON.stringify(atomSnippets, null, '  '));
````

## File: build_st_snippets.js
````javascript
var yaml = require('yamljs');
var fs = require('fs');

var jsonObject = yaml.load('snippets.yml');
for (snippetObject of jsonObject) {

	var snippetString = '';
	snippetString = '<snippet>\n\
	<content><![CDATA[' + snippetObject.content + ']]></content>\n\
	<tabTrigger>' + snippetObject.tabTrigger + '</tabTrigger>\n\
	<scope>' + snippetObject.scope + '</scope>\n\
	<description>' + snippetObject.description + '</description>\n\
</snippet>';

	fs.writeFileSync('./build/snippets/' + snippetObject.description.replace('/', '-') + '.sublime-snippet', snippetString);

};
````

## File: build_vsc_snippets.js
````javascript
var yaml = require('yamljs');
var fs = require('fs');

var jsonObject = yaml.load('snippets.yml');
var vscSnippets = {}
for (snippetObject of jsonObject) {

  vscSnippet = {};
  vscSnippet.prefix = snippetObject.tabTrigger;
  vscSnippet.body = snippetObject.content;
  vscSnippet.description = snippetObject.description;

  vscSnippets[vscSnippet.description] = vscSnippet;

};

fs.writeFileSync('./build/snippets.json', JSON.stringify(vscSnippets, null, '  '));
````

## File: build.os
````
#Использовать asserts
#Использовать cmdline
#Использовать logos

Перем Лог;
Перем ЭтоWindows;
Перем ИмяКаталогаСборки;
Перем КаталогСборки;
Перем ПутьКБинарникамНод;
Перем СоответствиеКаталоговПакетов;

Процедура Инициализация()

	Лог = Логирование.ПолучитьЛог("1c-syntax.app.build");
	Лог.УстановитьУровень(УровниЛога.Информация);
	
	СистемнаяИнформация = Новый СистемнаяИнформация;
	ЭтоWindows = Найти(НРег(СистемнаяИнформация.ВерсияОС), "windows") > 0;

	СоответствиеКаталоговПакетов = ПолучитьСоответствияКаталоговПакетов();
	ИмяКаталогаСборки = "build";
	СоздатьКаталогиСборки();
	
	ПутьКБинарникамНод = ОбъединитьПути("node_modules", ".bin");
	
	КомандаЗапуска = "npm -v";
	ВыполнитьКоманду(КомандаЗапуска, "Ошибка проверки версии npm");
	
	КомандаЗапуска = "npm install";
	ВыполнитьКоманду(КомандаЗапуска, "Ошибка установки пакетов node.js");

КонецПроцедуры

Функция Конструктор_СоответствиеКаталоговПакетов(КаталогСборки, КаталогГрамматик, КаталогСниппетов)
	
	Структура = Новый Структура;
	Структура.Вставить("КаталогСборки", 	КаталогСборки);
	Структура.Вставить("КаталогГрамматик", 	КаталогГрамматик);
	Структура.Вставить("КаталогСниппетов", 	КаталогСниппетов);
	
	Возврат Структура;
	
КонецФункции

Функция ПолучитьСоответствияКаталоговПакетов()
	
	Структура = Новый Структура;
	Структура.Вставить("Atom", 	Конструктор_СоответствиеКаталоговПакетов("Atom", 	"grammars", "snippets"));
	Структура.Вставить("ST", 	Конструктор_СоответствиеКаталоговПакетов("ST", 		".", 		"snippets"));
	Структура.Вставить("VSC", 	Конструктор_СоответствиеКаталоговПакетов("VSC", 	"syntaxes", "snippets"));
	
	Возврат Структура;
	
КонецФункции

Процедура СоздатьКаталогиСборки()

	ИмяКаталогаСборки = "build";
	
	КаталогСборки = ОбеспечитьКаталог(ТекущийКаталог(), ИмяКаталогаСборки);
	ОбеспечитьКаталог(КаталогСборки, "snippets");
	
	Для Каждого ДанныеПакета Из СоответствиеКаталоговПакетов Цикл
		СоздатьКаталогиПакета(ДанныеПакета.Ключ);
	КонецЦикла;
	
КонецПроцедуры

Процедура СоздатьКаталогиПакета(ИмяПакета)
	
	СтруктураКаталогов 	= СоответствиеКаталоговПакетов[ИмяПакета];
	КаталогПакета 		= ОбеспечитьКаталог(КаталогСборки, 	СтруктураКаталогов.КаталогСборки);
	КаталогГрамматик 	= ОбеспечитьКаталог(КаталогПакета, 	СтруктураКаталогов.КаталогГрамматик);
	КаталогСниппетов 	= ОбеспечитьКаталог(КаталогПакета, 	СтруктураКаталогов.КаталогСниппетов);
	
КонецПроцедуры

Функция ОбеспечитьКаталог(БазовыйКаталог, НовыйКаталог)
	
	ПутьКНовомуКаталогу = ОбъединитьПути(БазовыйКаталог, НовыйКаталог);
	НовыйКаталог_Файл = Новый Файл(ПутьКНовомуКаталогу);
	Если НЕ НовыйКаталог_Файл.Существует() Тогда
		СоздатьКаталог(ПутьКНовомуКаталогу);
	КонецЕсли;
	
	Возврат ПутьКНовомуКаталогу;
	
КонецФункции

Процедура КопироватьСодержимоеКаталога(Откуда, Куда)
	
	КаталогНазначения = Новый Файл(Куда);
	Если КаталогНазначения.Существует() Тогда
		Если КаталогНазначения.ЭтоФайл() Тогда
			УдалитьФайлы(КаталогНазначения.ПолноеИмя);
			СоздатьКаталог(Куда);
		КонецЕсли;
	Иначе
		СоздатьКаталог(Куда);
	КонецЕсли;

	Файлы = НайтиФайлы(Откуда, ПолучитьМаскуВсеФайлы());
	Для Каждого Файл Из Файлы Цикл
		ПутьКопирования = ОбъединитьПути(Куда, Файл.Имя);
		Если Файл.ЭтоКаталог() Тогда
			КопироватьСодержимоеКаталога(Файл.ПолноеИмя, ПутьКопирования);
		Иначе
			КопироватьФайл(Файл.ПолноеИмя, ПутьКопирования);
		КонецЕсли;
	КонецЦикла;

КонецПроцедуры

Процедура ВыполнитьСкрипт()
	
	Парсер = Новый ПарсерАргументовКоманднойСтроки();
	Парсер.ДобавитьПараметрФлаг("-bsl");
	Парсер.ДобавитьПараметрФлаг("-sdbl");
	Парсер.ДобавитьПараметрФлаг("-snippets");
	Параметры = Парсер.Разобрать(АргументыКоманднойСтроки);
	
	СобиратьBSL      = Ложь;
	СобиратьSDBL     = Ложь;
	СобиратьСниппеты = Ложь;
	
	Если Параметры.Количество() = 0 Тогда
		СобиратьBSL      = Истина;
		СобиратьSDBL     = Истина;
		СобиратьСниппеты = Истина;
	Иначе
		
		Если Параметры["-bsl"] Тогда
			СобиратьBSL = Истина;
		КонецЕсли;
		
		Если Параметры["-sdbl"] Тогда
			СобиратьSDBL = Истина;
		КонецЕсли;
		
		Если Параметры["-snippets"] Тогда
			СобиратьСниппеты = Истина;
		КонецЕсли;

	КонецЕсли;
	
	Если СобиратьBSL Тогда
		СобратьГрамматикуЯзыка("1c");
	КонецЕсли;
	
	Если СобиратьSDBL Тогда
		СобратьГрамматикуЯзыка("1c-query");
	КонецЕсли;

	Если СобиратьСниппеты Тогда
		СобратьСниппеты();
	КонецЕсли;

КонецПроцедуры

Процедура СобратьГрамматикуЯзыка(Знач ИмяФайлаЯзыка)
	
	Лог.Информация("Собираю грамматику по файлу " + ИмяФайлаЯзыка);
	ПутьКФайлуYAML = ИмяФайлаЯзыка + ".YAML-tmLanguage";
	Ожидаем.Что(Новый Файл(ПутьКФайлуYAML).Существует(), "Ожидаем, что файл языка существует").ЭтоИстина();
		
	ПутьКФайлуYAML2JSON = ОбъединитьПути(ПутьКБинарникамНод, "yaml2json");
	ПутьКФайлуJSON = ОбъединитьПути(КаталогСборки, ИмяФайлаЯзыка + ".json");	
	КомандаЗапуска = "%1 --pretty %3 > %2";
	КомандаЗапуска = СтрШаблон(КомандаЗапуска, ПутьКФайлуYAML2JSON, ПутьКФайлуJSON, ПутьКФайлуYAML);
	ВыполнитьКоманду(КомандаЗапуска, "Ошибка компиляции YAML -> JSON");
	
	ПутьКФайлуJSON2CSON = ОбъединитьПути(ПутьКБинарникамНод, "json2cson");
	ПутьКФайлуCSON = ОбъединитьПути(КаталогСборки, ИмяФайлаЯзыка + ".cson");
	КомандаЗапуска = "%1 %2 > %3 --2spaces";
	КомандаЗапуска = СтрШаблон(КомандаЗапуска, ПутьКФайлуJSON2CSON, ПутьКФайлуJSON, ПутьКФайлуCSON);
	ВыполнитьКоманду(КомандаЗапуска, "Ошибка компиляции JSON -> CSON");
	
	ИмяВременногоФайла = ОбъединитьПути(КаталогСборки, "build_tmLanguage.js");
	
	ТекстовыйДокумент = Новый ТекстовыйДокумент;
	
	ТекстСкрипта =
	"var plist = require('plist');
	|var fs = require('fs');
	|
	|var jsonString = fs.readFileSync('./%1/%2.json', 'utf8');
	|var jsonObject = JSON.parse(jsonString);
	|var plistString = plist.build(jsonObject);
	|
	|fs.writeFileSync('./%1/%2.tmLanguage', plistString);";
	
	ТекстСкрипта = СтрШаблон(ТекстСкрипта, ИмяКаталогаСборки, ИмяФайлаЯзыка);
	
	ТекстовыйДокумент.УстановитьТекст(ТекстСкрипта);
	ТекстовыйДокумент.Записать(ИмяВременногоФайла);
	
	КомандаЗапуска = "node " + ИмяВременногоФайла;
	ВыполнитьКоманду(КомандаЗапуска, "Ошибка компиляции JSON -> tmLanguage");
	
	ПутьКФайлуtmLanguage 	= ОбъединитьПути(КаталогСборки, ИмяФайлаЯзыка + ".tmLanguage");
	
	СтруктураКаталоговПакета = СоответствиеКаталоговПакетов.Atom;
	КопироватьФайл(ПутьКФайлуCSON, 			ОбъединитьПути(КаталогСборки, СтруктураКаталоговПакета.КаталогСборки, СтруктураКаталоговПакета.КаталогГрамматик, ИмяФайлаЯзыка + ".cson"));
	СтруктураКаталоговПакета = СоответствиеКаталоговПакетов.ST;
	КопироватьФайл(ПутьКФайлуtmLanguage, 	ОбъединитьПути(КаталогСборки, СтруктураКаталоговПакета.КаталогСборки, СтруктураКаталоговПакета.КаталогГрамматик, ИмяФайлаЯзыка + ".tmLanguage"));
	СтруктураКаталоговПакета = СоответствиеКаталоговПакетов.VSC;
	КопироватьФайл(ПутьКФайлуtmLanguage, 	ОбъединитьПути(КаталогСборки, СтруктураКаталоговПакета.КаталогСборки, СтруктураКаталоговПакета.КаталогГрамматик, ИмяФайлаЯзыка + ".tmLanguage"));
	
	УдалитьФайлы(ИмяВременногоФайла);
	УдалитьФайлы(ПутьКФайлуJSON);
	УдалитьФайлы(ПутьКФайлуCSON);
	УдалитьФайлы(ПутьКФайлуtmLanguage);
	
КонецПроцедуры

Процедура СобратьСниппеты()
	
	Лог.Информация("Собираю сниппеты");
	
	ИмяФайлаСниппетов = "snippets";
	Ожидаем.Что(Новый Файл("snippets.yml").Существует(), "Ожидаем, что файл сниппетов существует").ЭтоИстина();

	КомандаЗапуска = "node build_st_snippets.js";
	ВыполнитьКоманду(КомандаЗапуска, "Ошибка сбора сниппетов для ST");
	
	КомандаЗапуска = "node build_vsc_snippets.js";
	ВыполнитьКоманду(КомандаЗапуска, "Ошибка сбора сниппетов для VSC");
	
	КомандаЗапуска = "node build_atom_snippets.js";
	ВыполнитьКоманду(КомандаЗапуска, "Ошибка сбора сниппетов для Atom");
	
	СтруктураКаталоговПакета = СоответствиеКаталоговПакетов.Atom;
	КопироватьФайл(ОбъединитьПути(КаталогСборки, "language-1c-bsl.cson"), ОбъединитьПути(КаталогСборки, СтруктураКаталоговПакета.КаталогСборки, СтруктураКаталоговПакета.КаталогСниппетов, "language-1c-bsl.cson"));
	
	СтруктураКаталоговПакета = СоответствиеКаталоговПакетов.ST;	
	КопироватьСодержимоеКаталога(ОбъединитьПути(КаталогСборки, "snippets"), ОбъединитьПути(КаталогСборки, СтруктураКаталоговПакета.КаталогСборки, СтруктураКаталоговПакета.КаталогСниппетов));
	
	СтруктураКаталоговПакета = СоответствиеКаталоговПакетов.VSC;
	КопироватьФайл(ОбъединитьПути(КаталогСборки, "snippets.json"), ОбъединитьПути(КаталогСборки, СтруктураКаталоговПакета.КаталогСборки, СтруктураКаталоговПакета.КаталогСниппетов, "snippets.json"));
	
	УдалитьФайлы(ОбъединитьПути(КаталогСборки, "language-1c-bsl.cson"));
	УдалитьФайлы(ОбъединитьПути(КаталогСборки, "snippets.json"));
	УдалитьФайлы(ОбъединитьПути(КаталогСборки, "snippets"));
	
КонецПроцедуры
	
Функция ОбернутьВКавычки(Знач Строка)
	Возврат """" + Строка + """";
КонецФункции

Процедура ВыполнитьКоманду(Знач КомандаЗапуска, Знач ТекстОшибки = "", Знач РабочийКаталог = "")

	Лог.Информация("Выполняю команду: " + КомандаЗапуска);
	
	Если ЭтоWindows = Ложь Тогда 
		СтрокаЗапуска = "sh -c '" + КомандаЗапуска + "'";
	Иначе
		СтрокаЗапуска = "cmd.exe /C " + ОбернутьВКавычки(КомандаЗапуска);
	КонецЕсли;
	
	Процесс = СоздатьПроцесс(СтрокаЗапуска, РабочийКаталог, Истина, , КодировкаТекста.UTF8);
	Процесс.Запустить();
	
	Процесс.ОжидатьЗавершения();
	
	Пока НЕ Процесс.Завершен ИЛИ Процесс.ПотокВывода.ЕстьДанные Цикл
		СтрокаВывода = Процесс.ПотокВывода.ПрочитатьСтроку();
		Сообщить(СтрокаВывода);
	КонецЦикла;
	
	Если Процесс.КодВозврата <> 0 Тогда
		Лог.Ошибка("Код возврата: " + Процесс.КодВозврата);
		ВызватьИсключение ТекстОшибки + Символы.ПС + Процесс.ПотокОшибок.Прочитать();
	КонецЕсли;

КонецПроцедуры

Инициализация();
ВыполнитьСкрипт();
````

## File: CHANGELOG.md
````markdown
## 1.9.2 [VSC]

* Формат отступов (табуляция, 4 символа) теперь устанавливается штатными средствами VSCode 1.10+
* Вставка символов `//` при редактировании комментария переведена на `shift+enter` как и планировалось изначально
* Скорректирована процедура открытия синтакс-помощника
* Исправлена принудительная вставка символа табуляции при разворачивании конструкций вида `a++` - теперь учитываются настройки редактора 
* Исправлена подсветка сравнений в условиях при использовании переносов строки

## 1.6.4 [ST, Atom]

* Исправлена подсветка сравнений в условиях при использовании переносов строки

## 1.9.1 [VSC]

* Исправление ошибки обновления на 1.9.0

## 1.9.0 [VSC]

* В работу системы автодополнения добавлены библиотеки OneScript. Работают:
    * Переход к определению 
    * Информация о процедуре 
    * Предварительный просмотр определения процедуры 
    * Автодополнение через точку 
    * Подсказка по параметрам процедур 
* Имеющиеся ограничения:
    * Требуется установка пакета oscript-config из opm
    * В библиотеке OneScript должен присутствовать файл lib.config
    * Для работы автодополнения классов имя переменной должно совпадать с именем класса

## 1.8.8 [VSC]

* Исправлена ошибка редкого открытия неверного файла при совершении перехода к определению на процедуры с совпадающими названиями

## 1.8.7 [VSC] / 1.6.3 [ST, Atom]

* Исправлена неверная подсветка отдельно стоящего ключевого слова `СОЕДИНЕНИЕ` в запросе
* Поправлена работа подсветки в конструкции `ЕСТЬ НЕ NULL` в запросе
* [VSC] В шаблоне задач для запуска OneScript расширена обработка вложенных сообщений об ошибках
* [VSC] Автодополнение по стандартным перечислениям теперь работает не только после знака `=`
* [VSC] Добавлено автодополнение по значениям стандартных перечислений

## 1.8.6 [VSC]

* В Синтакс-помощник OneScript добавлены пропущенные функции работы с типами
* Исправлено переключение контекстов в Синтакс-помощнике
* Исправлено открытие Синтакс-помощника по функциям, отличным от файловых операций

## 1.8.5 [VSC]

* Исправлена ошибка открытия Синтакс-помощника по функции под курсором

## 1.8.4 [VSC]

* Исправлена работа всплывающей подсказки после наведения на глобальные функции

## 1.8.3 [VSC]

* Исправлена редкая ошибка формирования комментариев к функциям

## 1.8.2 [VSC] / 1.6.2 [ST, Atom]

* Исправлена ошибка подсветки нескольких переменных через одно ключевое слово `Перем`
* Исправлена ошибка определения глобальных классов `AdRepresentation` и `ПанельЗадачОС`
* [VSC] Перевод строки внутри `()` теперь добавляет отступ
* [VSC] Автовставка закрывающей скобки теперь учитывает настройку `editor.autoClosingBrackets` и работает только в языке `1C (BSL)`

## 1.8.1 [VSC] / 1.6.1 [ST, Atom]

* Для языка запросов добавлены расширения файлов `sdbl` и `query`
* Исправлена ошибка определения запроса внутри `bsl` файла, если запрос написан в английском синтаксисе
* Исправлена подсветка операторов `ИТОГИ ПО`, `ДЛЯ ИЗМЕНЕНИЯ`, `ТОЛЬКО ИЕРАРХИЯ` в английском синтаксисе
* Обновлены зависимости пакетов

## 1.8.0 [VSC] / 1.6.0 [ST, Atom]

* Добавлены процедуры и перечисления, добавленные в 1С:Предприятие 8.3.9
* Добавлена поддержка аннотаций (`&Перед(...)` и прочих)
* Добавлена возможность подсветки круглых скобок в темах, которые это поддерживают. Использумые пространства имен: `punctuation.bracket.begin.bsl` и `punctuation.bracket.end.bsl`
* Добавлена возможность автовставки `//` после перевода строки при нажатии `shift+enter` в строке комментария
* Исправлена ошибка определения `ПОЛНОЕ ВНЕШНЕЕ СОЕДИНЕНИЕ` в запросе
* Доработано определение границы слов для чисел
* Определение GUID убрано из грамматики
* [VSC] Исправлено отображение подсказки по параметрам процедур для VSC 1.6
* [VSC] Исправлен переход по ссылкам Синтакс-помощника в VSC 1.6

## 1.7.2 [VSC]

* Исправлены падения из-за ошибок релиза 1.7.1

## 1.7.1 [VSC]

* Исправлен неработавший отступ назад при наборе закрывающих операторных скобок (`КонецЕсли` и прочие). Для работы требуется активировать настройку `"editor.formatOnType": true` в `settings.json`.
* Расширено описание Синтакс-Помощника для некоторых методов `OneScript`

## 1.7.0 [VSC] / 1.5.0 [ST, Atom]

* Добавлена возможность автоматически разворачивать конструкции вида `++`/`+=` и подобных по нажатию на `Tab`
* [VSC] Добавлено автоформатирование текста по `Shift-Alt-F`
* [Atom] Добавлена комбинация горячих клавиш `Shift-Alt-F` для автоформатирования кода
* [Atom] Добавлена поддержка подсветки TODO/FIXME/HACK и прочих сочетаний внутри комментариев
* [VSC] Исправлено отображение секции `Примеры` в синтакс-помощнике

## 1.6.2 [VSC]

* Исправлена некорректная работа всплывающей подсказки в VSC 1.3.0

## 1.6.1 [VSC]

* Исправлен показ параметров в синтаксис-помощнике

## 1.6.0 [VSC]

* Добавлен синтаксис-помощник по методам OneScript
* Добавлена структура классов и процедур для OneScript (полностью) и 1С (частично)
* Добавлены автодополнение, подсказка при наведении, поддержка подсказки параметров при вводе для процедур и функций OneScript
* Добавлено автодополнение классами после оператора `Новый`

## 1.5.5 [VSC]

* Добавлена команда быстрого создания файла `tasks.json`
* Исправлено зависание обновления кэша при редактировании файлов со смешанным режимом переносов строк
* В варианты запуска скриптов oscript добавлен режим `-check`

## 1.4.12 [ST, Atom]

* [Atom] Добавлен переход к строке с ошибкой при использовании пакета build
* В варианты запуска скриптов oscript добавлен режим `-check`

## 1.5.4 [VSC]

* Иcправлена работа автодополнения, перехода к определению в новосозданных несохраненных файлах

## 1.4.11 [Atom]

* Исправлена ошибка запуска oscript-сценариев при использовании пакета `build`

## 1.5.3 [VSC]

* Добавлена поддержка новых классов 8.3.8. Обновлена справка по методам.
* Добавлено определение и подсветка присваивания переменных
* Исправлена некорректная обработка абсолютного пути к точке входа в окружение `oscript` в настройке `linterEntryPoint`

## 1.4.10 [ST, Atom]

* Добавлена поддержка новых классов 8.3.8. Обновлена справка по методам.
* Добавлено определение и подсветка присваивания переменных
* Добавлена настройка "onescriptPath" для указания пути к исполняемому файлу oscript, в случае когда он отсутствует в `PATH`
* Добавлена настройка `linterEntryPoint`, позволяющая задать точку входа в окружение `oscript` при редактировании модульных приложений на `oscript`
* Добавлена настройка `lintOtherExtensions`, заменившая собой `lintBSLFiles`. Предназначена для указания списка расширений, на которых будет срабатывать `OneScriptLint`
* [ST] Исправлена ошибочная вставка перевода строки и символа `|` при открытом окне автодополнения

## 1.5.2 [VSC]

* Добавлена возможность оборачивать выделенный текст в конструкции вида `Если Тогда ... КонецЕсли;` с помощью динамических шаблонов
* Исправлено ошибочное попадание ключевого слова Процедура/Функция как первого параметра, если определение процедуры/функции занимает несколько строк
* Исправлено отображение Синтаксис-помощника на светлой теме
* Исправлено ошибочное определение операторов языка (например, `ССЫЛКА`) после ключевого слова `КАК`

## 1.4.9 [ST, Atom]

* Исправлено ошибочное определение операторов языка (например, `ССЫЛКА`) после ключевого слова `КАК`

## 1.5.1 [VSC]

* При автодополнении курсор позиционируется после скобок, если у процедуры нет параметров

## 1.5.0 [VSC]

Новая система автодополнения для конфигураций, разложенных на исходные файлы, и скриптов `.os`  
Полное описание новых возможностей смотрите [здесь](https://github.com/xDrivenDevelopment/vsc-language-1c-bsl/wiki/%D0%9E%D0%BF%D0%B8%D1%81%D0%B0%D0%BD%D0%B8%D0%B5-%D0%B8%D0%B7%D0%BC%D0%B5%D0%BD%D0%B5%D0%BD%D0%B8%D0%B9-%D1%80%D0%B5%D0%BB%D0%B8%D0%B7%D0%B0-1.5.0).
* Переход к определению
* Поиск мест использования процедур
* Информация о процедуре
* Предварительный просмотр определения процедуры
* Автодополнение через точку
* Подсказка по параметрам процедур
* Поиск определения
* Поддержка английского языка конфигурации
* Создание описания метода
* Синтаксис-помощник по функциям глобального контекста
* Добавлены настройки для работы с OneScriptLint и системой автодополнения
* Автоматическая вставка скобок
* Исправлено сохранение новых файлов в грамматике `1C (Query)`

## 1.4.8

* [VSC] Исправлена установка отступов по умолчанию для VS Code >1.0.0

## 1.4.7

* Исправлены неработавшие сниппеты `#Область` и `#Region`
* Исправлена подсветка классов и свойств глобального контекста, имеющих символ точки после вызова

## 1.4.6

* Исправлено ошибочное срабатывание подсветки запроса внутри модуля на текст вида `selected` вместо `select`

## 1.4.5

* Исправлено определение начала и конца ключевых слов и функций

## 1.4.4

* Добавлена поддержка разделителей в литералах типа "Дата"

## 1.4.3

* Исправлена регистрозависимость конструкции `#Использовать`

## 1.4.2

* [Atom] Добавлено свойство "Force extended unicode support", принудительно включающее соответствующее свойство в пакете autocomplete-plus

## 1.4.1

* Исправлено определение даты в одинарных кавычках
* Исправлено определение двух двойных кавычек внутри строки в тексте запроса. Теперь они корректно определяются как `constant.character.escape` и выделяются цветом

## 1.4.0

* Добавлены сниппеты (шаблоны текста). За основу взяты стандартные шаблоны текста конфигуратора
* Добавлено определение переменных, объявленных через `Перем`, как `variable`.
* [VSC] Добавлена подсветка парных скобок при выделении
* Исправлено определение двух двойных кавычек внутри строки. Теперь они корректно определяются как `constant.character.escape` и выделяются цветом
* Исправлено определение закомментированной строки текста запроса

## 1.3.1

* [Atom] Исправлена установка пакета без зависимостей, из-за чего была невозможна работа встроенного линтера
* [VSC] Исправлено определение указателей на процедуры и функции, когда в файле используются LF-переносы строк (случайный пропуск релиза 1.2.3)

## 1.3.0

* Добавлена возможность проверки синтаксиса файлов `*.os` и `*.bsl` (опционально), используя интерпретатор `OneScript`

## 1.2.3

* [Atom] В автодополнение добавлены описания процедур и функций глобального контекста
* [VSC] Исправлено определение указателей на процедуры и функции, когда в файле используются LF-переносы строк

## 1.2.2

* [ST] Исправлено неработавшее комментирование в грамматике `1C (Query)`
* Исправлена ошибка определения комментариев внутри текста запроса в тексте модуля, приводившая к комментированию текста за пределами запроса
* Исправлено ошибочное определение ключевых слов внутри строк в тексте запроса
* Исправлено прерывание работы подсветки текста запроса при использовании двойных кавычек в тексте запроса

## 1.2.1

* Добавлена подсветка текста запроса внутри текста модуля

## 1.2.0

* Добавлена подсветка синтаксиса языка запросов. Доступна по имени `1C (Query)` в списке языков
* Исправлено определение `#КонецОбласти`, которое могло приводить присвоению цвета, отличного от `#Область`

## 1.1.7

* [Atom] [ST] Исправлена ошибочная вставка символа `|` при переносе строки сразу перед или после кавычек

## 1.1.6

* Добавлена подсветка #Область/#КонецОбласти

## 1.1.5

* Добавлено автодополнение по процедурам и функциям глобального контекста
* Добавлены автоматические вставка и удаление отступов при использовании блочных конструкций (например, `Если ... Тогда`)
* [VSC] Добавлена настройка отступов по умолчанию - используются жесткие табы размером в 4 символа

## 1.1.4

* [VSC] Исправлено зависание при переносе строки в многострочных строках
* [VSC] Исправлено удаление отступов при переносе строки
* [VSC] Исправлено задвоение процедур при просмотре списка процедур и функций текущего файла
* [Atom] [ST] Добавлена настройка отступов по умолчанию - используются жесткие табы размером в 4 символа
* Скорректировано определение дат, как цифр в одинарных кавычках

## 1.1.3

* [VSC] Добавлена возможность перехода к определению функции
* [VSC] Добавлена возможность просмотра списка процедур и функций текущего файла

## 1.1.2

* [VSC] [ST] Исправлена ошибка вставки символа `|` при сработавшем автодополнении

## 1.1.1

* [ST] Исправлена ошибка вставки символа `|` в строковый литерал в Sublime Text 2
* Исправлено определение комментария внутри строкового литерала

## 1.1.0

* Добавлена возможность запуска файлов `.bsl`/`.os` через интерпретатор [OneScript](http://oscript.io/)
* Добавлена автоматическая вставка символа `|` при переводе строки во время редактирования строкового литерала
* [Atom] [ST] Описана возможность просмотра списка процедур и функций текущего файла и проекта
* [Atom] [ST] Описана возможность перехода к определению функции
* Исправлена подсветка комментария в последней строке файла

## 1.0.7

* Добавлено определение всех процедур, функций и свойств, относящихся к глобальному контексту
* Исправлена подсветка одиночного `Для`

## 1.0.6

* Добавлена возможность блочного комментирования через `//`
* Исправлена ошибка подсветки, если сразу после определения функции идет запятая

## 1.0.5

* Корректная обработка буквы `ё`
* Добавлены функции по работе со строками, появившиеся в 8.3.6
* Исправлена подсветка составных директив компиляции (например, `&НаСервереБезКонтекста`)
* Исправлена ошибка зацикливания при определении значений по-умолчанию в заголовках процедур и функций

## 1.0.4

* Добавлены проверки на наличие пробелов в определения процедур/функций и `Перем`
* Технические изменения для поддержки различными парсерами

## 1.0.3

* Добавлено определение функции "Новый"
* `Перем` теперь определяется как `storage.type.var`
* Исправлено определение ключевого слова `Экспорт` при объявлении переменной
* Исправлено ложное включение открывающей скобки в `support.function`

## 1.0.2

* Исправлено определение экранированных кавычек в строке
* Добавлены английские синонимы ключевых слов

## 1.0.1

* Добавлено определение инструкций препроцессору (#Если ... Тогда)

## 1.0.0 - Первый релиз
````

## File: CONTRIBUTING.md
````markdown
## Документация по редакторам

* Sublime text - http://www.sublimetext.com/docs/3
* Atom - https://atom.io/docs
* VSC - https://code.visualstudio.com/Docs

## Действующие соглашения:

* внутренний идентификатор языка для разработчиков - `bsl`
* имя пакета, устанавливаемого через пакетный менеджер - `language-1c-bsl`
* пользовательское имя языка, отображаемое при выборе синтаксиса - `1C (BSL)`

## Разработка грамматик

* Описание формата грамматик (примеры в JSON): http://manual.macromates.com/en/language_grammars
* Описание формирования файла YAML, работа с пакетом `AAAPackageDev`: http://docs.sublimetext.info/en/latest/extensibility/syntaxdefs.html

Для проверки корректности синтаксиса используется node.js-пакет [atom-grammar-test](https://www.npmjs.com/package/atom-grammar-test).  
Разработку грамматик рекомендуется вести в редакторе Atom, сразу же проверяя ее корректность через заложенные в пакет `atom-language-1c-bsl` spec-тесты.  
При отправке Pull request на GitHub рекомендуется приложить текст синтаксического теста в описании изменений.

### Редактирование грамматики в Sublime Text

* Настройте окружение как описано в разделе "Настройка окружения"
* Убедитесь, что подсветка `1C (BSL)` доступна и работает
* Откройте файл `1c-syntax\1c.YAML-tmLanguage` и внесите свои изменения
* Запустите скрипты `build.os` и `publish.os -st` через интерпретатор или редактор
* Изменения синтаксиса должны примениться автоматически. Если этого не
  произошло, попробуйте переоткрыть редактор
* Сделайте коммит и отправьте изменения файла `1c.YAML-tmLanguage` в основной репозиторий `1c-syntax`

### Редактирование в Atom

* Настройте окружение как описано в разделе "Настройка окружения"
* Откройте папку `1c-syntax` в Atom в режиме разработчика
* Добавьте в рабочую область папку `atom-language-1c-bsl`
* Убедитесь, что подсветка `1C (BSL)` доступна и работает
* Откройте файл `1c.YAML-tmLanguage` и внесите свои изменения
* Запустите скрипты `build.os` и `publish.os -atom` через интерпретатор или редактор
* Нажмите <kbd>Ctrl</kbd>-<kbd>Alt</kbd>-<kbd>R</kbd>
* Откройте любой файл каталога `atom-language-1c-bsl` и запустите тесты командной `Run package specs` - тесты не должны падать
* Сделайте коммит и отправьте изменения файла `1c.YAML-tmLanguage` в основной репозиторий `1c-syntax`

### Редактирование в VSC

* Настройте окружение как описано в разделе "Настройка окружения"
* Откройте папку `1c-syntax`
* Добавьте в рабочую область папку `vsc-language-1c-bsl`
* Убедитесь, что подсветка `1C (BSL)` доступна и работает
* Откройте файл `1c-syntax\1c.YAML-tmLanguage` и внесите свои изменения
* Запустите скрипты `build.os` и `publish.os -vsc` через интерпретатор или редактор
* Перезапустите отладочный сеанс VS Code
* Сделайте коммит и отправьте изменения файла `1c.YAML-tmLanguage` в основной репозиторий `1c-syntax`

## Разработка пакетов

### Общие положения

Функциональность пакетов для каждого из редакторов должна развиваться равномерно.
Если для релиза v1.1.0 запланировано, например, добавление команд по запуску
скриптов `.os` в `onescript`, то данная функциональность должна появиться во
всех редакторах одновременно (за исключением случаев, когда принято решение о
невключении данной функциональности в пакет какого-либо редактора).

По возможности разработку общей для всех редакторов функциональности следует вести
в головном репозитории `1c-syntax` с последующим применением конвертеров и
билд-скриптов.

Действия по добавлению новой функциональности, специфичные для каждого из
редакторов должны разрабатываться в рамках feature-веток.
Изменения в основные ветки во всех репозиториях вливаются одновременно в рамках
подготовки к релизу.

В случае обнаружения специфичной для одного из редакторов ошибки допустимо
выпустить bug-fix релиз для одного из пакетов. При выпуске следующего общего
релиза номера версий приводятся к общему номеру.

### Документация по разработке пакетов

* Sublime text
  * Официальная https://www.sublimetext.com/docs/3/packages.html
  * Неофициальная, с примерами
    http://code.tutsplus.com/tutorials/how-to-create-a-sublime-text-2-plugin--net-22685
* Atom - https://atom.io/docs/latest/hacking-atom-package-word-count
* VSC - https://code.visualstudio.com/docs/extensions/overview

### Настройка окружения для разработки

> **Важно:**  
Каталоги 1c-syntax и каталог пакета для редактора должны располагаться в одном родительском каталоге
В операционной системе Linux необходимо установить пакет `nodejs-legacy`, выполнив команду `sudo apt install nodejs-legacy`

#### Sublime Text

Склонируйте репозитории `1c-syntax` и `sublime-language-1c-bsl` к себе на компьютер.  
Cоздайте символьную ссылку в каталог пакетов:
  * откройте командную строку с правами администратора
  * перейдите в каталог пакетов командой  `cd %AppData%\Sublime Text 3\Packages`
  * создайте символьную ссылку командной  
  `mklink /D "Language 1C (BSL)" полный/путь/к/вашему/репозиторию/sublime-language-1c-bsl`  
  Название каталога `Language 1C (BSL)` обязательно для корректной работы.

Средства отладки на официальном сайте не обозначены :)  
Попробуйте использовать внешние пакеты, например,
[Plugin Debugger](https://packagecontrol.io/packages/Plugin%20Debugger).

#### Atom

Склонируйте репозитории `1c-syntax` и `atom-language-1c-bsl` к себе на компьютер.
Cоздайте символьную ссылку в каталог пакетов:
* Откройте командную строку
* Перейдите в папку репозитория `atom-language-1c-bsl`
* Выполните команду `apm link --dev` для создания ссылки
* Выполните команду `apm install` для установки зависимостей пакета
* Откройте папку пакета в Atom в режиме разработчика или выполните команду
`atom --dev .`

После создания ссылки на пакет может потребоваться активация dev-пакета.
В окне редактора откройте настройки (Windows - `File -> Settings`, Linux - `Edit -> Preferences`), перейдите в раздел
`Packages`, найдите раздел `Development packages`, в этом разделе найдите наш
пакет `language-1c-bsl`. Если доступна кнопка `Enable`, нажмите ее.

При таком подходе удалять или деактивировать основной пакет `language-1c-bsl` не
нужно. При запуске Atom в обычном режиме будет использоваться основной
установленный пакет, в режиме разработчка будет использоваться пакет из папки
`dev\packages\language-1c-bsl`.

Подробную информацию об отладке можно найти в
[документации](https://atom.io/docs/latest/hacking-atom-debugging).

После внесения изменений в исходный код модуля, отлаживаемое приложение можно
перезапустить нажатием `Ctrl-Alt-R`.

#### VSC

* Склонируйте репозитории `1c-syntax` и `vsc-language-1c-bsl` к себе на компьютер.
* Выполните команду `npm install` для установки зависимостей пакета
* Откройте папку репозитория в VSC.

Подробную информацию об отладке и возможных проблемах можно найти
[здесь](https://atom.io/docs/latest/hacking-atom-package-word-count#basic-debugging)
и [здесь](https://code.visualstudio.com/docs/extensions/debugging-extensions).

Чтобы запустить VSC в режиме отладки, нажмите `F5`. При этом так же загрузится
отлаживаемый модуль.  
После внесения изменений в исходный код модуля, отлаживаемое приложение можно
перезапустить нажатием `Ctrl-R` или нажать соответствующую кнопку в панели
отладки.

## Сборка пакетов

Для публикации пакетов на [Marketplace VSC](https://marketplace.visualstudio.com/#VSCode) должна
быть установлена утилита публикации `vsce`. Утилиту можно поставить командой
```
npm install -g vsce
```
Так же вам понадобится Personal Access Token. Настройка утилиты `vsce` описана
[здесь](https://code.visualstudio.com/docs/tools/vscecli), разделы
"Get a Personal Access Token" и "Login to a Publisher". Используемое имя
"Publisher" - `xDrivenDevelopment`.

Для публикации пакетов на [Atom.io/packages](https://atom.io/packages) необходимо сначала авторизоваться комадной `apm login`

Репозитории-подпапки `1с-syntax`, `atom-language-1c-bsl`, `sublime-language-1c-bsl` и `vsc-language-1c-bsl` должны располагаться в одном родительском каталоге.
В квадратных скобках указано откуда надо выполнять команды.

Первым пунктом необходимо увеличить номер версии в файле `package.json` репозитория `1с-syntax`, сделать коммит и отправить изменения в удаленный репозиторий.

`<version>` обозначает версию пакета, устанавливаемого в `package.json` основного репо. `"v<version>"` означает строку, например, "v1.0.0".

```
[1с-syntax] `bump version in package.json && make a changelog && commit && push`
[1с-syntax] oscript -encoding=utf-8 build.os
[1с-syntax] oscript -encoding=utf-8 publish.os -commit

Скопировать нужные пункты Changelog.md в каждый из редакторов и сделать коммит

[sublime-language-1c-bsl] git tag "v<version>"
[sublime-language-1c-bsl] git push --tags

[vsc-language-1c-bsl] `bump version in package.json && commit`
[sublime-language-1c-bsl] git tag "v<version>"
[sublime-language-1c-bsl] git push --tags
[vsc-language-1c-bsl] vsce publish

[atom-language-1c-bsl] apm publish <version>
```
````

## File: LICENSE.md
````markdown
The MIT License (MIT)
=====================

Copyright © `2015` `xDrivenDevelopment`

Permission is hereby granted, free of charge, to any person
obtaining a copy of this software and associated documentation
files (the “Software”), to deal in the Software without
restriction, including without limitation the rights to use,
copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the
Software is furnished to do so, subject to the following
conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED “AS IS”, WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES
OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT
HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR
OTHER DEALINGS IN THE SOFTWARE.
````

## File: package.json
````json
{
  "name": "1c-syntax",
  "version": "1.9.2",
  "description": "Syntax definition rules for 1C:Enterprise 8 for tmLanguage-based text editors",
  "dependencies": {
    "atom-grammar-test": "^0.6.3",
    "cson": "^5.1.0",
    "plist": "^3.0.4",
    "yamljs": "^0.3.0"
  },
  "devDependencies": {},
  "repository": {
    "type": "git",
    "url": "git+https://github.com/xDrivenDevelopment/1c-syntax.git"
  },
  "scripts": {
    "build-grammars": "yaml2json --pretty 1c.YAML-tmLanguage > 1c.json && yaml2json --pretty 1c-query.YAML-tmLanguage > 1c-query.json && json2cson 1c.json > grammars/1c.cson --2spaces && json2cson 1c-query.json > grammars/1c-query.cson --2spaces"
  },
  "author": "xDrivenDevelopment",
  "license": "MIT",
  "bugs": {
    "url": "https://github.com/xDrivenDevelopment/1c-syntax/issues"
  },
  "homepage": "https://github.com/xDrivenDevelopment/1c-syntax#readme"
}
````

## File: publish.os
````
#Использовать cmdline
#Использовать gitrunner
#Использовать logos

Перем Лог;
Перем ДелатьКоммит;

Процедура КопироватьСодержимоеКаталога(Откуда, Куда)

	КаталогНазначения = Новый Файл(Куда);
	Если КаталогНазначения.Существует() Тогда
		Если КаталогНазначения.ЭтоФайл() Тогда
			УдалитьФайлы(КаталогНазначения.ПолноеИмя);
			СоздатьКаталог(Куда);
		КонецЕсли;
	Иначе
		СоздатьКаталог(Куда);
	КонецЕсли;

	Файлы = НайтиФайлы(Откуда, ПолучитьМаскуВсеФайлы());
	Для Каждого Файл Из Файлы Цикл
		ПутьКопирования = ОбъединитьПути(Куда, Файл.Имя);
		Если Файл.ЭтоКаталог() Тогда
			КопироватьСодержимоеКаталога(Файл.ПолноеИмя, ПутьКопирования);
		Иначе
			КопироватьФайл(Файл.ПолноеИмя, ПутьКопирования);
		КонецЕсли;
	КонецЦикла;

КонецПроцедуры

Процедура ОбновитьПакетРедактора(ДанныеКоманды)

	ГитРепозиторий = Новый ГитРепозиторий();
	ГитРепозиторий.УстановитьРабочийКаталог(ДанныеКоманды.ПутьККаталогуРепозитория);

	ТекущаяВетка = ГитРепозиторий.ПолучитьТекущуюВетку();
	Если ДелатьКоммит И (ТекущаяВетка = "develop" ИЛИ ТекущаяВетка = "master") Тогда
		ГитРепозиторий.Получить();
	КонецЕсли;

	ПутьККаталогуПриемнику = ДанныеКоманды.ПутьККаталогуРепозитория;

	ТекстСообщения = СтрШаблон("Копирую файлы пакета в репозиторий %1", ДанныеКоманды.ПутьККаталогуРепозитория);
	Лог.Информация(ТекстСообщения);

	КопироватьСодержимоеКаталога(ДанныеКоманды.ПутьККаталогуИсточнику, ДанныеКоманды.ПутьККаталогуРепозитория);

	Если ДелатьКоммит Тогда

		ВыводКоманды = ГитРепозиторий.Статус();
		Если Найти(ВыводКоманды, "nothing to commit") Тогда
			Возврат;
		КонецЕсли;

		ГитРепозиторий.ДобавитьФайлВИндекс(".");
		ГитРепозиторий.Закоммитить("Package update");

	КонецЕсли;

КонецПроцедуры

Функция Конструктор_ДанныеКомандыОбновленияПакета()

	ДанныеКоманды = Новый Структура;

	ДанныеКоманды.Вставить("ПутьККаталогуИсточнику", 	"");
	ДанныеКоманды.Вставить("ПутьККаталогуРепозитория",	"");

	Возврат ДанныеКоманды;

КонецФункции

Лог = Логирование.ПолучитьЛог("1c-syntax.app.publish");
Лог.УстановитьУровень(УровниЛога.Информация);

Парсер = Новый ПарсерАргументовКоманднойСтроки();
Парсер.ДобавитьПараметрФлаг("-commit");
Парсер.ДобавитьПараметрФлаг("-atom");
Парсер.ДобавитьПараметрФлаг("-st");
Парсер.ДобавитьПараметрФлаг("-vsc");

Параметры = Парсер.Разобрать(АргументыКоманднойСтроки);

ДелатьКоммит = Ложь;
СобиратьAtom = Ложь;
СобиратьST   = Ложь;
СобиратьVSC  = Ложь;

Если Параметры.Количество() > 0 Тогда
	ДелатьКоммит = Параметры["-commit"];
	СобиратьAtom = Параметры["-atom"];
	СобиратьST   = Параметры["-st"];
	СобиратьVSC  = Параметры["-vsc"];
КонецЕсли;

Если НЕ (СобиратьAtom ИЛИ СобиратьST ИЛИ СобиратьVSC) Тогда
	СобиратьAtom = Истина;
	СобиратьST   = Истина;
	СобиратьVSC  = Истина;
КонецЕсли;

ИмяКаталогаСборки = "build";
КаталогСборки = ОбъединитьПути(ТекущийКаталог(), ИмяКаталогаСборки);

ПапкаРепозиториев = ОбъединитьПути(ТекущийКаталог(), "..");
ИмяПакета = "language-1c-bsl";

ИмяПапки_Atom 		= "atom-" + ИмяПакета;
ИмяПапки_Sublime 	= "sublime-" + ИмяПакета;
ИмяПапки_VSC 		= "vsc-" + ИмяПакета;

Папка_Atom 		= ОбъединитьПути(ПапкаРепозиториев, ИмяПапки_Atom);
Папка_Sublime 	= ОбъединитьПути(ПапкаРепозиториев, ИмяПапки_Sublime);
Папка_VSC 		= ОбъединитьПути(ПапкаРепозиториев, ИмяПапки_VSC);

Если СобиратьAtom Тогда
	ДанныеКоманды_Atom = Конструктор_ДанныеКомандыОбновленияПакета();
	ДанныеКоманды_Atom.ПутьККаталогуИсточнику = ОбъединитьПути(КаталогСборки, "Atom");
	ДанныеКоманды_Atom.ПутьККаталогуРепозитория = Папка_Atom;

	ОбновитьПакетРедактора(ДанныеКоманды_Atom);
КонецЕсли;

Если СобиратьST Тогда
	ДанныеКоманды_Sublime = Конструктор_ДанныеКомандыОбновленияПакета();
	ДанныеКоманды_Sublime.ПутьККаталогуИсточнику = ОбъединитьПути(КаталогСборки, "ST");
	ДанныеКоманды_Sublime.ПутьККаталогуРепозитория = Папка_Sublime;

	ОбновитьПакетРедактора(ДанныеКоманды_Sublime);
КонецЕсли;

Если СобиратьVSC Тогда
	ДанныеКоманды_VSC = Конструктор_ДанныеКомандыОбновленияПакета();
	ДанныеКоманды_VSC.ПутьККаталогуИсточнику = ОбъединитьПути(КаталогСборки, "VSC");
	ДанныеКоманды_VSC.ПутьККаталогуРепозитория = Папка_VSC;

	ОбновитьПакетРедактора(ДанныеКоманды_VSC);
КонецЕсли;
````

## File: README.md
````markdown
# 1c-syntax

[![Join the chat at https://gitter.im/xDrivenDevelopment/1c-syntax](https://badges.gitter.im/xDrivenDevelopment/1c-syntax.svg)](https://gitter.im/xDrivenDevelopment/1c-syntax?utm_source=badge&utm_medium=badge&utm_campaign=pr-badge&utm_content=badge)
[![Build Status](https://travis-ci.org/1c-syntax/1c-syntax.svg?branch=master)](https://travis-ci.org/1c-syntax/1c-syntax)


Syntax definition rules for 1C:Enterprise 8 for tmLanguage-based text editors (Sublime Text, Atom and VS Code).

## Цель репозитория
Данный репозиторий создан для консолидации работ по развитию пакетов, добавляющих поддержку языка 1С:Предприятие 8 для текстовых редакторов [Atom](https://atom.io/), [Sublime Text](http://www.sublimetext.com/) и [Visual Studio Code](https://www.visualstudio.com/en-us/products/code-vs.aspx).  
Под каждый из редакторов создан отдельный репозиторий и опубликован соответствующий пакет на площадке распространения пакетов:

| Репозиторий | Пакет |
|:---:|:---:|
| [Sublime Text](https://github.com/1c-syntax/sublime-language-1c-bsl) | [Package control](https://packagecontrol.io/packages/Language%201C%20(BSL)) |
| [Atom](https://github.com/1c-syntax/atom-language-1c-bsl) | [Atom.io/packages](https://atom.io/packages/language-1c-bsl) |
| [VS Code](https://github.com/1c-syntax/vsc-language-1c-bsl) | [Marketplace](https://marketplace.visualstudio.com/items/xDrivenDevelopment.language-1c-bsl) |

Разработка описания грамматики языка на основе [формата TextMate](http://manual.macromates.com/en/language_grammars) ведется в специальном [YAML-файле](https://github.com/1c-syntax/1c-syntax/blob/master/1c.YAML-tmLanguage), описание которого и примеры использования вы можете найти [здесь](http://docs.sublimetext.info/en/latest/extensibility/syntaxdefs.html).

## Связи с другими проектами

Проект 1c-syntax не органичивается репозиториями с описанием грамматики. В рамках наших активностей так же выполнялись/выполняются работы по направлениям:

* Подсветка синтаксиса для Github: библиотека [linguist](https://github.com/github/linguist)
* Подсветка синтаксиса GitLab: библиотека [rouge](https://github.com/jneen/rouge) и братский проект [1c-syntax-for-GitLab](https://github.com/karnilaev/1c-syntax-for-GitLab)
* Подсветка синтаксиса в редакторе Ace: репозиторий [ace](https://github.com/ajaxorg/ace)
* Подсветка синтаксиса в редакторе Vim: репозиторий [vim-language-1c-bsl](https://github.com/andreevlex/vim-language-1c-bsl) за авторством [@andreevlex](https://github.com/andreevlex)
* Подсветка синтаксиса в редакторах с поддержкой GtkSourceView: библиотека [GtkSourceView](https://wiki.gnome.org/Projects/GtkSourceView), репозиторий [gtksourceview-1c-bsl](https://github.com/andreevlex/gtksourceview-1c-bsl)
* Запуск скриптов OneScript в редакторе Atom: пакеты [atom-script](https://github.com/rgbkrk/atom-script) и [atom-build](https://github.com/noseglid/atom-build)
* Модули подсветки [brush-bsl](https://github.com/leoniv/brush-bsl)
и [brush-sdbl](https://github.com/leoniv/brush-sdbl) для js библиотеки
[syntaxhighlighter](https://github.com/syntaxhighlighter/syntaxhighlighter). Эти модули должны работать в JIRA. 

Планируются работы по направлениям:
* Подсветка синтаксиса в редакторе CodeMirror - для поддержки подсветки в git-сервере BitBucket
* Обновление подсветки в редакторе Highlight.js - для улучшенной поддержки подсветки в git-сервере Gogs и приведения идентификаторов языка к единому виду

## Дополнительные возможности

Помимо, собственно, грамматики, мы пытаемся добавить в редакторы дополнительные
возможности, которые могут упростить работу с 1С.  
На данный момент список таких фич выглядит вот так:

| Функциональность \ Поддержка в редакторах | [Atom](https://github.com/1c-syntax/atom-language-1c-bsl) | [Sublime Text](https://github.com/1c-syntax/sublime-language-1c-bsl) | [VS Code](https://github.com/1c-syntax/vsc-language-1c-bsl) |
|---|:---:|:---:|:---:|
| Подсветка текста запроса внутри модуля и отдельно | Есть | Есть | Есть |
| Блочное комментирование через `//` | Есть | Есть | Есть |
| Список процедур и функций текущего файла | Есть | Есть | Есть |
| Список процедур и функций рабочего каталога | Есть | Есть | Есть |
| Переход к определению процедур и функций | Есть | Есть | Есть |
| Автодополнение процедур и функций глобального контекста | Есть | Есть | Есть |
| Автодополнение процедур и функций, уникальных для OneScript | Нет | Нет | Есть |
| Сниппеты (шаблоны текста) | [Есть](https://github.com/1c-syntax/1c-syntax/issues/110) | Есть | Есть |
| Использование автоматических отступов по ключевым словам | Есть | Есть | Есть |
| Автоматическое выравнивание блока кода или файла целиком | Есть | Есть | Есть |
| Разворачивание конструкций вида `++`/`+=` и подобных по нажатию `Tab` | Есть | Есть | Есть |
| Автоматическое добавление символа &#124; при добавлении новой строки во время редактирования строкового литерала | Есть | Есть | Есть |
| Автоматическое добавление символов `//` при добавлении новой строки во время редактирования комментария по нажатию `Shift-Enter` | Есть | Есть | Есть |
| Запуск скриптов `.os`/`.bsl` с помощью OneScript | Есть | Есть | Есть |
| Линтер на базе `oscript -check` | Есть | Есть | Есть |
| Использование отступов в виде 4х-символьных табов | Есть | Есть | Есть |
| Поиск мест использования процедур | Нет | Нет | Есть |
| Информация о процедуре | Нет | Нет | Есть |
| Предварительный просмотр определения процедуры | Нет | Нет | Есть |
| Автодополнение через точку | Нет | Нет | Есть |
| Подсказка по параметрам процедур | Нет | Нет | Есть |
| Поиск определения | Нет | Нет | Есть |
| Поддержка английского языка конфигурации | Нет | Нет | Есть |
| Создание описания метода | Нет | Нет | Есть |
| Синтакс-помощник по функциям глобального контекста | Нет | Нет | Есть |
| Синтакс-помощник по методам oscript | Нет | Нет | Есть |
| Автоматическая вставка скобок | Нет | Нет | Есть |
| Динамические шаблоны | Нет | Нет | Есть |

Информацию об использовании каждой из возможностей вы найдете в README
соответствующего редактора.

## Сотрудничество

Если вы разработчик и хотите помочь с разработкой пакетов и/или грамматикой, пожалуйста, ознакомьтесь с [гайдом для разработчиков](https://github.com/1c-syntax/1c-syntax/blob/master/CONTRIBUTING.md).  
Уже поставленные задачи по разработке можно найти на странице [Issues](https://github.com/1c-syntax/1c-syntax/issues) данного репозитория.
````

## File: snippets.yml
````yaml
- description: Если
  tabTrigger: Если
  scope: source.bsl
  content: |+
    Если ${1:Условие} Тогда
    	$0
    КонецЕсли;
- description: ЕслиИначе
  tabTrigger: Если
  scope: source.bsl
  content: |+
    Если ${1:Условие} Тогда
    	$0
    Иначе
    КонецЕсли;
- description: Пока
  tabTrigger: Пока
  scope: source.bsl
  content: |+
    Пока ${1:Условие} Цикл
    	$0
    КонецЦикла;
- description: Для
  tabTrigger: Для
  scope: source.bsl
  content: |+
    Для ${1:Счетчик} По ${2:Ограничение} Цикл
    	$0
    КонецЦикла;
- description: Для каждого
  tabTrigger: ДляКаждого
  scope: source.bsl
  content: |+
    Для каждого ${1:Переменная} Из ${2:Коллекция} Цикл
    	$0
    КонецЦикла;
- description: Процедура
  tabTrigger: Процедура
  scope: source.bsl
  content: |+
    Процедура ${1:ИмяПроцедуры}()
    	$0
    КонецПроцедуры
- description: Процедура (с заголовком)
  tabTrigger: Процедура
  scope: source.bsl
  content: |+
    // <Описание процедуры>
    //
    // Параметры:
    //  <Параметр1>  - <Тип.Вид> - <описание параметра>
    //                 <продолжение описания параметра>
    //  <Параметр2>  - <Тип.Вид> - <описание параметра>
    //                 <продолжение описания параметра>
    //
    Процедура ${1:ИмяПроцедуры}()
    	$0
    КонецПроцедуры // ${1:ИмяПроцедуры}()
- description: Процедура модуля формы
  tabTrigger: Процедура
  scope: source.bsl
  content: |+
    // <Описание процедуры>
    //
    // Параметры:
    //  <Параметр1>  - <Тип.Вид> - <описание параметра>
    //                 <продолжение описания параметра>
    //  <Параметр2>  - <Тип.Вид> - <описание параметра>
    //                 <продолжение описания параметра>
    //
    &${1:ВыберитеДирективуКомпиляции}
    Процедура ${2:ИмяПроцедуры}()
    	$0
    КонецПроцедуры // ${2:ИмяПроцедуры}()
- description: Процедура модуля команды
  tabTrigger: Процедура
  scope: source.bsl
  content: |+
    // <Описание процедуры>
    //
    // Параметры:
    //  <Параметр1>  - <Тип.Вид> - <описание параметра>
    //                 <продолжение описания параметра>
    //  <Параметр2>  - <Тип.Вид> - <описание параметра>
    //                 <продолжение описания параметра>
    //
    &${1:ВыберитеДирективуКомпиляции}
    Процедура ${2:ИмяПроцедуры}()
    	$0
    КонецПроцедуры // ${2:ИмяПроцедуры}()
- description: Функция
  tabTrigger: Функция
  scope: source.bsl
  content: |+
    Функция ${1:ИмяФункции}()
    	$0
    КонецФункции // ${1:ИмяФункции}()
- description: Функция (с заголовком)
  tabTrigger: Функция
  scope: source.bsl
  content: |+
    // <Описание функции>
    //
    // Параметры:
    //  <Параметр1>  - <Тип.Вид> - <описание параметра>
    //                 <продолжение описания параметра>
    //  <Параметр2>  - <Тип.Вид> - <описание параметра>
    //                 <продолжение описания параметра>
    //
    // Возвращаемое значение:
    //   <Тип.Вид>   - <описание возвращаемого значения>
    //
    Функция ${1:ИмяФункции}()
    	$0
    КонецФункции // ${1:ИмяФункции}()
- description: Функция модуля формы
  tabTrigger: Функция
  scope: source.bsl
  content: |+
    // <Описание функции>
    //
    // Параметры:
    //  <Параметр1>  - <Тип.Вид> - <описание параметра>
    //                 <продолжение описания параметра>
    //  <Параметр2>  - <Тип.Вид> - <описание параметра>
    //                 <продолжение описания параметра>
    //
    // Возвращаемое значение:
    //   <Тип.Вид>   - <описание возвращаемого значения>
    //
    &${1:ВыберитеДирективуКомпиляции}
    Функция ${2:ИмяФункции}()
    	$0
    КонецФункции // ${2:ИмяФункции}()
- description: Функция модуля команды
  tabTrigger: Функция
  scope: source.bsl
  content: |+
    // <Описание функции>
    //
    // Параметры:
    //  <Параметр1>  - <Тип.Вид> - <описание параметра>
    //                 <продолжение описания параметра>
    //  <Параметр2>  - <Тип.Вид> - <описание параметра>
    //                 <продолжение описания параметра>
    //
    // Возвращаемое значение:
    //   <Тип.Вид>   - <описание возвращаемого значения>
    //
    &${1:ВыберитеДирективуКомпиляции}
    Функция ${2:ИмяФункции}()
    	$0
    КонецФункции // ${2:ИмяФункции}()
- description: Возврат
  tabTrigger: Возврат
  scope: source.bsl
  content: "Возврат;$0"
- description: Попытка
  tabTrigger: Попытка
  scope: source.bsl
  content: |+
    Попытка
    	$0
    Исключение
    КонецПопытки;
- description: Директива компиляции
  tabTrigger: Директива
  scope: source.bsl
  content: "&${1:ВыберитеДирективуКомпиляции}"
- description: Инструкция Если
  tabTrigger: Инструкция
  scope: source.bsl
  content: |+
    #Если ${1:ВыберитеИнструкциюПрепроцессора} Тогда
    	$0
    #КонецЕсли
- description: Инструкция Область
  tabTrigger: Область
  scope: source.bsl
  content: |+
    #Область $0
    #КонецОбласти
- description: Перечисление
  tabTrigger: Перечисление
  scope: source.bsl
  content: "ПредопределенноеЗначение(\"Перечисление.${1:ВыберитеЗначениеПеречисления}\")"
- description: Получить функциональную опцию
  tabTrigger: Функциональнаяопция
  scope: source.bsl
  content: "ПолучитьФункциональнуюОпцию(\"${1:ВыберитеФункциональнуюОпцию}\")"
- description: Получить функциональную опцию интерфейса
  tabTrigger: Функциональнаяопция
  scope: source.bsl
  content: "ПолучитьФункциональнуюОпциюИнтерфейса(\"${1:ВыберитеФункциональнуюОпцию}\")"
- description: Открыть общую форму
  tabTrigger: ОткрытьФорму
  scope: source.bsl
  content: "ОткрытьФорму(\"ОбщаяФорма.${1:ВыберитеОбщуюФорму}\");"
- description: Открыть общую форму (с параметрами)
  tabTrigger: ОткрытьФорму
  scope: source.bsl
  content: |+
    ПараметрыФормы = Новый Структура;
    ПараметрыФормы.Вставить("$0", );
    ОткрытьФорму("ОбщаяФорма.${1:ВыберитеОбщуюФорму}", ПараметрыФормы);
- description: Получить общую форму
  tabTrigger: ПолучитьФорму
  scope: source.bsl
  content: "ПолучитьФорму(\"ОбщаяФорма.${1:ВыберитеОбщуюФорму}\");"
- description: Получить общую форму (с параметрами)
  tabTrigger: ПолучитьФорму
  scope: source.bsl
  content: |+
    ПараметрыФормы = Новый Структура;
    ПараметрыФормы.Вставить("$0", );
    Форма = ПолучитьФорму("ОбщаяФорма.${1:ВыберитеОбщуюФорму}");
- description: Открыть форму плана обмена
  tabTrigger: ОткрытьФорму
  scope: source.bsl
  content: "ОткрытьФорму(\"ПланОбмена.${1:ВыберитеПланОбмена}.${2:ВыберитеФорму}\");"
- description: Открыть форму плана обмена (с параметрами)
  tabTrigger: ОткрытьФорму
  scope: source.bsl
  content: |+
    ПараметрыФормы = Новый Структура;
    ПараметрыФормы.Вставить("$0", );
    ОткрытьФорму("ПланОбмена.${1:ВыберитеПланОбмена}.${2:ВыберитеФорму}", ПараметрыФормы);
- description: Получить форму плана обмена
  tabTrigger: ПолучитьФорму
  scope: source.bsl
  content: "ПолучитьФорму(\"ПланОбмена.${1:ВыберитеПланОбмена}.${2:ВыберитеФорму}\");"
- description: Получить форму плана обмена (с параметрами)
  tabTrigger: ПолучитьФорму
  scope: source.bsl
  content: |+
    ПараметрыФормы = Новый Структура;
    ПараметрыФормы.Вставить("$0", );
    Форма = ПолучитьФорму("ПланОбмена.${1:ВыберитеПланОбмена}.${2:ВыберитеФорму}", ПараметрыФормы);
- description: Обход элементов
  tabTrigger: ПланыОбменаВыбрать
  scope: source.bsl
  content: |+
    Выборка = ПланыОбмена.$1.Выбрать();
    Пока Выборка.Следующий() Цикл
    	$0
    КонецЦикла;
- description: Получить/установить константу
  tabTrigger: Константы
  scope: source.bsl
  content: "Константы.$1.${2:ВыборМетода}()"
- description: Установить константу
  tabTrigger: Константы
  scope: source.bsl
  content: "Константы.$1.Установить($0);"
- description: Получить константу
  tabTrigger: Константы
  scope: source.bsl
  content: "Константы.$1.Получить()"
- description: Открыть форму справочника
  tabTrigger: ОткрытьФорму
  scope: source.bsl
  content: "ОткрытьФорму(\"Справочник.${1:ВыберитеСправочник}.${2:ВыберитеФорму}$0\");"
- description: Открыть форму справочника (с параметрами)
  tabTrigger: ОткрытьФорму
  scope: source.bsl
  content: |+
    ПараметрыФормы = Новый Структура;
    ПараметрыФормы.Вставить("$0", );
    ОткрытьФорму("Справочник.${1:ВыберитеСправочник}.${2:ВыберитеФорму}", ПараметрыФормы);
- description: Получить форму справочника
  tabTrigger: ПолучитьФорму
  scope: source.bsl
  content: "ПолучитьФорму(\"Справочник.${1:ВыберитеСправочник}.${2:ВыберитеФорму}$0\");"
- description: Получить форму справочника (с параметрами)
  tabTrigger: ПолучитьФорму
  scope: source.bsl
  content: |+
    ПараметрыФормы = Новый Структура;
    ПараметрыФормы.Вставить("$0", );
    Форма = ПолучитьФорму("Справочник.${1:ВыберитеСправочник}.${2:ВыберитеФорму}", ПараметрыФормы);
- description: Обход элементов
  tabTrigger: СправочникиВыбрать
  scope: source.bsl
  content: |+
    Выборка = Справочники.$1.Выбрать();
    Пока Выборка.Следующий() Цикл
    	$0
    КонецЦикла;
- description: Обход элементов иерархически
  tabTrigger: СправочникиВыбратьИерархически
  scope: source.bsl
  content: |+
    Выборка = Справочники.$1.ВыбратьИерархически();
    Пока Выборка.Следующий() Цикл
    	$0
    КонецЦикла;
- description: Открыть форму документа
  tabTrigger: ОткрытьФорму
  scope: source.bsl
  content: "ОткрытьФорму(\"Документ.${1:ВыберитеДокумент}.${2:ВыберитеФорму}$0\");"
- description: Открыть форму документа (с параметрами)
  tabTrigger: ОткрытьФорму
  scope: source.bsl
  content: |+
    ПараметрыФормы = Новый Структура;
    ПараметрыФормы.Вставить("$0", );
    ОткрытьФорму("Документ.${1:ВыберитеДокумент}.${2:ВыберитеФорму}", ПараметрыФормы);
- description: Получить форму документа
  tabTrigger: ПолучитьФорму
  scope: source.bsl
  content: "ПолучитьФорму(\"Документ.${1:ВыберитеДокумент}.${2:ВыберитеФорму}$0\");"
- description: Получить форму документа (с параметрами)
  tabTrigger: ПолучитьФорму
  scope: source.bsl
  content: |+
    ПараметрыФормы = Новый Структура;
    ПараметрыФормы.Вставить("$0", );
    Форма = ПолучитьФорму("Документ.${1:ВыберитеДокумент}.${2:ВыберитеФорму}", ПараметрыФормы);
- description: Обход документов
  tabTrigger: ДокументыВыбрать
  scope: source.bsl
  content: |+
    Выборка = Документы.$1.Выбрать();
    Пока Выборка.Следующий() Цикл
    	$0
    КонецЦикла;
- description: Движения
  tabTrigger: Движения
  scope: source.bsl
  content: "Движения.${1:ВыборРегистра}"
- description: Открыть форму отчета
  tabTrigger: ОткрытьФорму
  scope: source.bsl
  content: "ОткрытьФорму(\"Отчет.${1:ВыберитеОтчет}.${2:ВыберитеФорму}$0\");"
- description: Открыть форму отчета (с параметрами)
  tabTrigger: ОткрытьФорму
  scope: source.bsl
  content: |+
    ПараметрыФормы = Новый Структура;
    ПараметрыФормы.Вставить("$0", );
    ОткрытьФорму("Отчет.${1:ВыберитеОтчет}.${2:ВыберитеФорму}", ПараметрыФормы);
- description: Получить форму отчета
  tabTrigger: ПолучитьФорму
  scope: source.bsl
  content: "ПолучитьФорму(\"Отчет.${1:ВыберитеОтчет}.${2:ВыберитеФорму}$0\");"
- description: Получить форму отчета (с параметрами)
  tabTrigger: ПолучитьФорму
  scope: source.bsl
  content: |+
    ПараметрыФормы = Новый Структура;
    ПараметрыФормы.Вставить("$0", );
    Форма = ПолучитьФорму("Отчет.${1:ВыберитеОтчет}.${2:ВыберитеФорму}", ПараметрыФормы);
- description: Открыть форму обработки
  tabTrigger: ОткрытьФорму
  scope: source.bsl
  content: "ОткрытьФорму(\"Обработка.${1:ВыберитеОбработку}.${2:ВыберитеФорму}$0\");"
- description: Открыть форму обработки (с параметрами)
  tabTrigger: ОткрытьФорму
  scope: source.bsl
  content: |+
    ПараметрыФормы = Новый Структура;
    ПараметрыФормы.Вставить("$0", );
    ОткрытьФорму("Обработка.${1:ВыберитеОбработку}.${2:ВыберитеФорму}", ПараметрыФормы);
- description: Получить форму обработки
  tabTrigger: ПолучитьФорму
  scope: source.bsl
  content: "ПолучитьФорму(\"Обработка.${1:ВыберитеОбработку}.${2:ВыберитеФорму}$0\");"
- description: Получить форму обработки (с параметрами)
  tabTrigger: ПолучитьФорму
  scope: source.bsl
  content: |+
    ПараметрыФормы = Новый Структура;
    ПараметрыФормы.Вставить("$0", );
    Форма = ПолучитьФорму("Обработка.${1:ВыберитеОбработку}.${2:ВыберитеФорму}", ПараметрыФормы);
- description: Открыть форму плана видов характеристик
  tabTrigger: ОткрытьФорму
  scope: source.bsl
  content: "ОткрытьФорму(\"ПланВидовХарактеристик.${1:ВыберитеПвх}.${2:ВыберитеФорму}$0\");"
- description: Открыть форму плана видов характеристик (с параметрами)
  tabTrigger: ОткрытьФорму
  scope: source.bsl
  content: |+
    ПараметрыФормы = Новый Структура;
    ПараметрыФормы.Вставить("$0", );
    ОткрытьФорму("ПланВидовХарактеристик.${1:ВыберитеПвх}.${2:ВыберитеФорму}", ПараметрыФормы);
- description: Получить форму плана видов характеристик
  tabTrigger: ПолучитьФорму
  scope: source.bsl
  content: "ПолучитьФорму(\"ПланВидовХарактеристик.${1:ВыберитеПвх}.${2:ВыберитеФорму}$0\");"
- description: Получить форму плана видов характеристик (с параметрами)
  tabTrigger: ПолучитьФорму
  scope: source.bsl
  content: |+
    ПараметрыФормы = Новый Структура;
    ПараметрыФормы.Вставить("$0", );
    Форма = ПолучитьФорму("ПланВидовХарактеристик.${1:ВыберитеПвх}.${2:ВыберитеФорму}", ПараметрыФормы);
- description: Обход видов характеристик
  tabTrigger: ПланыВидовХарактеристикВыбрать
  scope: source.bsl
  content: |+
    Выборка = ПланыВидовХарактеристик.$1.Выбрать();
    Пока Выборка.Следующий() Цикл
    	$0
    КонецЦикла;
- description: Открыть форму плана счетов
  tabTrigger: ОткрытьФорму
  scope: source.bsl
  content: "ОткрытьФорму(\"ПланСчетов.${1:ВыберитеПланСчетов}.${2:ВыберитеФорму}$0\");"
- description: Открыть форму плана счетов (с параметрами)
  tabTrigger: ОткрытьФорму
  scope: source.bsl
  content: |+
    ПараметрыФормы = Новый Структура;
    ПараметрыФормы.Вставить("$0", );
    ОткрытьФорму("ПланСчетов.${1:ВыберитеПланСчетов}.${2:ВыберитеФорму}", ПараметрыФормы);
- description: Получить форму плана счетов
  tabTrigger: ПолучитьФорму
  scope: source.bsl
  content: "ПолучитьФорму(\"ПланСчетов.${1:ВыберитеПланСчетов}.${2:ВыберитеФорму}$0\");"
- description: Получить форму плана счетов (с параметрами)
  tabTrigger: ПолучитьФорму
  scope: source.bsl
  content: |+
    ПараметрыФормы = Новый Структура;
    ПараметрыФормы.Вставить("$0", );
    Форма = ПолучитьФорму("ПланСчетов.${1:ВыберитеПланСчетов}.${2:ВыберитеФорму}", ПараметрыФормы);
- description: Найти по коду
  tabTrigger: ПланыСчетов
  scope: source.bsl
  content: "ПланыСчетов.$1.НайтиПоКоду($0)"
- description: Открыть форму плана видов расчета
  tabTrigger: ОткрытьФорму
  scope: source.bsl
  content: "ОткрытьФорму(\"ПланВидовРасчета.${1:ВыберитеПланВидовРасчета}.${2:ВыберитеФорму}$0\");"
- description: Открыть форму плана видов расчета (с параметрами)
  tabTrigger: ОткрытьФорму
  scope: source.bsl
  content: |+
    ПараметрыФормы = Новый Структура;
    ПараметрыФормы.Вставить("$0", );
    ОткрытьФорму("ПланВидовРасчета.${1:ВыберитеПланВидовРасчета}.${2:ВыберитеФорму}", ПараметрыФормы);
- description: Получить форму плана видов расчета
  tabTrigger: ПолучитьФорму
  scope: source.bsl
  content: "ПолучитьФорму(\"ПланВидовРасчета.${1:ВыберитеПланВидовРасчета}.${2:ВыберитеФорму}$0\");"
- description: Получить форму плана видов расчета (с параметрами)
  tabTrigger: ПолучитьФорму
  scope: source.bsl
  content: |+
    ПараметрыФормы = Новый Структура;
    ПараметрыФормы.Вставить("$0", );
    Форма = ПолучитьФорму("ПланВидовРасчета.${1:ВыберитеПланВидовРасчета}.${2:ВыберитеФорму}", ПараметрыФормы);
- description: Обход видов расчета
  tabTrigger: ПланыВидовРасчетаВыбрать
  scope: source.bsl
  content: |+
    Выборка = ПланыВидовРасчета.$1.Выбрать();
    Пока Выборка.Следующий() Цикл
    	$0
    КонецЦикла;
- description: Открыть форму бизнес-процесса
  tabTrigger: ОткрытьФорму
  scope: source.bsl
  content: "ОткрытьФорму(\"БизнесПроцесс.${1:ВыберитеБизнес-Процесс}.${2:ВыберитеФорму}$0\");"
- description: Открыть форму бизнес-процесса (с параметрами)
  tabTrigger: ОткрытьФорму
  scope: source.bsl
  content: |+
    ПараметрыФормы = Новый Структура;
    ПараметрыФормы.Вставить("$0", );
    ОткрытьФорму("БизнесПроцесс.${1:ВыберитеБизнес-Процесс}.${2:ВыберитеФорму}", ПараметрыФормы);
- description: Получить форму бизнес-процесса
  tabTrigger: ПолучитьФорму
  scope: source.bsl
  content: "ПолучитьФорму(\"БизнесПроцесс.${1:ВыберитеБизнес-Процесс}.${2:ВыберитеФорму}$0\");"
- description: Получить форму бизнес-процесса (с параметрами)
  tabTrigger: ПолучитьФорму
  scope: source.bsl
  content: |+
    ПараметрыФормы = Новый Структура;
    ПараметрыФормы.Вставить("$0", );
    Форма = ПолучитьФорму("БизнесПроцесс.${1:ВыберитеБизнес-Процесс}.${2:ВыберитеФорму}", ПараметрыФормы);
- description: Обход бизнес-процессов
  tabTrigger: БизнесПроцессыВыбрать
  scope: source.bsl
  content: |+
    Выборка = БизнесПроцессы.$1.Выбрать();
    Пока Выборка.Следующий() Цикл
    	$0
    КонецЦикла;
- description: Открыть форму задачи
  tabTrigger: ОткрытьФорму
  scope: source.bsl
  content: "ОткрытьФорму(\"Задача.${1:ВыберитеЗадачу}.${2:ВыберитеФорму}$0\");"
- description: Открыть форму задачи (с параметрами)
  tabTrigger: ОткрытьФорму
  scope: source.bsl
  content: |+
    ПараметрыФормы = Новый Структура;
    ПараметрыФормы.Вставить("$0", );
    ОткрытьФорму("Задача.${1:ВыберитеЗадачу}.${2:ВыберитеФорму}", ПараметрыФормы);
- description: Получить форму задачи
  tabTrigger: ПолучитьФорму
  scope: source.bsl
  content: "ПолучитьФорму(\"Задача.${1:ВыберитеЗадачу}.${2:ВыберитеФорму}$0\");"
- description: Получить форму задачи (с параметрами)
  tabTrigger: ПолучитьФорму
  scope: source.bsl
  content: |+
    ПараметрыФормы = Новый Структура;
    ПараметрыФормы.Вставить("$0", );
    Форма = ПолучитьФорму("Задача.${1:ВыберитеЗадачу}.${2:ВыберитеФорму}", ПараметрыФормы);
- description: Открыть форму регистра сведений
  tabTrigger: ОткрытьФорму
  scope: source.bsl
  content: "ОткрытьФорму(\"РегистрСведений.${1:ВыберитеРегистрСведений}.${2:ВыберитеФорму}$0\");"
- description: Открыть форму регистра сведений (с параметрами)
  tabTrigger: ОткрытьФорму
  scope: source.bsl
  content: |+
    ПараметрыФормы = Новый Структура;
    ПараметрыФормы.Вставить("$0", );
    ОткрытьФорму("РегистрСведений.${1:ВыберитеРегистрСведений}.${2:ВыберитеФорму}", ПараметрыФормы);
- description: Получить форму регистра сведений
  tabTrigger: ПолучитьФорму
  scope: source.bsl
  content: "ПолучитьФорму(\"РегистрСведений.${1:ВыберитеРегистрСведений}.${2:ВыберитеФорму}$0\");"
- description: Получить форму регистра сведений (с параметрами)
  tabTrigger: ПолучитьФорму
  scope: source.bsl
  content: |+
    ПараметрыФормы = Новый Структура;
    ПараметрыФормы.Вставить("$0", );
    Форма = ПолучитьФорму("РегистрСведений.${1:ВыберитеРегистрСведений}.${2:ВыберитеФорму}", ПараметрыФормы);
- description: Выборка записей регистра сведений
  tabTrigger: РегистрыСведенийВыбрать
  scope: source.bsl
  content: |+
    Выборка = РегистрыСведений.${1:ВыберитеРегистрСведений}.Выбрать();
    Пока Выборка.Следующий() Цикл
    	$0
    КонецЦикла;
- description: Выборка записей регистра сведений (по регистратору)
  tabTrigger: РегистрыСведенийВыбратьПоРегистратору
  scope: source.bsl
  content: |+
    Выборка = РегистрСведений.${1:ВыберитеРегистрСведений}.ВыбратьПоРегистратору($0);
    Пока Выборка.Следующий() Цикл
    КонецЦикла;
- description: Открыть форму регистра накопления
  tabTrigger: ОткрытьФорму
  scope: source.bsl
  content: "ОткрытьФорму(\"РегистрНакопления.${1:ВыберитеРегистрНакопления}.${2:ВыберитеФорму}$0\");"
- description: Открыть форму регистра накопления (с параметрами)
  tabTrigger: ОткрытьФорму
  scope: source.bsl
  content: |+
    ПараметрыФормы = Новый Структура;
    ПараметрыФормы.Вставить("$0", );
    ОткрытьФорму("РегистрНакопления.${1:ВыберитеРегистрНакопления}.${2:ВыберитеФорму}", ПараметрыФормы);
- description: Получить форму регистра накопления
  tabTrigger: ПолучитьФорму
  scope: source.bsl
  content: "ПолучитьФорму(\"РегистрНакопления.${1:ВыберитеРегистрНакопления}.${2:ВыберитеФорму}$0\");"
- description: Получить форму регистра накопления (с параметрами)
  tabTrigger: ПолучитьФорму
  scope: source.bsl
  content: |+
    ПараметрыФормы = Новый Структура;
    ПараметрыФормы.Вставить("$0", );
    Форма = ПолучитьФорму("РегистрНакопления.${1:ВыберитеРегистрНакопления}.${2:ВыберитеФорму}", ПараметрыФормы);
- description: Выборка записей регистра накопления
  tabTrigger: РегистрНакопленияВыбрать
  scope: source.bsl
  content: |+
    Выборка = РегистрНакопления.${1:ВыберитеРегистрНакопления}.Выбрать();
    Пока Выборка.Следующий() Цикл
    	$0
    КонецЦикла;
- description: Выборка записей регистра накопления (по регистратору)
  tabTrigger: РегистрНакопленияВыбратьПоРегистратору
  scope: source.bsl
  content: |+
    Выборка = РегистрНакопления.${1:ВыберитеРегистрНакопления}.ВыбратьПоРегистратору($0);
    Пока Выборка.Следующий() Цикл
    КонецЦикла;
- description: Открыть форму регистра бухгалтерии
  tabTrigger: ОткрытьФорму
  scope: source.bsl
  content: "ОткрытьФорму(\"РегистрБухгалтерии.${1:ВыберитеРегистрБухгалтерии}.${2:ВыберитеФорму}$0\");"
- description: Открыть форму регистра бухгалтерии (с параметрами)
  tabTrigger: ОткрытьФорму
  scope: source.bsl
  content: |+
    ПараметрыФормы = Новый Структура;
    ПараметрыФормы.Вставить("$0", );
    ОткрытьФорму("РегистрБухгалтерии.${1:ВыберитеРегистрБухгалтерии}.${2:ВыберитеФорму}", ПараметрыФормы);
- description: Получить форму регистра бухгалтерии
  tabTrigger: ПолучитьФорму
  scope: source.bsl
  content: "ПолучитьФорму(\"РегистрБухгалтерии.${1:ВыберитеРегистрБухгалтерии}.${2:ВыберитеФорму}$0\");"
- description: Получить форму регистра бухгалтерии (с параметрами)
  tabTrigger: ПолучитьФорму
  scope: source.bsl
  content: |+
    ПараметрыФормы = Новый Структура;
    ПараметрыФормы.Вставить("$0", );
    Форма = ПолучитьФорму("РегистрБухгалтерии.${1:ВыберитеРегистрБухгалтерии}.${2:ВыберитеФорму}", ПараметрыФормы);
- description: Выборка записей регистра бухгалтерии
  tabTrigger: РегистрыБухгалтерииВыбрать
  scope: source.bsl
  content: |+
    Выборка = РегистрыБухгалтерии.${1:ВыберитеРегистрБухгалтерии}.Выбрать();
    Пока Выборка.Следующий() Цикл
    	$0
    КонецЦикла;
- description: Выборка записей регистра бухгалтерии (по регистратору)
  tabTrigger: РегистрыБухгалтерииВыбратьПоРегистратору
  scope: source.bsl
  content: |+
    Выборка = РегистрыБухгалтерии.${1:ВыберитеРегистрБухгалтерии}.ВыбратьПоРегистратору($0);
    Пока Выборка.Следующий() Цикл
    КонецЦикла;
- description: Открыть форму регистра расчета
  tabTrigger: ОткрытьФорму
  scope: source.bsl
  content: "ОткрытьФорму(\"РегистрРасчета.${1:ВыберитеРегистрРасчета}.${2:ВыберитеФорму}$0\");"
- description: Открыть форму регистра расчета (с параметрами)
  tabTrigger: ОткрытьФорму
  scope: source.bsl
  content: |+
    ПараметрыФормы = Новый Структура;
    ПараметрыФормы.Вставить("$0", );
    ОткрытьФорму("РегистрРасчета.${1:ВыберитеРегистрРасчета}.${2:ВыберитеФорму}", ПараметрыФормы);
- description: Получить форму регистра расчета
  tabTrigger: ПолучитьФорму
  scope: source.bsl
  content: "ПолучитьФорму(\"РегистрРасчета.${1:ВыберитеРегистрРасчета}.${2:ВыберитеФорму}$0\");"
- description: Получить форму регистра расчета (с параметрами)
  tabTrigger: ПолучитьФорму
  scope: source.bsl
  content: |+
    ПараметрыФормы = Новый Структура;
    ПараметрыФормы.Вставить("$0", );
    Форма = ПолучитьФорму("РегистрРасчета.${1:ВыберитеРегистрРасчета}.${2:ВыберитеФорму}", ПараметрыФормы);
- description: Выборка записей регистра расчета
  tabTrigger: РегистрыРасчетаВыбрать
  scope: source.bsl
  content: |+
    Выборка = РегистрыРасчета.${1:ВыберитеРегистрРасчета}.Выбрать();
    Пока Выборка.Следующий() Цикл
    	$0
    КонецЦикла;
- description: Выборка записей регистра расчета (по регистратору)
  tabTrigger: РегистрыРасчетаВыбратьПоРегистратору
  scope: source.bsl
  content: |+
    Выборка = РегистрыРасчета.${1:ВыберитеРегистрРасчета}.ВыбратьПоРегистратору($0);
    Пока Выборка.Следующий() Цикл
    КонецЦикла;
- description: Сообщение
  tabTrigger: Сообщение
  scope: source.bsl
  content: |+
    Сообщение = Новый СообщениеПользователю;
    Сообщение.Текст = "$0";
    Сообщение.Поле = "";
    Сообщение.УстановитьДанные();
    Сообщение.Сообщить();
- description: Предупреждение
  tabTrigger: Предупреждение
  scope: source.bsl
  content: "Предупреждение($0);"
- description: Формат
  tabTrigger: Формат
  scope: source.bsl
  content: "Формат($0, \"$1\")"
- description: Создать структуру
  tabTrigger: Структура
  scope: source.bsl
  content: "Новый Структура(\"$0\", )"
- description: Запрос
  tabTrigger: Запрос
  scope: source.bsl
  content: |+
    Запрос = Новый Запрос;
    Запрос.Текст = "$1";
    Результат = Запрос.Выполнить();
    Выборка = Результат.Выбрать();
    Пока Выборка.Следующий() Цикл
      $0
    КонецЦикла;
- description: Запрос с параметром
  tabTrigger: Запрос
  scope: source.bsl
  content: |+
    Запрос = Новый Запрос;
    Запрос.Текст = "$1";
    Запрос.УстановитьПараметр("$0", );
    Результат = Запрос.Выполнить();
    Выборка = Результат.Выбрать();
    Пока Выборка.Следующий() Цикл
    КонецЦикла;
- description: Вопрос
  tabTrigger: Вопрос
  scope: source.bsl
  content: "Вопрос(\"${1:ТекстВопроса}\", ${2:РежимДиалогаВопрос})"
- description: Вопрос с анализом результата
  tabTrigger: Вопрос
  scope: source.bsl
  content: "Вопрос(\"${1:ТекстВопроса}\", ${2:РежимДиалогаВопрос}) = ${3:КодВозвратаДиалога}"
- description: Проверка типа
  tabTrigger: ПроверитьТип
  scope: source.bsl
  content: |+
    Если ТипЗнч(${1:ВыражениеДляПроверкиТипа}) = Тип("${2:ВыберитеТип}") Тогда
    	$0
    КонецЕсли;
- description: If
  tabTrigger: If
  scope: source.bsl
  content: |+
    If ${1:Condition} Then
    	$0
    EndIf;
- description: IfElse
  tabTrigger: If
  scope: source.bsl
  content: |+
    If ${1:Condition} Then
    	$0
    Else
    EndIf;
- description: While
  tabTrigger: While
  scope: source.bsl
  content: |+
    While ${1:Condition} Do
    	$0
    EndDo;
- description: For
  tabTrigger: For
  scope: source.bsl
  content: |+
    For ${1:Counter} To ${2:Limit} Do
    	$0
    EndDo;
- description: For Each
  tabTrigger: ForEach
  scope: source.bsl
  content: |+
    For Each ${1:Variable} In ${2:Collection} Do
    	$0
    EndDo;
- description: Procedure
  tabTrigger: Procedure
  scope: source.bsl
  content: |+
    Procedure ${1:ProcedureName}()
    	$0
    EndProcedure
- description: Procedure (with header)
  tabTrigger: Procedure
  scope: source.bsl
  content: |+
    // <Procedure description>
    //
    // Parameters:
    //  <Parameter1>  - <Type.Subtype> - <parameter description>
    //                  <parameter description continued>
    //  <Parameter2>  - <Type.Subtype> - <parameter description>
    //                  <parameter description continued>
    //
    Procedure ${1:ProcedureName}()
    	$0
    EndProcedure // ${1:ProcedureName}()
- description: Procedure in a form module
  tabTrigger: Procedure
  scope: source.bsl
  content: |+
    // <Procedure description>
    //
    // Parameters:
    //  <Parameter1>  - <Type.Subtype> - <parameter description>
    //                  <parameter description continued>
    //  <Parameter2>  - <Type.Subtype> - <parameter description>
    //                  <parameter description continued>
    //
    &${1:ChooseACompilationDirective}
    Procedure ${2:ProcedureName}()
    	$0
    EndProcedure // ${2:ProcedureName}()
- description: Procedure in a command module
  tabTrigger: Procedure
  scope: source.bsl
  content: |+
    // <Procedure description>
    //
    // Parameters:
    //  <Parameter1>  - <Type.Subtype> - <parameter description>
    //                  <parameter description continued>
    //  <Parameter2>  - <Type.Subtype> - <parameter description>
    //                  <parameter description continued>
    //
    &${1:ChooseACompilationDirective}
    Procedure ${2:ProcedureName}()
    	$0
    EndProcedure // ${2:ProcedureName}()
- description: Function
  tabTrigger: Function
  scope: source.bsl
  content: |+
    Function ${1:FunctionName}()
    	$0
    EndFunction // ${1:FunctionName}()
- description: Function (with header)
  tabTrigger: Function
  scope: source.bsl
  content: |+
    // <Function description>
    //
    //
    // Parameters:
    //  <Parameter1>  - <Type.Subtype> - <parameter description>
    //                 <parameter description continued>
    //  <Parameter2>  - <Type.Subtype> - <parameter description>
    //                 <parameter description continued>
    //
    // Returns:
    //   <Type.Subtype>   - <returned value description>
    //
    Function ${1:FunctionName}()
    	$0
    EndFunction // ${1:FunctionName}()
- description: Function in a form module
  tabTrigger: Function
  scope: source.bsl
  content: |+
    // <Function description>
    //
    //
    // Parameters:
    //  <Parameter1>  - <Type.Subtype> - <parameter description>
    //                 <parameter description continued>
    //  <Parameter2>  - <Type.Subtype> - <parameter description>
    //                 <parameter description continued>
    //
    // Returns:
    //   <Type.Subtype>   - <returned value description>
    //
    &${1:ChooseACompilationDirective}
    Function ${2:FunctionName}()
    	$0
    EndFunction // ${2:FunctionName}()
- description: Function in a command module
  tabTrigger: Function
  scope: source.bsl
  content: |+
    // <Function description>
    //
    //
    // Parameters:
    //  <Parameter1>  - <Type.Subtype> - <parameter description>
    //                 <parameter description continued>
    //  <Parameter2>  - <Type.Subtype> - <parameter description>
    //                 <parameter description continued>
    //
    // Returns:
    //   <Type.Subtype>   - <returned value description>
    //
    &${1:ChooseACompilationDirective}
    Function ${2:FunctionName}()
    	$0
    EndFunction // ${2:FunctionName}()
- description: Return
  tabTrigger: Return
  scope: source.bsl
  content: "Return;$0"
- description: Try
  tabTrigger: Try
  scope: source.bsl
  content: |+
    Try
    	$0
    Except
    EndTry;
- description: Compilation directive
  tabTrigger: Directive
  scope: source.bsl
  content: "&${1:ChooseACompilationDirective}"
- description: Instruction If
  tabTrigger: Instrution
  scope: source.bsl
  content: |+
    #If ${1:ChooseAPreprocessorInstruction} Then
    	$0
    #EndIf
- description: Instruction Region
  tabTrigger: Region
  scope: source.bsl
  content: |+
    #Region $0
    #EndRegion
- description: Enumeration
  tabTrigger: Enums
  scope: source.bsl
  content: "PredefinedValue(\"Enum.${1:ChooseAnEnumerationValue}\")"
- description: Get a functional option
  tabTrigger: Functionaloption
  scope: source.bsl
  content: "GetFunctionalOption(\"${1:ChooseAFunctionalOption}\")"
- description: Get an interface functional option
  tabTrigger: Functionaloption
  scope: source.bsl
  content: "GetInterfaceFunctionalOption(\"${1:ChooseAFunctionalOption}\")"
- description: Open a common form
  tabTrigger: OpenForm
  scope: source.bsl
  content: "OpenForm(\"CommonForm.${1:ChooseACommonForm}\");"
- description: Open a common form (with parameters)
  tabTrigger: OpenForm
  scope: source.bsl
  content: |+
    FormParameters = New Structure;
    FormParameters.Insert("$0", );
    OpenForm("CommonForm.${1:ChooseACommonForm}", FormParameters);
- description: Get a common form
  tabTrigger: GetForm
  scope: source.bsl
  content: "GetForm(\"CommonForm.${1:ChooseACommonForm}\");"
- description: Get a common form (with parameters)
  tabTrigger: GetForm
  scope: source.bsl
  content: |+
    FormParameters = New Structure;
    FormParameters.Insert("$0", );
    Form = GetForm("CommonForm.${1:ChooseACommonForm}");
- description: Open an exchange plan form
  tabTrigger: OpenForm
  scope: source.bsl
  content: "OpenForm(\"ExchangePlan.${1:ChooseAnExchangePlan}.${2:ChooseForm}\");"
- description: Open an exchange plan form (with parameters)
  tabTrigger: OpenForm
  scope: source.bsl
  content: |+
    FormParameters = New Structure;
    FormParameters.Insert("$0", );
    OpenForm("ExchangePlan.${1:ChooseAnExchangePlan}.${2:ChooseForm}", FormParameters);
- description: Get an exchange plan form
  tabTrigger: GetForm
  scope: source.bsl
  content: "GetForm(\"ExchangePlan.${1:ChooseAnExchangePlan}.${2:ChooseForm}\");"
- description: Get an exchange plan form (with parameters)
  tabTrigger: GetForm
  scope: source.bsl
  content: |+
    FormParameters = New Structure;
    FormParameters.Insert("$0", );
    Form = GetForm("ExchangePlan.${1:ChooseAnExchangePlan}.${2:ChooseForm}", FormParameters);
- description: Items traversal
  tabTrigger: ExchangePlansChoose
  scope: source.bsl
  content: |+
    Selection = ExchangePlans.$1.Choose();
    While Selection.Next() Do
    	$0
    EndDo;
- description: Get/Set constant
  tabTrigger: Constants
  scope: source.bsl
  content: "Constants.$1.${2:SelectVariant}()"
- description: Set constant
  tabTrigger: Constants
  scope: source.bsl
  content: "Constants.$1.Set($0);"
- description: Get constant
  tabTrigger: Constants
  scope: source.bsl
  content: "Constants.$1.Get()"
- description: Open a catalog form
  tabTrigger: OpenForm
  scope: source.bsl
  content: "OpenForm(\"Catalog.${1:ChooseACatalog}.${2:ChooseForm}$0\");"
- description: Open a catalog form (with parameters)
  tabTrigger: OpenForm
  scope: source.bsl
  content: |+
    FormParameters = New Structure;
    FormParameters.Insert("$0", );
    OpenForm("Catalog.${1:ChooseCatalog}.${2:ChooseForm}", FormParameters);
- description: Get a catalog form
  tabTrigger: GetForm
  scope: source.bsl
  content: "GetForm(\"Catalog.${1:ChooseACatalog}.${2:ChooseForm}$0\");"
- description: Get a catalog form (with parameters)
  tabTrigger: GetForm
  scope: source.bsl
  content: |+
    FormParameters = New Structure;
    FormParameters.Insert("$0", );
    Form = GetForm("Catalog.${1:ChooseCatalog}.${2:ChooseForm}", FormParameters);
- description: Item traversal
  tabTrigger: CatalogsSelect
  scope: source.bsl
  content: |+
    Select = Catalogs.$1.Select();
    While Select.Next() Do
    	$0
    EndDo;
- description: Items hierarchical traversal
  tabTrigger: CatalogsSelectHierarchicaly
  scope: source.bsl
  content: |+
    Select = Catalogs.$1.SelectHierarchicaly();
    While Select.Next() Do
    	$0
    EndDo;
- description: Open a document form
  tabTrigger: OpenForm
  scope: source.bsl
  content: "OpenForm(\"Document.${1:ChooseADocument}.${2:ChooseForm}$0\");"
- description: Open a document form (with parameters)
  tabTrigger: OpenForm
  scope: source.bsl
  content: |+
    FormParameters = New Structure;
    FormParameters.Insert("$0", );
    OpenForm("Document.${1:ChooseADocument}.${2:ChooseForm}", FormParameters);
- description: Get a document form
  tabTrigger: GetForm
  scope: source.bsl
  content: "GetForm(\"Document.${1:ChooseADocument}.${2:ChooseForm}$0\");"
- description: Get a document form (with parameters)
  tabTrigger: GetForm
  scope: source.bsl
  content: |+
    FormParameters = New Structure;
    FormParameters.Insert("$0", );
    Form = GetForm("Document.${1:ChooseADocument}.${2:ChooseForm}", FormParameters);
- description: Document walk-through
  tabTrigger: DocumentsSelect
  scope: source.bsl
  content: |+
    Select = Documents.$1.Select();
    While Selection.Next() Do
    	$0
    EndDo;
- description: RegisterRecords
  tabTrigger: RegisterRecords
  scope: source.bsl
  content: "RegisterRecords.${1:ChooseARegister}"
- description: Open a report form
  tabTrigger: OpenForm
  scope: source.bsl
  content: "OpenForm(\"Report.${1:ChooseAReport}.${2:ChooseForm}$0\");"
- description: Open a report form (with parameters)
  tabTrigger: OpenForm
  scope: source.bsl
  content: |+
    FormParameters = New Structure;
    FormParameters.Insert("$0", );
    OpenForm("Report.${1:ChooseAReport}.${2:ChooseForm}", FormParameters);
- description: Get a report form
  tabTrigger: GetForm
  scope: source.bsl
  content: "GetForm(\"Report.${1:ChooseAReport}.${2:ChooseForm}$0\");"
- description: Get a report form (with parameters)
  tabTrigger: GetForm
  scope: source.bsl
  content: |+
    FormParameters = New Structure;
    FormParameters.Insert("$0", );
    Form = GetForm("Report.${1:ChooseAReport}.${2:ChooseForm}", FormParameters);
- description: Open a data processor form
  tabTrigger: OpenForm
  scope: source.bsl
  content: "OpenForm(\"DataProcessor.${1:ChooseADataProcessor}.${2:ChooseForm}$0\");"
- description: Open a data processor form (with parameters)
  tabTrigger: OpenForm
  scope: source.bsl
  content: |+
    FormParameters = New Structure;
    FormParameters.Insert("$0", );
    OpenForm("DataProcessor.${1:ChooseADataProcessor}}.${2:ChooseForm}", FormParameters);
- description: Get a data processor form
  tabTrigger: GetForm
  scope: source.bsl
  content: "GetForm(\"DataProcessor.${1:ChooseADataProcessor}.${2:ChooseForm}$0\");"
- description: Get a data processor form (with parameters)
  tabTrigger: GetForm
  scope: source.bsl
  content: |+
    FormParameters = New Structure;
    FormParameters.Insert("$0", );
    Form = GetForm("DataProcessor.${1:ChooseADataProcessor}.${2:ChooseForm}", FormParameters);
- description: Open a chart of characteristic types form
  tabTrigger: OpenForm
  scope: source.bsl
  content: "OpenForm(\"ChartOfCharacteristicTypes.${1:ChooseAChartOfCharateristicTypes}.${2:ChooseForm}$0\");"
- description: Open a chart of characteristic types form (with parameters)
  tabTrigger: OpenForm
  scope: source.bsl
  content: |+
    FormParameters = New Structure;
    FormParameters.Insert("$0", );
    OpenForm("ChartOfCharacteristicTypes.${1:ChooseAChartOfCharacteristicTypes}.${2:ChooseForm}", FormParameters);
- description: Get a chart of characteristic types form
  tabTrigger: GetForm
  scope: source.bsl
  content: "GetForm(\"ChartOfCharacteristicTypes.${1:ChooseAChartOfCharacteristicTypes}.${2:ChooseForm}$0\");"
- description: Get a chart of characteristic types form (with parameters)
  tabTrigger: GetForm
  scope: source.bsl
  content: |+
    FormParameters = New Structure;
    FormParameters.Insert("$0", );
    Form = GetForm("ChartOfCharacteristicTypes.${1:ChooseAChartOfCharacteristicTypes}.${2:ChooseForm}", FormParameters);
- description: Charts of characteristic types traversal
  tabTrigger: ChartOfAccountsChoose
  scope: source.bsl
  content: |+
    Selection = ChartOfAccounts.$1.Choose();
    While Selection.Next() Do
    	$0
    EndDo;
- description: Open a chart of accounts form
  tabTrigger: OpenForm
  scope: source.bsl
  content: "OpenForm(\"ChartOfAccounts.${1:ChooseAChartOfAccounts}.${2:ChooseForm}$0\");"
- description: Open a chart of accounts form (with parameters)
  tabTrigger: OpenForm
  scope: source.bsl
  content: |+
    FormParameters = New Structure;
    FormParameters.Insert("$0", );
    OpenForm("ChartOfAccounts.${1:ChooseAChartOfAccounts}.${2:ChooseForm}", FormParameters);
- description: Get a chart of accounts form
  tabTrigger: GetForm
  scope: source.bsl
  content: "GetForm(\"ChartOfAccounts.${1:ChooseAChartOfAccounts}.${2:ChooseForm}$0\");"
- description: Get a chart of accounts form (with parameters)
  tabTrigger: GetForm
  scope: source.bsl
  content: |+
    FormParameters = New Structure;
    FormParameters.Insert("$0", );
    Form = GetForm("ChartOfAccounts.${1:ChooseAChartOfAccounts}.${2:ChooseForm}", FormParameters);
- description: Find by code
  tabTrigger: ChartsOfAccounts
  scope: source.bsl
  content: "ChartsOfAccounts.$1.FindByCode($0)"
- description: Open a chart of calculation types form
  tabTrigger: OpenForm
  scope: source.bsl
  content: "OpenForm(\"ChartOfCalculationTypes.${1:ChooseAChartOfCalculationTypes}.${2:ChooseForm}$0\");"
- description: Open a chart of calculation types form (with parameters)
  tabTrigger: OpenForm
  scope: source.bsl
  content: |+
    FormParameters = New Structure;
    FormParameters.Insert("$0", );
    OpenForm("ChartOfCalculationTypes.${1:ChooseAChartOfCalculationTypes}.${2:ChooseForm}", FormParameters);
- description: Get a chart of calculation types form
  tabTrigger: GetForm
  scope: source.bsl
  content: "GetForm(\"ChartOfCalculationTypes.${1:ChooseAChartOfCalculationTypes}.${2:ChooseForm}$0\");"
- description: Get a chart of calculation types form (with parameters)
  tabTrigger: GetForm
  scope: source.bsl
  content: |+
    FormParameters = New Structure;
    FormParameters.Insert("$0", );
    Form = GetForm("ChartOfCalculationTypes.${1:ChooseAChartOfCalculationTypes}.${2:ChooseForm}", FormParameters);
- description: Charts of calculation types traversal
  tabTrigger: ChartsOfCalculationTypesChoose
  scope: source.bsl
  content: |+
    Selection = ChartsOfCalculationTypes.$1.Choose();
    While Selection.Next() Do
    	$0
    EndDo;
- description: Open a business process form
  tabTrigger: OpenForm
  scope: source.bsl
  content: "OpenForm(\"BusinessProcess.${1:ChooseABusinessProcess}.${2:ChooseForm}$0\");"
- description: Open a business process form (with parameters)
  tabTrigger: OpenForm
  scope: source.bsl
  content: |+
    FormParameters = New Structure;
    FormParameters.Insert("$0", );
    OpenForm("BusinessProcess.${1:ChooseABusinessProcess}.${2:ChooseForm}", FormParameters);
- description: Get a business process form
  tabTrigger: GetForm
  scope: source.bsl
  content: "GetForm(\"BusinessProcess.${1:ChooseABusinessProcess}.${2:ChooseForm}$0\");"
- description: Get a business process form (with parameters)
  tabTrigger: GetForm
  scope: source.bsl
  content: |+
    FormParameters = New Structure;
    FormParameters.Insert("$0", );
    Form = GetForm("BusinessProcess.${1:ChooseABusinessProcess}.${2:ChooseForm}", FormParameters);
- description: Business processes traversal
  tabTrigger: BusinessProcessesChoose
  scope: source.bsl
  content: |+
    Selection = BusinessProcesses.$1.Choose();
    While Selection.Next() Do
    	$0
    EndDo;
- description: Open a task form
  tabTrigger: OpenForm
  scope: source.bsl
  content: "OpenForm(\"Task.${1:ChooseATask}.${2:ChooseForm}$0\");"
- description: Open a task form (with parameters)
  tabTrigger: OpenForm
  scope: source.bsl
  content: |+
    FormParameters = New Structure;
    FormParameters.Insert("$0", );
    OpenForm("Task.${1:ChooseATask}.${2:ChooseForm}", FormParameters);
- description: Get a task form
  tabTrigger: GetForm
  scope: source.bsl
  content: "GetForm(\"Task.${1:ChooseATask}.${2:ChooseForm}$0\");"
- description: Get a task form (with parameters)
  tabTrigger: GetForm
  scope: source.bsl
  content: |+
    FormParameters = New Structure;
    FormParameters.Insert("$0", );
    Form = GetForm("Task.${1:ChooseATask}.${2:ChooseForm}", FormParameters);
- description: Open an information register form
  tabTrigger: OpenForm
  scope: source.bsl
  content: "OpenForm(\"InformationRegister.${1:ChooseAnInformationRegister}.${2:ChooseForm}$0\");"
- description: Open an information register form (with parameters)
  tabTrigger: OpenForm
  scope: source.bsl
  content: |+
    FormParameters = New Structure;
    FormParameters.Insert("$0", );
    OpenForm("InformationRegister.${1:ChooseAnInformationRegister}.${2:ChooseForm}", FormParameters);
- description: Get an information register form
  tabTrigger: GetForm
  scope: source.bsl
  content: "GetForm(\"InformationRegister.${1:ChooseAnInformationRegister}.${2:ChooseForm}$0\");"
- description: Get an information register form (with parameters)
  tabTrigger: GetForm
  scope: source.bsl
  content: |+
    FormParameters = New Structure;
    FormParameters.Insert("$0", );
    Form = GetForm("InformationRegister.${1:ChooseAnInformationRegister}.${2:ChooseForm}", FormParameters);
- description: Selection of information register records
  tabTrigger: InformationRegisterChoose
  scope: source.bsl
  content: |+
    Selection = InformationRegister.${1:ChooseAnInformationRegister}.Choose();
    While Selection.Next() Do
    	$0
    EndDo;
- description: Selection of information register records (by recorder)
  tabTrigger: InformationRegisterSelectByRecorder
  scope: source.bsl
  content: |+
    Selection = InformationRegister.${1:ChooseAnInformationRegister}.SelectByRecorder($0);
    While Selection.Next() Do
    EndDo;
- description: Open an accumulation register form
  tabTrigger: OpenForm
  scope: source.bsl
  content: "OpenForm(\"AccumulationRegister.${1:ChooseAnAccumulationRegister}.${2:ChooseForm}$0\");"
- description: Open an accumulation register form (with parameters)
  tabTrigger: OpenForm
  scope: source.bsl
  content: |+
    FormParameters = New Structure;
    FormParameters.Insert("$0", );
    OpenForm("AccumulationRegister.${1:ChooseAnAccumulationRegister}.${2:ChooseForm}", FormParameters);
- description: Get an accumulation register form
  tabTrigger: GetForm
  scope: source.bsl
  content: "GetForm(\"AccumulationRegister.${1:ChooseAnAccumulationRegister}.${2:ChooseForm}$0\");"
- description: Get an accumulation register form (with parameters)
  tabTrigger: GetForm
  scope: source.bsl
  content: |+
    FormParameters = New Structure;
    FormParameters.Insert("$0", );
    Form = GetForm("AccumulationRegister.${1:ChooseAnAccumulationRegister}.${2:ChooseForm}", FormParameters);
- description: Selection of accumulation register records
  tabTrigger: AccumulationRegisterChoose
  scope: source.bsl
  content: |+
    Selection = AccumulationRegister.${1:ChooseAnAccumulationRegister}.Choose();
    While Selection.Next() Do
    	$0
    EndDo;
- description: Selection of accumulation register records (by recorder)
  tabTrigger: AccumulationRegisterSelectByRecorder
  scope: source.bsl
  content: |+
    Selection = AccumulationRegister.${1:ChooseAnAccumulationRegister}.SelectByRecorder($0);
    While Selection.Next() Do
    EndDo;
- description: Open an accounting register form
  tabTrigger: OpenForm
  scope: source.bsl
  content: "OpenForm(\"AccountingRegister.${1:ChooseAnAccountingRegister}.${2:ChooseForm}$0\");"
- description: Open an accounting register form (with parameters)
  tabTrigger: OpenForm
  scope: source.bsl
  content: |+
    FormParameters = New Structure;
    FormParameters.Insert("$0", );
    OpenForm("AccountingRegister.${1:ChooseAnAccountingRegister}.${2:ChooseForm}", FormParameters);
- description: Get an accounting register form
  tabTrigger: GetForm
  scope: source.bsl
  content: "GetForm(\"AccountingRegister.${1:ChooseAnAccountingRegister}.${2:ChooseForm}$0\");"
- description: Get an accounting register form (with parameters)
  tabTrigger: GetForm
  scope: source.bsl
  content: |+
    FormParameters = New Structure;
    FormParameters.Insert("$0", );
    Form = GetForm("AccountingRegister.${1:ChooseAnAccountingRegister}.${2:ChooseForm}", FormParameters);
- description: Selection of accounting register records
  tabTrigger: AccountingRegisterChoose
  scope: source.bsl
  content: |+
    Selection = AccountingRegister.${1:ChooseAnAccountingRegister}.Choose();
    While Selection.Next() Do
    	$0
    EndDo;
- description: Selection of accounting register records (by recorder)
  tabTrigger: AccountingRegisterSelectByRecorder
  scope: source.bsl
  content: |+
    Selection = AccountingRegister.${1:ChooseAnAccountingRegister}.SelectByRecorder($0);
    While Selection.Next() Do
    EndDo;
- description: Open a calculation register form
  tabTrigger: OpenForm
  scope: source.bsl
  content: "OpenForm(\"CalculationRegister.${1:ChooseACalculationRegister}.${2:ChooseForm}$0\");"
- description: Open a calculation register form (with parameters)
  tabTrigger: OpenForm
  scope: source.bsl
  content: |+
    FormParameters = New Structure;
    FormParameters.Insert("$0", );
    OpenForm("CalculationRegister.${1:ChooseACalculationRegister}.${2:ChooseForm}", FormParameters);
- description: Get a calculation register form
  tabTrigger: GetForm
  scope: source.bsl
  content: "GetForm(\"CalculationRegister.${1:ChooseACalculationRegister}.${2:ChooseForm}$0\");"
- description: Get a calculation register form (with parameters)
  tabTrigger: GetForm
  scope: source.bsl
  content: |+
    FormParameters = New Structure;
    FormParameters.Insert("$0", );
    Form = GetForm("CalculationRegister.${1:ChooseACalculationRegister}.${2:ChooseForm}", FormParameters);
- description: Selection of calculation register records
  tabTrigger: CalculationRegisterChoose
  scope: source.bsl
  content: |+
    Selection = CalculationRegister.${1:ChooseACalculationRegister}.Choose();
    While Selection.Next() Do
    	$0
    EndDo;
- description: Selection of calculation register records (by recorder)
  tabTrigger: CalculationRegisterSelectByRecorder
  scope: source.bsl
  content: |+
    Selection = CalculationRegister.${1:ChooseACalculationRegister}.SelectByRecorder($0);
    While Selection.Next() Do
    EndDo;
- description: Message
  tabTrigger: Message
  scope: source.bsl
  content: |+
    Message = New UserMessage;
    Message.Text = "$0";
    Message.Field = "";
    Message.SetData();
    Message.Message();
- description: DoMessageBox
  tabTrigger: DoMessageBox
  scope: source.bsl
  content: "DoMessageBox($0);"
- description: Format
  tabTrigger: Format
  scope: source.bsl
  content: "Format($0, \"$1\")"
- description: Create a structure
  tabTrigger: Structure
  scope: source.bsl
  content: "New Structure(\"$0\", )"
- description: Query
  tabTrigger: Query
  scope: source.bsl
  content: |+
    Query = New Query;
    Query.Text = "$1";
    Result = Query.Execute();
    Selection = Result.Choose();
    While Selection.Next() Do
      $0
    EndDo;
- description: Query with parameter
  tabTrigger: Query
  scope: source.bsl
  content: |+
    Query = New Query;
    Query.Text = "$1";
    Query.SetParameter("$0", );
    Result = Query.Execute();
    Selection = Result.Choose();
    While Selection.Next() Do
    EndDo;
- description: Promt
  tabTrigger: DoQueryBox
  scope: source.bsl
  content: "DoQueryBox(\"${1:PromptText}\", ${2:DialogPrompt})"
- description: Conditional Prompt
  tabTrigger: DoQueryBox
  scope: source.bsl
  content: "DoQueryBox(\"${1:PromptText}\", ${2:DialogPrompt}) = ${3:DialogReturnCode}"
- description: Type check
  tabTrigger: TypeCheck
  scope: source.bsl
  content: |+
    If TypeOf(${1:ExpressionForTypeCheck}) = Type("${2:ChooseType}") Then
    	$0
    EndIf;
````
