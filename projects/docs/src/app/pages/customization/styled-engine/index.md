MUI styles components with Emotion. `withStyledEngine` configures its cache:

```typescript
provideMui(withStyledEngine({ injectFirst: true, key: 'mui' }));
```

- `injectFirst` puts MUI's styles at the start of `<head>`, so your global and component styles override them without `!important`.
- `key` is the prefix of the generated class names.

## Content Security Policy

With a strict `style-src`, provide Angular's `CSP_NONCE` (or set `ngCspNonce` on the root element). `withStyledEngine` passes the same nonce to Emotion, so MUI's `<style>` tags are allowed too.
