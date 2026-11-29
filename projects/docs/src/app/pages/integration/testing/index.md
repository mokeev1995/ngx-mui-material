`provideMuiTesting` from `ngx-mui-material/testing` sets up React for tests and turns off MUI transitions and ripples, so the DOM is final right after rendering:

```typescript
import { provideMuiTesting } from 'ngx-mui-material/testing';

TestBed.configureTestingModule({ providers: [provideMuiTesting(withMuiTheme(theme))] });
```

Wait for Angular and React together with `flushReact()` from `ngx-react-interop/testing` (or `fixture.whenStable()`). Component harnesses are on the backlog.
