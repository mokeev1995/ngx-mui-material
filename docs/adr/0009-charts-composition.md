# 0009 — Charts composition

**Status:** Accepted · 2026-11-28 · Spike S7

## Findings

`BarChart` as a single wrapper renders bars with real sizes. Composition with nested wrappers (`<mui-chart-container><mui-bar-plot /></mui-chart-container>`) fails: the portal target is an HTML element inside `<svg>`, React creates SVG tags in the HTML namespace. A container that **collects** its plot children (ADR 0004) and renders them as React children inside its SVG works.

## Decision

Composition API with collected children: `MuiChartsContainer` (and `MuiChartsDataProvider` + `MuiChartsSurface`) collect plots, axes, grid, legend, tooltip, reference lines. Note: the export is `ChartsContainer` in `@mui/x-charts` 9 (not `ChartContainer`); bar elements use the class `MuiBarChart-element`.
