`provideMuiTesting` из `ngx-mui-material/testing` настраивает React для тестов и выключает анимации и ripple MUI, поэтому DOM готов сразу после рендера:

```typescript
import { provideMuiTesting } from 'ngx-mui-material/testing';

TestBed.configureTestingModule({ providers: [provideMuiTesting(withMuiTheme(theme))] });
```

Дожидайтесь Angular и React вместе через `flushReact()` из `ngx-react-interop/testing` (или `fixture.whenStable()`). Component harnesses — в бэклоге.
