The charts of MUI X Community draw SVG with D3 scales and React. `ngx-mui-material/x-charts` gives them Angular elements: data and options are signal inputs, highlight and visibility are two-way bindings, clicks are outputs.

MUI documentation: <https://mui.com/x/react-charts/>.

{{ NgDocActions.demo('ChartsOverviewBasicDemo') }}

## Installation

```bash
ng add ngx-mui-material --packages=x-charts
```

Or install by hand: `npm install @mui/x-charts`, next to the packages of the [installation guide](/getting-started/installation). The charts need no provider: they read the Material UI theme, so light and dark modes follow it.

## First chart

```ts
import { MuiBarChart } from 'ngx-mui-material/x-charts';

@Component({
  imports: [MuiBarChart],
  template: `<mui-bar-chart [xAxis]="xAxis" [series]="series" [height]="300" />`,
})
export class SalesChart {
  readonly xAxis = [{ scaleType: 'band' as const, data: ['Q1', 'Q2', 'Q3'] }];
  readonly series = [{ data: [4, 3, 5] }];
}
```

A chart without `width` fills its parent and follows its size; give it a `height` or a parent with a height.

## Charts

| Element                            | Page                               |
| ---------------------------------- | ---------------------------------- |
| `mui-bar-chart`                    | [Bar Chart](/x/charts/bars)        |
| `mui-line-chart`                   | [Line Chart](/x/charts/lines)      |
| `mui-pie-chart`                    | [Pie Chart](/x/charts/pie)         |
| `mui-scatter-chart`                | [Scatter Chart](/x/charts/scatter) |
| `mui-spark-line-chart`             | [Sparkline](/x/charts/sparkline)   |
| `mui-gauge`, `mui-gauge-container` | [Gauge](/x/charts/gauge)           |
| `mui-radar-chart`                  | [Radar Chart](/x/charts/radar)     |

Heatmap, Funnel and Sankey charts are [Pro](/x/charts/charts-pro-premium); radial bar and line charts and Candlestick are Premium. The Community package has the radial axes, which come with the composition page.

## Examples

Every page shows one demo per section of the MUI page, with its source. The MUI examples gallery is React code; its charts are built from the same inputs.
