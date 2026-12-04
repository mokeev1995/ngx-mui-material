Components render on the server with their MUI markup and styles. Add the server providers of `ngx-react-interop` to `app.config.server.ts`:

```typescript
import { provideReactInteropServer } from 'ngx-react-interop/server';

const serverConfig: ApplicationConfig = {
  providers: [provideServerRendering(withRoutes(serverRoutes)), provideReactInteropServer()],
};
```

`muiMediaQuery` is `false` on the server. Every page of these docs is prerendered this way.

## What renders on the server

- MUI markup and the Emotion `<style data-emotion>` tags of every component, so the first paint is styled.
- Form controls with their initial values (Reactive, template-driven and Signal Forms); the browser takes over without losing what was typed.
- The Data Grid root is client-only: it measures its container, so the server sends the page without it.

Keep your own code SSR-safe: no `window` or `document` at module level, DOM access through `inject(DOCUMENT)`. Media queries (`muiMediaQuery`) answer `false` on the server, so design the server markup for the smaller layout or hide such parts until the browser takes over.

This site checks all of it in its e2e tests: every page's server HTML must contain the MUI markup and styles, and the registration form is read with JavaScript turned off.
