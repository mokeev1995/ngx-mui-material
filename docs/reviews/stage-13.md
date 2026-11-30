# Ревью этапа 13 — Material: Surfaces (Accordion, AppBar, Card, Paper)

Коммит: e1ea34c · Дата: 2026-11-30

| #   | Находка                                                                                                                                               | Серьёзность | Решение                                                                                                              |
| --- | ----------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- | -------------------------------------------------------------------------------------------------------------------- |
| 1   | Вложенный `mui-accordion` в `mui-accordion-details`: `contentChildren(ACCORDION_CHILD, { descendants: true })` мог увести части вложенного во внешний | important   | не баг: коллектор показывает только зарегистрированных детей. Добавлен тест `accordion.spec.ts` («nested accordion») |
| 2   | Контракт обёрток не применим к `mui-accordion` (MUI читает `summary.props.id` первого child, пустой аккордеон падает)                                 | nit         | входы проверяются через хост с summary (`accordion.spec.ts`, комментарий в тесте)                                    |
| 3   | У `mui-card-header` был пустой шаблон: `reactSlot="avatar"` падал («bridge whose template has `<ng-content />`»)                                      | important   | исправлено ещё до коммита этапа: шаблон `<ng-content />`, тест со слотами `avatar` и `action`                        |
| 4   | Превью Accordion без иконки раскрытия (MUI рисует её только при `expandIcon`)                                                                         | nit         | не исправлено: демо `basic` повторяет базовый пример MUI; иконка показана в демо `expand-icon`                       |
| 5   | Заглушка каталога `accordion` в тестах каталога/галереи/превью стал «stable»                                                                          | nit         | исправлено: тесты используют ещё не написанный `bottom-navigation`                                                   |

Чек-лист `docs/reviews/CHECKLIST.md`: контракт обёрток (кроме Accordion, п. 2), `check:props`, `check:catalog`, e2e с axe для четырёх новых страниц и галереи на `mui-card` зелёные; галерея проверена в браузере, ошибок консоли нет. Отложено (в ROADMAP): Customization/Transition у Accordion, демо с Drawer и Hide on scroll у App Bar, Complex interaction у Card.
