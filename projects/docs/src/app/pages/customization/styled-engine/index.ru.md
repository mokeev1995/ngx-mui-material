MUI стилизует компоненты через Emotion. Его кэш настраивает `withStyledEngine`:

```typescript
provideMui(withStyledEngine({ injectFirst: true, key: 'mui' }));
```

- `injectFirst` вставляет стили MUI в начало `<head>`: глобальные стили и стили компонентов перекрывают их без `!important`.
- `key` — префикс сгенерированных имён классов.

## Content Security Policy

При строгом `style-src` укажите `CSP_NONCE` Angular (или атрибут `ngCspNonce` у корневого элемента). `withStyledEngine` передаёт тот же nonce в Emotion, и теги `<style>` MUI тоже разрешены.
