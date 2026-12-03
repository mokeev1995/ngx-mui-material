Графики MUI X Community рисуют SVG с помощью шкал D3 и React. `ngx-mui-material/x-charts` делает из них Angular-элементы: данные и настройки — signal inputs, выделение и видимость — двусторонние привязки, клики — outputs.

Документация MUI: <https://mui.com/x/react-charts/>.

{{ NgDocActions.demo('ChartsOverviewBasicDemo') }}

## Установка

```bash
ng add ngx-mui-material --packages=x-charts
```

Или вручную: `npm install @mui/x-charts` вместе с пакетами из [руководства по установке](/getting-started/installation). Провайдер графикам не нужен: они читают тему Material UI, поэтому светлая и тёмная схемы работают сами.

## Первый график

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

График без `width` занимает ширину родителя и следит за его размером; задайте `height` или родителя с высотой.

## Графики

| Элемент                            | Страница                                 |
| ---------------------------------- | ---------------------------------------- |
| `mui-bar-chart`                    | [Столбчатая диаграмма](/x/charts/bars)   |
| `mui-line-chart`                   | [Линейный график](/x/charts/lines)       |
| `mui-pie-chart`                    | [Круговая диаграмма](/x/charts/pie)      |
| `mui-scatter-chart`                | [Точечная диаграмма](/x/charts/scatter)  |
| `mui-spark-line-chart`             | [Спарклайн](/x/charts/sparkline)         |
| `mui-gauge`, `mui-gauge-container` | [Шкала](/x/charts/gauge)                 |
| `mui-radar-chart`                  | [Лепестковая диаграмма](/x/charts/radar) |

Heatmap, Funnel и Sankey входят в [Pro](/x/charts/charts-pro-premium); радиальные столбцы и линии и Candlestick — в Premium. В Community-пакете есть радиальные оси, они появятся вместе со страницей композиции.

## Примеры

На каждой странице — по демо на раздел страницы MUI, с исходным кодом. Галерея примеров MUI написана на React; её графики строятся из тех же inputs.
