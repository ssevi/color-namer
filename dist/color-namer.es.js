function u(F) {
  if (typeof F != "string") throw new Error("ColorNamer: input must be a string");
  const r = F.trim().toLowerCase();
  if (r.startsWith("#")) return B(r);
  if (r.startsWith("rgb")) return g(r);
  if (r.startsWith("hsl")) return f(r);
  throw new Error(`ColorNamer: unrecognized format "${F}". Use HEX, rgb(), or hsl()`);
}
function B(F) {
  let r = F.replace("#", "");
  if (r.length === 3 && (r = r.split("").map((n) => n + n).join("")), r.length !== 6) throw new Error(`ColorNamer: invalid HEX "${F}"`);
  const e = parseInt(r, 16);
  return { r: e >> 16 & 255, g: e >> 8 & 255, b: e & 255 };
}
function g(F) {
  const r = F.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/);
  if (!r) throw new Error(`ColorNamer: invalid RGB "${F}"`);
  return { r: +r[1], g: +r[2], b: +r[3] };
}
function f(F) {
  const r = F.match(/hsla?\(\s*(\d+\.?\d*)\s*,\s*(\d+\.?\d*)%?\s*,\s*(\d+\.?\d*)%?/);
  if (!r) throw new Error(`ColorNamer: invalid HSL "${F}"`);
  return A(+r[1], +r[2] / 100, +r[3] / 100);
}
function A(F, r, e) {
  F /= 360;
  const n = e < 0.5 ? e * (1 + r) : e + r - e * r, t = 2 * e - n, o = (a) => (a < 0 && (a += 1), a > 1 && (a -= 1), a < 1 / 6 ? t + (n - t) * 6 * a : a < 1 / 2 ? n : a < 2 / 3 ? t + (n - t) * (2 / 3 - a) * 6 : t);
  return {
    r: Math.round(o(F + 1 / 3) * 255),
    g: Math.round(o(F) * 255),
    b: Math.round(o(F - 1 / 3) * 255)
  };
}
function s(F, r, e) {
  F /= 255, r /= 255, e /= 255;
  const n = Math.max(F, r, e), t = Math.min(F, r, e);
  let o, a, l = (n + t) / 2;
  if (n === t)
    o = a = 0;
  else {
    const i = n - t;
    switch (a = l > 0.5 ? i / (2 - n - t) : i / (n + t), n) {
      case F:
        o = ((r - e) / i + (r < e ? 6 : 0)) / 6;
        break;
      case r:
        o = ((e - F) / i + 2) / 6;
        break;
      case e:
        o = ((F - r) / i + 4) / 6;
        break;
    }
  }
  return { h: Math.round(o * 360), s: Math.round(a * 100), l: Math.round(l * 100) };
}
function D(F, r, e) {
  return "#" + [F, r, e].map((n) => n.toString(16).padStart(2, "0")).join("");
}
function m(F, r) {
  return Math.sqrt(
    Math.pow(F.r - r.r, 2) + Math.pow(F.g - r.g, 2) + Math.pow(F.b - r.b, 2)
  );
}
function p(F, r, e) {
  const { s: n, l: t } = s(F, r, e);
  return t >= 95 ? "white" : t <= 8 ? "black" : n <= 10 && t >= 80 ? "light gray" : n <= 10 && t >= 50 ? "gray" : n <= 10 ? "dark gray" : t >= 85 ? "light" : t >= 65 ? "soft" : t >= 45 && n >= 60 ? "vivid" : t >= 35 && n >= 40 ? "medium" : t >= 20 ? "dark" : "deep";
}
function h(F, r, e) {
  const { h: n, s: t, l: o } = s(F, r, e);
  return o >= 95 ? "White" : o <= 8 ? "Black" : t <= 10 ? "Gray" : n < 15 ? "Red" : n < 30 ? "Orange" : n < 50 ? "Yellow" : n < 75 ? "Yellow-Green" : n < 150 ? "Green" : n < 175 ? "Teal" : n < 195 ? "Cyan" : n < 245 ? "Blue" : n < 270 ? "Indigo" : n < 295 ? "Violet" : n < 330 ? "Pink" : n < 345 ? "Rose" : "Red";
}
function d(F, r, e) {
  const { h: n, s: t, l: o } = s(F, r, e), a = [];
  return o >= 85 ? a.push("airy", "pure") : o <= 20 ? a.push("mysterious", "bold") : o >= 60 && a.push("cheerful", "optimistic"), t >= 80 ? a.push("energetic", "vibrant") : t <= 15 ? a.push("calm", "neutral") : t >= 50 && a.push("confident"), n >= 0 && n < 30 && a.push("passionate", "warm"), n >= 30 && n < 60 && a.push("creative", "warm"), n >= 60 && n < 150 && a.push("natural", "fresh"), n >= 150 && n < 195 && a.push("balanced", "refreshing"), n >= 195 && n < 265 && a.push("trustworthy", "serene"), n >= 265 && n < 330 && a.push("imaginative", "luxurious"), n >= 330 && a.push("romantic", "gentle"), [...new Set(a)].slice(0, 3);
}
const w = [
  // Reds
  ["Crimson Red", "#DC143C"],
  ["Fire Engine Red", "#CE2029"],
  ["Tomato Red", "#FF6347"],
  ["Coral Red", "#FF4040"],
  ["Rose Red", "#C21E56"],
  ["Candy Apple Red", "#FF0800"],
  ["Barn Red", "#7C0A02"],
  ["Indian Red", "#CD5C5C"],
  ["Brick Red", "#CB4154"],
  ["Raspberry Red", "#872657"],
  // Oranges
  ["Burnt Orange", "#CC5500"],
  ["Tangerine", "#F28500"],
  ["Pumpkin Orange", "#FF7518"],
  ["Peach Orange", "#FFCC99"],
  ["Amber", "#FFBF00"],
  ["Apricot", "#FBCEB1"],
  ["Rust Orange", "#B7410E"],
  ["Mango Orange", "#FF8C00"],
  ["Coral", "#FF7F50"],
  ["Salmon", "#FA8072"],
  // Yellows
  ["Sunflower Yellow", "#FFD700"],
  ["Lemon Yellow", "#FFF44F"],
  ["Banana Yellow", "#FFE135"],
  ["Mustard Yellow", "#FFDB58"],
  ["Golden Yellow", "#FFC200"],
  ["Canary Yellow", "#FFFF99"],
  ["Honey Yellow", "#FFA500"],
  ["Cream Yellow", "#FFFDD0"],
  ["Straw Yellow", "#E4D96F"],
  ["Butter Yellow", "#FFFD74"],
  // Greens
  ["Forest Green", "#228B22"],
  ["Emerald Green", "#50C878"],
  ["Lime Green", "#32CD32"],
  ["Sage Green", "#8FBC8F"],
  ["Mint Green", "#98FF98"],
  ["Olive Green", "#808000"],
  ["Moss Green", "#8A9A5B"],
  ["Jungle Green", "#29AB87"],
  ["Fern Green", "#4F7942"],
  ["Seafoam Green", "#9FE2BF"],
  ["Pistachio Green", "#93C572"],
  ["Avocado Green", "#568203"],
  ["Chartreuse", "#7FFF00"],
  ["Hunter Green", "#355E3B"],
  ["Jade Green", "#00A86B"],
  // Blues
  ["Sky Blue", "#87CEEB"],
  ["Ocean Blue", "#0077BE"],
  ["Navy Blue", "#001F5B"],
  ["Royal Blue", "#4169E1"],
  ["Baby Blue", "#89CFF0"],
  ["Cornflower Blue", "#6495ED"],
  ["Steel Blue", "#4682B4"],
  ["Powder Blue", "#B0E0E6"],
  ["Cerulean Blue", "#2A52BE"],
  ["Denim Blue", "#1560BD"],
  ["Cobalt Blue", "#0047AB"],
  ["Periwinkle Blue", "#CCCCFF"],
  ["Midnight Blue", "#191970"],
  ["Teal Blue", "#367588"],
  ["Aquamarine Blue", "#00FFFF"],
  // Purples & Violets
  ["Lavender", "#E6E6FA"],
  ["Violet", "#EE82EE"],
  ["Purple", "#800080"],
  ["Amethyst", "#9966CC"],
  ["Lilac", "#C8A2C8"],
  ["Plum", "#8E4585"],
  ["Mauve", "#E0B0FF"],
  ["Orchid", "#DA70D6"],
  ["Grape Purple", "#6F2DA8"],
  ["Indigo", "#4B0082"],
  ["Wisteria", "#C9A0DC"],
  ["Thistle", "#D8BFD8"],
  // Pinks
  ["Hot Pink", "#FF69B4"],
  ["Baby Pink", "#F4C2C2"],
  ["Rose Pink", "#FF007F"],
  ["Blush Pink", "#FFB6C1"],
  ["Dusty Rose", "#DCAE96"],
  ["Bubblegum Pink", "#FFC1CC"],
  ["Flamingo Pink", "#FC8EAC"],
  ["Magenta", "#FF00FF"],
  ["Fuchsia", "#FF2D55"],
  ["Candy Pink", "#FF63A5"],
  // Browns
  ["Chocolate Brown", "#7B3F00"],
  ["Caramel Brown", "#C68642"],
  ["Tan Brown", "#D2B48C"],
  ["Mahogany", "#C04000"],
  ["Sienna", "#A0522D"],
  ["Chestnut Brown", "#954535"],
  ["Coffee Brown", "#6F4E37"],
  ["Walnut Brown", "#773F1A"],
  ["Mocha Brown", "#967969"],
  ["Hazel Brown", "#8E7618"],
  // Teals & Cyans
  ["Teal", "#008080"],
  ["Cyan", "#00FFFF"],
  ["Turquoise", "#40E0D0"],
  ["Aqua", "#00FFFF"],
  ["Deep Teal", "#003F5C"],
  ["Seafoam", "#71EEB8"],
  ["Peacock Blue", "#33A1C9"],
  ["Robin Egg Blue", "#00CCCC"],
  ["Persian Green", "#00A693"],
  ["Verdigris", "#43B3AE"],
  // Neutrals & Grays
  ["Charcoal Gray", "#36454F"],
  ["Slate Gray", "#708090"],
  ["Silver Gray", "#C0C0C0"],
  ["Ash Gray", "#B2BEB5"],
  ["Smoke Gray", "#738276"],
  ["Gunmetal Gray", "#2A3439"],
  ["Pearl Gray", "#E8E8E8"],
  ["Stone Gray", "#928E85"],
  ["Warm Gray", "#9B9180"],
  ["Cool Gray", "#8C92AC"],
  // Whites
  ["Pure White", "#FFFFFF"],
  ["Snow White", "#FFFAFA"],
  ["Ivory White", "#FFFFF0"],
  ["Cream White", "#FFFDD0"],
  ["Off White", "#FAF9F6"],
  ["Ghost White", "#F8F8FF"],
  ["Linen White", "#FAF0E6"],
  ["Eggshell White", "#F0EAD6"],
  ["Seashell White", "#FFF5EE"],
  ["Floral White", "#FFFAF0"],
  // Blacks
  ["Jet Black", "#0A0A0A"],
  ["Matte Black", "#28282B"],
  ["Carbon Black", "#333333"],
  ["Onyx Black", "#353839"],
  ["Obsidian Black", "#1B1B1B"],
  // Metallic / Special
  ["Gold", "#FFD700"],
  ["Rose Gold", "#B76E79"],
  ["Bronze", "#CD7F32"],
  ["Copper", "#B87333"],
  ["Silver", "#C0C0C0"],
  ["Platinum", "#E5E4E2"],
  ["Champagne", "#F7E7CE"],
  ["Rust", "#B7410E"],
  ["Sand", "#C2B280"],
  ["Terracotta", "#E2725B"]
], b = [
  ["aliceblue", "#F0F8FF"],
  ["antiquewhite", "#FAEBD7"],
  ["aqua", "#00FFFF"],
  ["aquamarine", "#7FFFD4"],
  ["azure", "#F0FFFF"],
  ["beige", "#F5F5DC"],
  ["bisque", "#FFE4C4"],
  ["black", "#000000"],
  ["blanchedalmond", "#FFEBCD"],
  ["blue", "#0000FF"],
  ["blueviolet", "#8A2BE2"],
  ["brown", "#A52A2A"],
  ["burlywood", "#DEB887"],
  ["cadetblue", "#5F9EA0"],
  ["chartreuse", "#7FFF00"],
  ["chocolate", "#D2691E"],
  ["coral", "#FF7F50"],
  ["cornflowerblue", "#6495ED"],
  ["cornsilk", "#FFF8DC"],
  ["crimson", "#DC143C"],
  ["cyan", "#00FFFF"],
  ["darkblue", "#00008B"],
  ["darkcyan", "#008B8B"],
  ["darkgoldenrod", "#B8860B"],
  ["darkgray", "#A9A9A9"],
  ["darkgreen", "#006400"],
  ["darkkhaki", "#BDB76B"],
  ["darkmagenta", "#8B008B"],
  ["darkolivegreen", "#556B2F"],
  ["darkorange", "#FF8C00"],
  ["darkorchid", "#9932CC"],
  ["darkred", "#8B0000"],
  ["darksalmon", "#E9967A"],
  ["darkseagreen", "#8FBC8F"],
  ["darkslateblue", "#483D8B"],
  ["darkslategray", "#2F4F4F"],
  ["darkturquoise", "#00CED1"],
  ["darkviolet", "#9400D3"],
  ["deeppink", "#FF1493"],
  ["deepskyblue", "#00BFFF"],
  ["dimgray", "#696969"],
  ["dodgerblue", "#1E90FF"],
  ["firebrick", "#B22222"],
  ["floralwhite", "#FFFAF0"],
  ["forestgreen", "#228B22"],
  ["fuchsia", "#FF00FF"],
  ["gainsboro", "#DCDCDC"],
  ["ghostwhite", "#F8F8FF"],
  ["gold", "#FFD700"],
  ["goldenrod", "#DAA520"],
  ["gray", "#808080"],
  ["green", "#008000"],
  ["greenyellow", "#ADFF2F"],
  ["honeydew", "#F0FFF0"],
  ["hotpink", "#FF69B4"],
  ["indianred", "#CD5C5C"],
  ["indigo", "#4B0082"],
  ["ivory", "#FFFFF0"],
  ["khaki", "#F0E68C"],
  ["lavender", "#E6E6FA"],
  ["lavenderblush", "#FFF0F5"],
  ["lawngreen", "#7CFC00"],
  ["lemonchiffon", "#FFFACD"],
  ["lightblue", "#ADD8E6"],
  ["lightcoral", "#F08080"],
  ["lightcyan", "#E0FFFF"],
  ["lightgoldenrodyellow", "#FAFAD2"],
  ["lightgray", "#D3D3D3"],
  ["lightgreen", "#90EE90"],
  ["lightpink", "#FFB6C1"],
  ["lightsalmon", "#FFA07A"],
  ["lightseagreen", "#20B2AA"],
  ["lightskyblue", "#87CEFA"],
  ["lightslategray", "#778899"],
  ["lightsteelblue", "#B0C4DE"],
  ["lightyellow", "#FFFFE0"],
  ["lime", "#00FF00"],
  ["limegreen", "#32CD32"],
  ["linen", "#FAF0E6"],
  ["magenta", "#FF00FF"],
  ["maroon", "#800000"],
  ["mediumaquamarine", "#66CDAA"],
  ["mediumblue", "#0000CD"],
  ["mediumorchid", "#BA55D3"],
  ["mediumpurple", "#9370DB"],
  ["mediumseagreen", "#3CB371"],
  ["mediumslateblue", "#7B68EE"],
  ["mediumspringgreen", "#00FA9A"],
  ["mediumturquoise", "#48D1CC"],
  ["mediumvioletred", "#C71585"],
  ["midnightblue", "#191970"],
  ["mintcream", "#F5FFFA"],
  ["mistyrose", "#FFE4E1"],
  ["moccasin", "#FFE4B5"],
  ["navajowhite", "#FFDEAD"],
  ["navy", "#000080"],
  ["oldlace", "#FDF5E6"],
  ["olive", "#808000"],
  ["olivedrab", "#6B8E23"],
  ["orange", "#FFA500"],
  ["orangered", "#FF4500"],
  ["orchid", "#DA70D6"],
  ["palegoldenrod", "#EEE8AA"],
  ["palegreen", "#98FB98"],
  ["paleturquoise", "#AFEEEE"],
  ["palevioletred", "#DB7093"],
  ["papayawhip", "#FFEFD5"],
  ["peachpuff", "#FFDAB9"],
  ["peru", "#CD853F"],
  ["pink", "#FFC0CB"],
  ["plum", "#DDA0DD"],
  ["powderblue", "#B0E0E6"],
  ["purple", "#800080"],
  ["red", "#FF0000"],
  ["rosybrown", "#BC8F8F"],
  ["royalblue", "#4169E1"],
  ["saddlebrown", "#8B4513"],
  ["salmon", "#FA8072"],
  ["sandybrown", "#F4A460"],
  ["seagreen", "#2E8B57"],
  ["seashell", "#FFF5EE"],
  ["sienna", "#A0522D"],
  ["silver", "#C0C0C0"],
  ["skyblue", "#87CEEB"],
  ["slateblue", "#6A5ACD"],
  ["slategray", "#708090"],
  ["snow", "#FFFAFA"],
  ["springgreen", "#00FF7F"],
  ["steelblue", "#4682B4"],
  ["tan", "#D2B48C"],
  ["teal", "#008080"],
  ["thistle", "#D8BFD8"],
  ["tomato", "#FF6347"],
  ["turquoise", "#40E0D0"],
  ["violet", "#EE82EE"],
  ["wheat", "#F5DEB3"],
  ["white", "#FFFFFF"],
  ["whitesmoke", "#F5F5F5"],
  ["yellow", "#FFFF00"],
  ["yellowgreen", "#9ACD32"]
], C = w.map(([F, r]) => ({ name: F, hex: r, ...B(r) })), y = b.map(([F, r]) => ({ name: F, hex: r, ...B(r) }));
function c(F, r) {
  let e = null, n = 1 / 0;
  for (const t of r) {
    const o = m(F, t);
    o < n && (n = o, e = t);
  }
  return { ...e, distance: Math.round(n) };
}
class G {
  /**
   * Name a color from HEX, RGB string, or HSL string
   * @param {string} input — e.g. '#FF5733', 'rgb(255,87,51)', 'hsl(14,100%,60%)'
   * @returns {ColorResult}
   */
  name(r) {
    const e = u(r), n = s(e.r, e.g, e.b), t = D(e.r, e.g, e.b), o = c(e, C), a = c(e, y), l = p(e.r, e.g, e.b), i = h(e.r, e.g, e.b), E = d(e.r, e.g, e.b);
    return {
      name: o.distance <= a.distance ? o.name : a.name,
      family: i,
      shade: l,
      moods: E,
      css: a.name,
      hex: t,
      rgb: { r: e.r, g: e.g, b: e.b },
      hsl: { h: n.h, s: n.s, l: n.l },
      closest: {
        curated: { name: o.name, hex: o.hex, distance: o.distance },
        css: { name: a.name, hex: a.hex, distance: a.distance }
      }
    };
  }
  /**
   * Name multiple colors at once
   * @param {string[]} inputs
   * @returns {ColorResult[]}
   */
  nameAll(r) {
    return r.map((e) => this.name(e));
  }
  /**
   * Get all colors in a given family
   * @param {string} family — e.g. 'Blue', 'Red', 'Green'
   * @returns {{ name, hex }[]}
   */
  palette(r) {
    return C.filter((e) => h(e.r, e.g, e.b).toLowerCase() === r.toLowerCase()).map(({ name: e, hex: n }) => ({ name: e, hex: n }));
  }
  /**
   * Get colors matching a mood
   * @param {string} mood — e.g. 'calm', 'energetic'
   * @returns {{ name, hex, moods }[]}
   */
  byMood(r) {
    return C.filter((e) => d(e.r, e.g, e.b).includes(r.toLowerCase())).map(({ name: e, hex: n, r: t, g: o, b: a }) => ({ name: e, hex: n, moods: d(t, o, a) }));
  }
  /**
   * Check if two colors are similar (within a distance threshold)
   */
  isSimilar(r, e, n = 30) {
    const t = u(r), o = u(e);
    return m(t, o) <= n;
  }
}
export {
  w as COLORS_CURATED,
  b as CSS_COLORS,
  G as ColorNamer,
  m as colorDistance,
  h as getFamily,
  d as getMood,
  p as getShade,
  u as parseColor,
  f as parseHSL,
  B as parseHex,
  g as parseRGB,
  D as rgbToHex,
  s as rgbToHsl
};
