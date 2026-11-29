Каждый контрол этой библиотеки, начиная с `mui-text-field`, — контрол формы. Он работает с Signal Forms, Reactive Forms, template-driven формами или просто с `[(value)]`, и ему не нужен дополнительный атрибут на элементе: ни value accessor, ни директива-обёртка. Ошибки валидации, `required`, `disabled`, `readonly`, состояния touched и pending появляются сами.

Гайд описывает текстовые поля. Чекбоксы, выпадающие списки, пикеры и остальные подчиняются тем же правилам и появятся здесь по мере выхода; полная регистрационная форма со всеми контролами придёт на последнем этапе.

## 1. Значение без форм

`[(value)]` — двустороннее связывание с сигналом. Без директивы формы контрол не хранит собственного состояния.

{{ NgDocActions.demo('FormsPlainDemo') }}

## 2. Signal Forms

Положите поле в модель через `form()`, опишите правила в схеме и привяжите `[formField]`. У ошибки Signal Forms есть собственное сообщение `message`, если вы его задали; иначе текст берётся из сообщений раздела 5. `submit()` помечает все поля touched, поэтому ошибки нетронутых полей появляются.

{{ NgDocActions.demo('FormsSignalFormsDemo') }}

## 3. Reactive Forms

`formControlName` и `[formControl]` работают как на любом поле ввода. Контрол читает валидаторы своего `FormControl`, поэтому `Validators.required` ещё и ставит звёздочку у метки.

{{ NgDocActions.demo('FormsReactiveDemo') }}

## 4. Template-driven формы

`[(ngModel)]` с `name`. Валидаторы берутся из привычных атрибутов: `[required]="true"`, `minlength`.

{{ NgDocActions.demo('FormsTemplateDrivenDemo') }}

## 5. Сообщения об ошибках

Ошибки Reactive и template-driven форм — это ключи (`required`, `minlength`, ваш `taken`), поэтому библиотека сопоставляет им текст. По умолчанию есть английские сообщения для встроенных проверок. Замените или переведите их функцией `withMuiFormErrors` в `provideMui()`: сообщение — строка или функция от параметров ошибки.

```ts
provideMui(
  withMuiFormErrors({
    messages: {
      required: 'Обязательное поле',
      minlength: (error) => `Минимум ${error['requiredLength']} символов`,
      taken: 'Эта почта уже занята',
    },
  }),
);
```

Эта документация использует эту функцию для своих демо, на английском или русском в зависимости от сборки. Контрол показывает первую ошибку поля как подсказку; явные `helperText` или `error` на поле сильнее.

{{ NgDocActions.demo('FormsMessagesDemo') }}

## 6. Когда показывать ошибки

По умолчанию невалидное поле показывает ошибку после того, как пользователь ушёл из него (`touched`). `showWhen` меняет это: `'touched'`, `'dirty'`, `'submitted'` или функция от `{ touched, dirty, submitted }`, как у error state matcher в Angular Material. Демо переключает правило этого приложения документации — функцию, которая читает сигнал.

```ts
withMuiFormErrors({ showWhen: 'dirty' });
withMuiFormErrors({ showWhen: ({ touched, submitted }) => touched || submitted });
```

{{ NgDocActions.demo('FormsShowWhenDemo') }}

## 7. Disabled и readonly

Форма блокирует контрол (`control.disable()`, правило `disabled()`), и контрол следует за ней. В Signal Forms правило `readonly()` делает текст доступным для чтения и выделения, но не для правки.

{{ NgDocActions.demo('FormsDisabledReadonlyDemo') }}

## Доступность

Невалидное поле показывает сообщение как подсказку и ставит `aria-invalid`, поэтому вспомогательные технологии читают ошибку вместе с полем. Не полагайтесь только на красный цвет и показывайте ошибки, когда пользователь успел ввести текст (так по умолчанию).

## Подводные камни

- С `[formField]` не привязывайте ещё и `value`: значением владеет поле.
- Голый атрибут `required` на `mui-text-field` — ошибка типов; привязывайте `[required]="true"`.
- Ввод синхронный: значение формы актуально до следующего нажатия клавиши, поэтому обработчики `(ngModelChange)` видят каждый символ.
