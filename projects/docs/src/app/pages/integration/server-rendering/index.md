Components render on the server with their MUI markup and styles. Add the server providers of `ngx-react-interop` to `app.config.server.ts`:

```typescript
import { provideReactInteropServer } from 'ngx-react-interop/server';

const serverConfig: ApplicationConfig = {
  providers: [provideServerRendering(withRoutes(serverRoutes)), provideReactInteropServer()],
};
```

`muiMediaQuery` is `false` on the server. Every page of these docs is prerendered this way.
