# 0002 — Naming of inputs and outputs, native events and DOM attributes

**Status:** Accepted · 2026-11-28 · Spike S2

## Context

Wrappers expose MUI props as Angular inputs and callbacks as outputs. A React component rendered by `ngx-react-interop` is a portal into the wrapper's host element, so DOM events bubble through the host. Static attributes on the host (`id`, `aria-label`) stay on the host element, which has `display: contents`, not on the MUI element.

## Findings (S2)

- A native `click` on the MUI `<button>` reaches `(click)` on `<mui-button>` exactly once; `focusin` bubbles too.
- An output named like a native event (`click`) bound with `(click)` fires the handler **twice**: once for the output, once for the bubbling DOM event.
- A host directive with `host: { '[attr.id]': 'null', '[attr.aria-label]': 'null' }` and matching inputs (`aria-label` via alias) removes the static attributes from the host while `contributeReactProps` passes them to React: exactly one element has the `id`.

## Decision

- Inputs keep MUI's prop names and types (`ButtonProps['variant']`).
- Native DOM callbacks (`onClick`, `onKeyDown`, `onFocus`, `onBlur`, mouse and pointer events) are **not** outputs: users bind `(click)`, `(keydown)`, `(focusin)`/`(focusout)` on the host.
- Other `on*` callbacks follow the table in PLAN §1.4 (R1–R5), implemented once in `tools/schematics/naming.cjs`. Names that collide with native events are renamed (`onClose` → `closed`, `onError` → `errored`, …); `@angular-eslint/no-output-native` guards it.
- `MUI_DOM_ATTRIBUTES` (`MuiDomAttributes` host directive): `id`, `aria-label`, `aria-labelledby`, `aria-describedby`, `title`, `tabindex`, `role`, `data-testid` → props, removed from the host. Anything else (`style`, other `data-*`) goes through `[muiProps]`.

## Consequences

- Users write DOM events the Angular way and never get double handlers.
- Components portalled to `<body>` (Dialog, Menu, Popover) do not bubble to the host; their MUI callbacks (`onClose`, …) are outputs.
