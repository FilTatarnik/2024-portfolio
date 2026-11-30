// Each theme lists the hex value for every shade the "universal" color uses.
// applyTheme() converts them to RGB channels and sets them as CSS variables,
// so every bg-universal-*, text-universal-*, etc. class updates at once.

// Shades used anywhere in the site. Add more here if you use new ones.
export const SHADES = [100, 300, 400, 500, 600, 700, 800, 900];

export const themes = [
  {
    id: 'sage',
    name: 'Sage',
    // 500 is the common sage hex #9CAF88. Other shades are hand-picked.
    shades: {
      100: 'E8EEE2', 300: 'BFCDB2', 400: 'AEBF9B', 500: '9CAF88',
      600: '6F8562', 700: '5B6E4D', 800: '4A5A3F', 900: '3A4632',
    },
  },
  {
    id: 'violet',
    name: 'Violet',
    shades: {
      100: 'ede9fe', 300: 'c4b5fd', 400: 'a78bfa', 500: '8b5cf6',
      600: '7c3aed', 700: '6d28d9', 800: '5b21b6', 900: '4c1d95',
    },
  },
  {
    id: 'amber',
    name: 'Amber',
    shades: {
      100: 'fef3c7', 300: 'fcd34d', 400: 'fbbf24', 500: 'f59e0b',
      600: 'd97706', 700: 'b45309', 800: '92400e', 900: '78350f',
    },
  },
  {
    id: 'green',
    name: 'Green',
    shades: {
      100: 'dcfce7', 300: '86efac', 400: '4ade80', 500: '22c55e',
      600: '16a34a', 700: '15803d', 800: '166534', 900: '14532d',
    },
  },
  {
    id: 'fuchsia',
    name: 'Fuchsia',
    shades: {
      100: 'fae8ff', 300: 'f0abfc', 400: 'e879f9', 500: 'd946ef',
      600: 'c026d3', 700: 'a21caf', 800: '86198f', 900: '701a75',
    },
  },
  {
      id: 'rose',
      name: 'Rose',
      shades: {
        100: 'ffe4e6', 300: 'fda4af', 400: 'fb7185', 500: 'f43f5e',
        600: 'e11d48', 700: 'be123c', 800: '9f1239', 900: '881337',
      },
  },
  {
    id: 'lavender',
    name: 'Lavender',
    shades: {
      100: 'F3F0FB', 300: 'D4CCF2', 400: 'BFB3EC', 500: 'A999E3',
      600: '8F7FD6', 700: '7767BD', 800: '5F509A', 900: '483C78',
    },
  },
  {
    id: 'blush',
    name: 'Blush',
    shades: {
      100: 'FDF0F3', 300: 'F5C6D3', 400: 'EFAFC2', 500: 'E697AE',
      600: 'D67A98', 700: 'BD6282', 800: '9A4D68', 900: '7A3B52',
    },
  },
  {
    id: 'butter',
    name: 'Butter',
    shades: {
      100: 'FFFBEA', 300: 'FFEFA8', 400: 'FFE58A', 500: 'F9D85C',
      600: 'E8C13E', 700: 'C9A22E', 800: '9D7E22', 900: '745C18',
    },
  },
  {
    id: 'mint',
    name: 'Mint',
    shades: {
      100: 'EEF9F4', 300: 'BDE9D4', 400: '9FDFC4', 500: '7ED1B0',
      600: '5FBB98', 700: '4A9D80', 800: '3A7D66', 900: '2C5E4D',
    },
  },
];

const DEFAULT_THEME = 'sage';

// "ff8800" -> "255 136 0"
const hexToChannels = (hex) => {
  const n = parseInt(hex, 16);
  return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`;
};

export const applyTheme = (id) => {
  const theme = themes.find((t) => t.id === id) || themes[0];
  const root = document.documentElement;

  SHADES.forEach((shade) => {
    root.style.setProperty(`--universal-${shade}`, hexToChannels(theme.shades[shade]));
  });

  try {
    localStorage.setItem('theme', theme.id);
  } catch (e) {
    // Storage can be blocked (private mode, etc.). The theme still applies this visit.
  }
  return theme.id;
};

export const loadSavedTheme = () => {
  try {
    return localStorage.getItem('theme') || DEFAULT_THEME;
  } catch (e) {
    return DEFAULT_THEME;
  }
};
