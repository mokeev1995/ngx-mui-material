const COLORS = [
  '#ef9a9a',
  '#ce93d8',
  '#90caf9',
  '#80cbc4',
  '#ffe082',
  '#bcaaa4',
  '#b0bec5',
  '#a5d6a7',
];

/** A coloured SVG picture as a data URI: demos need no network and the images never go missing. */
export function tile(index: number, width = 200, height = 200): string {
  const color = COLORS[index % COLORS.length];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><rect width="100%" height="100%" fill="${color}"/><text x="50%" y="50%" font-family="sans-serif" font-size="${Math.round(Math.min(width, height) / 4)}" text-anchor="middle" dominant-baseline="middle" fill="#fff">${index + 1}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
