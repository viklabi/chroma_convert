interface ColorUtils {
  hexToRgb(hex: string): { r: number; g: number; b: number } | null;
  rgbToHex(r: number, g: number, b: number): string;
  rgbToHsl(r: number, g: number, b: number): { h: number; s: number; l: number };
  hslToRgb(h: number, s: number, l: number): { r: number; g: number; b: number };
  rgbToCmyk(r: number, g: number, b: number): { c: number; m: number; y: number; k: number };
  cmykToRgb(c: number, m: number, y: number, k: number): { r: number; g: number; b: number };
  rgbToOklch(r: number, g: number, b: number): { l: number; c: number; h: number };
  oklchToRgb(l: number, c: number, h: number): { r: number; g: number; b: number };
  getLuminance(r: number, g: number, b: number): number;
  getContrastRatio(l1: number, l2: number): number;
  getColorName(hex: string): string | null;
}
const ColorUtils: ColorUtils = {
  hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result
      ? { r: parseInt(result[1], 16), g: parseInt(result[2], 16), b: parseInt(result[3], 16) }
      : null;
  },

  rgbToHex(r, g, b) {
    return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1).toLowerCase();
  },

  rgbToHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h: number = 0, s: number, l: number = (max + min) / 2;
    if (max === min) {
      h = s = 0;
    } else {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h = (g - b) / d + (g < b ? 6 : 0); break;
        case g: h = (b - r) / d + 2; break;
        case b: h = (r - g) / d + 4; break;
      }
      h /= 6;
    }
    return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
  },

  hslToRgb(h, s, l) {
    h /= 360; s /= 100; l /= 100;
    let r: number, g: number, b: number;
    if (s === 0) {
      r = g = b = l;
    } else {
      const hue2rgb: (p: number, q: number, t: number) => number = (p, q, t)=> {
        if (t < 0) t += 1; if (t > 1) t -= 1;
        if (t < 1 / 6) return p + (q - p) * 6 * t;
        if (t < 1 / 2) return q;
        if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
        return p;
      };
      const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
      const p = 2 * l - q;
      r = hue2rgb(p, q, h + 1 / 3);
      g = hue2rgb(p, q, h);
      b = hue2rgb(p, q, h - 1 / 3);
    }
    return { r: Math.round(r * 255), g: Math.round(g * 255), b: Math.round(b * 255) };
  },

  rgbToCmyk(r, g, b) {
    let c = 1 - r / 255, m = 1 - g / 255, y = 1 - b / 255;
    let k = Math.min(c, m, y);
    c = (c - k) / (1 - k) || 0;
    m = (m - k) / (1 - k) || 0;
    y = (y - k) / (1 - k) || 0;
    return { c: Math.round(c * 100), m: Math.round(m * 100), y: Math.round(y * 100), k: Math.round(k * 100) };
  },

  cmykToRgb(c, m, y, k) {
    c /= 100; m /= 100; y /= 100; k /= 100;
    return {
      r: Math.round(255 * (1 - c) * (1 - k)),
      g: Math.round(255 * (1 - m) * (1 - k)),
      b: Math.round(255 * (1 - y) * (1 - k)),
    };
  },

  rgbToOklch(r, g, b) {
    const hsl = this.rgbToHsl(r, g, b);
    const l = hsl.l / 100;
    const c = (hsl.s / 100) * 0.4 * (1 - Math.abs(2 * l - 1));
    return { l: parseFloat(l.toFixed(2)), c: parseFloat(c.toFixed(3)), h: hsl.h };
  },

  oklchToRgb(l, c, h) {
    const s = (c / 0.4) / (1 - Math.abs(2 * l - 1)) * 100;
    return this.hslToRgb(h, Math.min(100, s), l * 100);
  },

  getLuminance(r, g, b) {
    const a = [r, g, b].map(v => {
      v /= 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
  },

  getContrastRatio(l1, l2) {
    const lighter = Math.max(l1, l2), darker = Math.min(l1, l2);
    return (lighter + 0.05) / (darker + 0.05);
  },

  getColorName(hex) {
    interface ColorNameMap { [hex: string]: string; }
    const names: ColorNameMap = {
      '#000000': 'Black', '#ffffff': 'White', '#ff0000': 'Red', '#00ff00': 'Lime', '#0000ff': 'Blue',
      '#ffff00': 'Yellow', '#00ffff': 'Cyan', '#ff00ff': 'Magenta', '#c0c0c0': 'Silver', '#808080': 'Gray',
      '#800000': 'Maroon', '#808000': 'Olive', '#008000': 'Green', '#800080': 'Purple', '#₀₈₀₈₀': 'Teal',
      '#₀₀₀₀₈₀': 'Navy', '#ffa5₀₀': 'Orange', '#ffc₀cb': 'Pink', '#a5₂a₂a': 'Brown', '#f₀f₈ff': 'AliceBlue',
      '#7fffd4': 'Aquamarine', '#f0ffff': 'Azure', '#f5f5dc': 'Beige', '#ffe4c4': 'Bisque', '#ffebcd': 'BlanchedAlmond',
      '#8a2be2': 'BlueViolet', '#deb887': 'BurlyWood', '#5f9ea0': 'CadetBlue', '#7fff00': 'Chartreuse',
      '#d2691e': 'Chocolate', '#ff7f50': 'Coral', '#6495ed': 'CornflowerBlue', '#fff8dc': 'Cornsilk',
      '#dc143c': 'Crimson', '#00008b': 'DarkBlue', '#008b8b': 'DarkCyan', '#b8860b': 'DarkGoldenRod',
      '#a9a9a9': 'DarkGray', '#006400': 'DarkGreen', '#bdb76b': 'DarkKhaki', '#8b008b': 'DarkMagenta',
      '#556b2f': 'DarkOliveGreen', '#ff8c00': 'DarkOrange', '#9932cc': 'DarkOrchid', '#8b0000': 'DarkRed',
      '#e9967a': 'DarkSalmon', '#8fbc8f': 'DarkSeaGreen', '#483d8b': 'DarkSlateBlue', '#2f4f4f': 'DarkSlateGray',
      '#00ced1': 'DarkTurquoise', '#9400d3': 'DarkViolet', '#ff1493': 'DeepPink', '#00bfff': 'DeepSkyBlue',
      '#696969': 'DimGray', '#1e90ff': 'DodgerBlue', '#b22222': 'FireBrick', '#228b22': 'ForestGreen',
      '#ffd700': 'Gold', '#daa520': 'GoldenRod', '#adff2f': 'GreenYellow', '#ff69b4': 'HotPink',
      '#cd5c5c': 'IndianRed', '#4b0082': 'Indigo', '#f0e68c': 'Khaki', '#e6e6fa': 'Lavender',
      '#7cfc00': 'LawnGreen', '#add8e6': 'LightBlue', '#f08080': 'LightCoral', '#90ee90': 'LightGreen',
      '#ffb6c1': 'LightPink', '#20b2aa': 'LightSeaGreen', '#87cefa': 'LightSkyBlue', '#b0c4de': 'LightSteelBlue',
      '#32cd32': 'LimeGreen', '#0000cd': 'MediumBlue', '#ba55d3': 'MediumOrchid', '#9370db': 'MediumPurple',
      '#3cb371': 'MediumSeaGreen', '#7b68ee': 'MediumSlateBlue', '#00fa9a': 'MediumSpringGreen',
      '#48d1cc': 'MediumTurquoise', '#c71585': 'MediumVioletRed', '#191970': 'MidnightBlue',
      '#ff4500': 'OrangeRed', '#da70d6': 'Orchid', '#98fb98': 'PaleGreen', '#afeeee': 'PaleTurquoise',
      '#db7093': 'PaleVioletRed', '#ffdab9': 'PeachPuff', '#cd853f': 'Peru', '#dda0dd': 'Plum',
      '#b0e0e6': 'PowderBlue', '#663399': 'RebeccaPurple', '#bc8f8f': 'RosyBrown', '#4169e1': 'RoyalBlue',
      '#8b4513': 'SaddleBrown', '#fa8072': 'Salmon', '#f4a460': 'SandyBrown', '#2e8b57': 'SeaGreen',
      '#a0522d': 'Sienna', '#87ceeb': 'SkyBlue', '#6a5acd': 'SlateBlue', '#708090': 'SlateGray',
      '#00ff7f': 'SpringGreen', '#4682b4': 'SteelBlue', '#d2b48c': 'Tan', '#d8bfd8': 'Thistle',
      '#ff6347': 'Tomato', '#40e0d0': 'Turquoise', '#ee82ee': 'Violet', '#f5deb3': 'Wheat', '#9acd32': 'YellowGreen',
    };
    const lower = hex.toLowerCase();
    if (names[lower]) return names[lower];
    const rgb1 = this.hexToRgb(hex);
    if (!rgb1) return null;
    let closest: string | null = null, minDist = Infinity;
    for (const [h, name] of Object.entries(names)) {
      const rgb2 = this.hexToRgb(h);
      if (!rgb2) continue;
      const d = Math.sqrt((rgb1.r - rgb2.r) ** 2 + (rgb1.g - rgb2.g) ** 2 + (rgb1.b - rgb2.b) ** 2);
      if (d < minDist) { minDist = d; closest = name; }
    }
    return closest;
  },
};

export default ColorUtils;