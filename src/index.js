// Main class
export { ColorNamer } from './core/namer.js';

// Utilities (tree-shakeable)
export { parseColor, parseHex, parseRGB, parseHSL, rgbToHsl, rgbToHex, colorDistance } from './utils/parser.js';
export { getShade, getFamily, getMood } from './utils/classifier.js';

// Raw data
export { COLORS_CURATED, CSS_COLORS } from './data/colors.js';
