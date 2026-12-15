/**
 * Apple Intelligence visual mark and gradient lockup helpers.
 * Uses Apple Intelligence's official four-stop iridescent palette (#0894FF -> #C959DD -> #FF2E54 -> #FF9004)
 * and the continuous multi-loop star/infinity silhouette matching SF Symbols `apple.intelligence`.
 */
export const AI_GRADIENT_STOPS = [
  ["0%", "#0894FF"],
  ["35%", "#C959DD"],
  ["70%", "#FF2E54"],
  ["100%", "#FF9004"],
] as const;

export const AI_ICON_PATH =
  "M17.37 16.271l3.095-.993c1.118-.36 1.4-1.785.5-2.529l-2.424-2.002" +
  "m-1.17 5.524l-1.746.56c-.772.249-1.5.61-2.161 1.073l-1.341.94" +
  "m5.247-2.573l.063-1.494a7.7 7.7 0 0 1 .5-2.432l.608-1.598" +
  "m-1.17 5.524l-.13 3.123c-.048 1.131-1.323 1.79-2.299 1.188l-2.82-1.739" +
  "m0 0l-2.685 1.881c-.937.657-2.246.076-2.364-1.049l-.331-3.154" +
  "m5.38 2.322l-1.563-.964a8 8 0 0 0-2.22-.946l-1.597-.412" +
  "m0 0l-3.122-.807c-1.137-.294-1.504-1.7-.651-2.494l2.319-2.162" +
  "m1.454 5.463l-.309-2.938l-1.145-2.525" +
  "m0 0l-1.28-2.822C3.531 7.19 4.4 6.035 5.56 6.173l3.292.394" +
  "m-3.564 4.491l1.3-1.212a7.9 7.9 0 0 0 1.514-1.932l.75-1.347" +
  "m0 0l1.558-2.8c.55-.987 1.978-1.03 2.588-.077l1.753 2.738" +
  "m-5.899.139l1.862.222a8.2 8.2 0 0 0 2.399-.069l1.638-.292" +
  "m0 0l3.232-.576c1.146-.205 2.082.895 1.674 1.966l-1.116 2.93" +
  "m-3.79-4.32l.945 1.478c.442.69.99 1.308 1.625 1.833l1.22 1.008";

export function appleIntelligenceIcon(id: string, size = 20, cls = "ai-glyph"): string {
  const stops = AI_GRADIENT_STOPS.map(([offset, color]) => `<stop offset="${offset}" stop-color="${color}"/>`).join("");
  return `<svg class="${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" aria-hidden="true"><defs><linearGradient id="${id}" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">${stops}</linearGradient></defs><path d="${AI_ICON_PATH}" stroke="url(#${id})" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}
