Компоненты рендерятся на сервере вместе с разметкой и стилями MUI. Добавьте серверные провайдеры `ngx-react-interop` в `app.config.server.ts`:

```typescript
import { provideReactInteropServer } from 'ngx-react-interop/server';

const serverConfig: ApplicationConfig = {
  providers: [provideServerRendering(withRoutes(serverRoutes)), provideReactInteropServer()],
};
```

На сервере `muiMediaQuery` возвращает `false`. Все страницы этой документации пререндерятся именно так.

## Что рендерится на сервере

- Разметка MUI и теги `<style data-emotion>` каждого компонента, поэтому первая отрисовка уже со стилями.
- Контролы форм с начальными значениями (Reactive, на шаблонах и Signal Forms); браузер подхватывает страницу, не теряя введённое.
- Корень Data Grid рендерится только в браузере: он измеряет контейнер, поэтому сервер отдаёт страницу без него.

Свой код тоже должен быть безопасен для SSR: без `window` и `document` на уровне модуля, DOM — через `inject(DOCUMENT)`. Медиазапросы (`muiMediaQuery`) на сервере отвечают `false`: проектируйте серверную разметку под малый экран или скрывайте такие части до подхвата браузером.

Эта документация проверяет всё это в e2e-тестах: серверный HTML каждой страницы должен содержать разметку и стили MUI, а форма регистрации читается с выключенным JavaScript.
