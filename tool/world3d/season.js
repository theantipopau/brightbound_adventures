// What the air is like at a moment. No drawing here, so it can be tested.

/** Australian seasons: summer starts in December. */
export const seasonOf = (date) => ['summer', 'autumn', 'winter', 'spring'][Math.floor((date.getMonth() + 1) % 12 / 3)];
/** The sun sets later in summer. */
export function hourOf(date) {
  const h = date.getHours() + date.getMinutes() / 60, late = { summer: 1, winter: -1 }[seasonOf(date)] ?? 0;
  if (h < 5.5 - late * .5 || h >= 19.5 + late) return 'night';
  if (h < 7) return 'dawn';
  return h >= 17.5 + late ? 'dusk' : 'day';
}
/** The same all over the islands for three hours, then it may change. */
export function weatherOf(date) {
  const n = date.getFullYear() * 400 + date.getMonth() * 32 + date.getDate(), k = Math.sin(n * 8 + Math.floor(date.getHours() / 3)) * 43758.5453, r = k - Math.floor(k);
  return r < (seasonOf(date) === 'winter' ? .24 : .12) ? 'rain' : r < .34 ? 'wind' : r < .42 ? 'rainbow' : 'fine';
}
export const pick = (date) => ({ season: seasonOf(date), hour: hourOf(date), weather: weatherOf(date) });
