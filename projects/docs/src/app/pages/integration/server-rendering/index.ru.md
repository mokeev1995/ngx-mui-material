Компоненты рендерятся на сервере вместе с разметкой и стилями MUI. Добавьте серверные провайдеры `ngx-react-interop` в `app.config.server.ts`:

```typescript
import { provideReactInteropServer } from 'ngx-react-interop/server';

const serverConfig: ApplicationConfig = {
  providers: [provideServerRendering(withRoutes(serverRoutes)), provideReactInteropServer()],
};
```

На сервере `muiMediaQuery` возвращает `false`. Все страницы этой документации пререндерятся именно так.
