import { rgbToHsl } from './parser.js';

/**
 * Classify shade based on lightness and saturation
 */
export function getShade(r, g, b) {
  const { s, l } = rgbToHsl(r, g, b);

  if (l >= 95)                  return 'white';
  if (l <= 8)                   return 'black';
  if (s <= 10 && l >= 80)       return 'light gray';
  if (s <= 10 && l >= 50)       return 'gray';
  if (s <= 10)                  return 'dark gray';
  if (l >= 85)                  return 'light';
  if (l >= 65)                  return 'soft';
  if (l >= 45 && s >= 60)       return 'vivid';
  if (l >= 35 && s >= 40)       return 'medium';
  if (l >= 20)                  return 'dark';
  return                               'deep';
}

/**
 * Classify color family based on hue
 */
export function getFamily(r, g, b) {
  const { h, s, l } = rgbToHsl(r, g, b);

  if (l >= 95)       return 'White';
  if (l <= 8)        return 'Black';
  if (s <= 10)       return 'Gray';

  if (h < 15)        return 'Red';
  if (h < 30)        return 'Orange';
  if (h < 50)        return 'Yellow';
  if (h < 75)        return 'Yellow-Green';
  if (h < 150)       return 'Green';
  if (h < 175)       return 'Teal';
  if (h < 195)       return 'Cyan';
  if (h < 245)       return 'Blue';
  if (h < 270)       return 'Indigo';
  if (h < 295)       return 'Violet';
  if (h < 330)       return 'Pink';
  if (h < 345)       return 'Rose';
  return                    'Red';
}

/**
 * Mood/emotion tags based on hue, saturation, and lightness
 */
export function getMood(r, g, b) {
  const { h, s, l } = rgbToHsl(r, g, b);
  const moods = [];

  // Lightness-based moods
  if (l >= 85)             moods.push('airy', 'pure');
  else if (l <= 20)        moods.push('mysterious', 'bold');
  else if (l >= 60)        moods.push('cheerful', 'optimistic');

  // Saturation-based moods
  if (s >= 80)             moods.push('energetic', 'vibrant');
  else if (s <= 15)        moods.push('calm', 'neutral');
  else if (s >= 50)        moods.push('confident');

  // Hue-based moods
  if (h >= 0   && h < 30)  moods.push('passionate', 'warm');
  if (h >= 30  && h < 60)  moods.push('creative', 'warm');
  if (h >= 60  && h < 150) moods.push('natural', 'fresh');
  if (h >= 150 && h < 195) moods.push('balanced', 'refreshing');
  if (h >= 195 && h < 265) moods.push('trustworthy', 'serene');
  if (h >= 265 && h < 330) moods.push('imaginative', 'luxurious');
  if (h >= 330)            moods.push('romantic', 'gentle');

  // Deduplicate and limit to 3
  return [...new Set(moods)].slice(0, 3);
}
