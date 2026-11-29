Component hosts have `display: contents`: the MUI element is the one that is laid out and styled. A `class` or `style` on `<mui-button>` therefore does not style the button. Use:

- `sx` — MUI's style prop with theme values: `[sx]="{ mt: 2, color: 'primary.main' }"`;
- `className` — a CSS class on the MUI root element, styled by global CSS;
- the theme — default props and style overrides for every instance (_Theming_).

Examples follow with the first components (stage 5).
