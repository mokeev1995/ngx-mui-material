## Is this an official MUI project?

No. It is an independent library built on the public MUI packages.

## Why React inside Angular?

The components are the real MUI ones, so their behavior, accessibility and updates come straight from MUI. [ngx-react-interop](https://github.com/mokeev1995/ngx-react-interop) renders them in one shared React root.

## Does it work with MUI X Pro and Premium?

Community components come first; Pro and Premium follow after version 1.0.

## Does it work with zone.js, and with server rendering?

Yes to both. The library is written for zoneless, signal-based Angular and does not need zone.js. Components render on the server with MUI markup and Emotion styles; see _Server rendering_.

## How big is the bundle?

React, MUI and Emotion are the bulk: an application with one button is about 190 kB of gzipped JavaScript. Each entry point is a separate import and every MUI package is an optional peer, so Data Grid, Charts and the rest cost nothing until you import them.

## Why does `class` on a component not style it?

The host element has `display: contents`; the MUI element inside is the one with a box. Use `sx`, `className` or the theme (_sx and className_).

## Which forms APIs work?

Reactive Forms, template-driven forms and Signal Forms, with no extra attributes (_Forms_).

## Some components are marked beta or alpha. Why?

Scheduler (`@mui/x-scheduler`) and Chat (`@mui/x-chat`) are still beta and alpha at MUI. The wrappers follow them, so their APIs can change before the packages become stable. The same goes for the library's own `beta` and `rc` releases before 1.0.
