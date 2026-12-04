Component hosts have `display: contents`: the MUI element is the one that is laid out and styled. A `class` or `style` on `<mui-button>` therefore does not style the button. Use:

- `sx` — MUI's style prop with theme values;
- `className` — a CSS class on the MUI root element, styled by global CSS;
- the theme — default props and style overrides for every instance (_Theming_).

```html
<mui-button
  variant="contained"
  [sx]="{ mt: 2, color: 'primary.contrastText', bgcolor: 'primary.dark' }"
>
  Save
</mui-button>

<mui-button className="toolbar-action">Open</mui-button>
```

```css
/* styles.css: global, because the class lands on an element Angular does not own */
.toolbar-action {
  text-transform: none;
}
```

`sx` accepts everything MUI's does: theme keys (`'primary.main'`, spacing units), responsive objects (`{ xs: 1, md: 3 }`), nested selectors (`'&:hover': { … }`) and arrays. Pass an object that does not change on every render (a `const` field, not a literal rebuilt by a method), so the styles are not recomputed.

Layout around a component (margins, grid placement) belongs on a wrapper `div` or in `sx`; Angular's `class` on the host has no box to style.
