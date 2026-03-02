import { parseColor, parseHex, rgbToHsl, rgbToHex, colorDistance } from '../utils/parser.js';
import { getShade, getFamily, getMood } from '../utils/classifier.js';
import { COLORS_CURATED, CSS_COLORS } from '../data/colors.js';

// Pre-parse both databases once
const CURATED_PARSED = COLORS_CURATED.map(([name, hex]) => ({ name, hex, ...parseHex(hex) }));
const CSS_PARSED     = CSS_COLORS.map(([name, hex]) => ({ name, hex, ...parseHex(hex) }));

/**
 * Find the closest color in a dataset by RGB Euclidean distance
 */
function findClosest(rgb, dataset) {
  let closest = null;
  let minDist = Infinity;
  for (const color of dataset) {
    const d = colorDistance(rgb, color);
    if (d < minDist) { minDist = d; closest = color; }
  }
  return { ...closest, distance: Math.round(minDist) };
}

/**
 * ColorNamer — main class
 */
export class ColorNamer {
  /**
   * Name a color from HEX, RGB string, or HSL string
   * @param {string} input — e.g. '#FF5733', 'rgb(255,87,51)', 'hsl(14,100%,60%)'
   * @returns {ColorResult}
   */
  name(input) {
    const rgb    = parseColor(input);
    const hsl    = rgbToHsl(rgb.r, rgb.g, rgb.b);
    const hex    = rgbToHex(rgb.r, rgb.g, rgb.b);

    const curated = findClosest(rgb, CURATED_PARSED);
    const css     = findClosest(rgb, CSS_PARSED);

    const shade  = getShade(rgb.r, rgb.g, rgb.b);
    const family = getFamily(rgb.r, rgb.g, rgb.b);
    const moods  = getMood(rgb.r, rgb.g, rgb.b);

    // Use curated name; fallback to CSS name if curated distance is too far
    const bestName = curated.distance <= css.distance ? curated.name : css.name;

    return {
      name:       bestName,
      family,
      shade,
      moods,
      css:        css.name,
      hex,
      rgb:        { r: rgb.r, g: rgb.g, b: rgb.b },
      hsl:        { h: hsl.h, s: hsl.s, l: hsl.l },
      closest: {
        curated:  { name: curated.name,  hex: curated.hex,  distance: curated.distance },
        css:      { name: css.name,      hex: css.hex,      distance: css.distance },
      },
    };
  }

  /**
   * Name multiple colors at once
   * @param {string[]} inputs
   * @returns {ColorResult[]}
   */
  nameAll(inputs) {
    return inputs.map(input => this.name(input));
  }

  /**
   * Get all colors in a given family
   * @param {string} family — e.g. 'Blue', 'Red', 'Green'
   * @returns {{ name, hex }[]}
   */
  palette(family) {
    return CURATED_PARSED
      .filter(c => getFamily(c.r, c.g, c.b).toLowerCase() === family.toLowerCase())
      .map(({ name, hex }) => ({ name, hex }));
  }

  /**
   * Get colors matching a mood
   * @param {string} mood — e.g. 'calm', 'energetic'
   * @returns {{ name, hex, moods }[]}
   */
  byMood(mood) {
    return CURATED_PARSED
      .filter(c => getMood(c.r, c.g, c.b).includes(mood.toLowerCase()))
      .map(({ name, hex, r, g, b }) => ({ name, hex, moods: getMood(r, g, b) }));
  }

  /**
   * Check if two colors are similar (within a distance threshold)
   */
  isSimilar(colorA, colorB, threshold = 30) {
    const a = parseColor(colorA);
    const b = parseColor(colorB);
    return colorDistance(a, b) <= threshold;
  }
}
