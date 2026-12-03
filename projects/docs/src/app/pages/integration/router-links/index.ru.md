`muiRouterLink` превращает кнопку, ссылку, вкладку или элемент списка MUI в ссылку Angular Router. Компонент рисует настоящий `<a href>`, обычный клик ведёт через роутер (guard'ы и resolver'ы выполняются), а клик с Ctrl/Cmd/Shift и средней кнопкой открывает страницу так, как всегда делает браузер.

Директива лежит в отдельной точке входа, поэтому роутер остаётся необязательной зависимостью:

```ts
import { MuiRouterLink, MuiRouterLinkActive } from 'ngx-mui-material/router';
```

## 1. Ссылки на кнопках

Поставьте директиву на любую обёртку кнопочного компонента MUI: `mui-button`, `mui-icon-button`, `mui-fab`, `mui-link`, `mui-list-item-button`, `mui-menu-item`, `mui-tab`, `mui-bottom-navigation-action`, `mui-card-action-area` и `mui-pagination-item`. Она принимает адрес или команды роутера, как `routerLink` Angular, и те же параметры: `queryParams`, `queryParamsHandling`, `fragment`, `preserveFragment`, `relativeTo`, `replaceUrl`, `skipLocationChange`, `state`, `info` и `target`. Относительные команды и `queryParamsHandling` следуют за роутером: `href` обновляется после каждой навигации.

{{ NgDocActions.demo('RouterLinksButtonsDemo') }}

```html
<mui-button muiRouterLink="/home">Домой</mui-button>
<mui-button [muiRouterLink]="['/items', id]" [queryParams]="{ tab: 'a' }" fragment="top"
  >Элемент</mui-button
>
```

Если цель `null` или `undefined`, компонент остаётся обычной кнопкой: так ссылку можно выключить на время загрузки данных.

## 2. Активная ссылка

`muiRouterLinkActive` отмечает ссылку, цель которой совпала с текущим адресом: компонент получает `aria-current="page"`. `ariaCurrentWhenActive` меняет это значение (`false` убирает его), а `(isActiveChange)` сообщает о каждой смене. Значение `selected` ещё и включает проп `selected`, который элементы списка, меню и вкладки показывают как подсвеченное состояние. По умолчанию ссылка активна на своём адресе и на всех адресах ниже; `[muiRouterLinkActiveOptions]="{ exact: true }"` ограничивает это тем же адресом.

{{ NgDocActions.demo('RouterLinksActiveDemo') }}

Вкладки и нижняя навигация выбирают текущий элемент по своему `value`, поэтому привяжите его к текущему маршруту, как в демо Tabs и Bottom Navigation.

## 3. Где это применяется

- [Tabs](/material/navigation/tabs): вкладки-навигация.
- [Lists](/material/data-display/list): боковое меню с активным пунктом.
- [Bottom Navigation](/material/navigation/bottom-navigation): мобильная панель навигации.
- [Breadcrumbs](/material/navigation/breadcrumbs): ссылки вверх по иерархии.

## Особенности Angular

- Директива добавляет компоненту MUI пропы `component` и `to`, поэтому перекрывает `component`, заданный на элементе. Под капотом работает `AngularLink` из `ngx-react-interop/router`: его можно использовать как `component` любого React-компонента.
- Ссылка внутри собирающего родителя (`mui-tab` в `mui-tabs`, `mui-link` в `mui-breadcrumbs`) работает так же; на элемент приходит только `(click)`, как у любого собранного элемента.
- Без цели директива ничего не делает, и компонент рисует свой обычный элемент.
- Нужен `provideRouter()` в приложении; без него директиву не создать.
