// Each theme lists the hex value for every shade the "universal" color uses.
// applyTheme() converts them to RGB channels and sets them as CSS variables,
// so every bg-universal-*, text-universal-*, etc. class updates at once.

// Shades used anywhere in the site. Add more here if you use new ones.
export const SHADES = [100, 300, 400, 500, 600, 700, 800, 900];

// RYB color wheel themes. 500 = base hex; 100-400 mixed toward white,
// 600-900 mixed toward black (sRGB). Order: 3 primary, 3 secondary, 6 tertiary.
export const themes = [
  // Primary
  {
    id: 'red',
    name: 'Red',
    shades: {
      100: 'FAE7E7', 300: 'EEA5A5', 400: 'E46E6E', 500: 'D93636',
      600: 'B82E2E', 700: '982626', 800: '771E1E', 900: '5B1717',
    },
  },
  {
    id: 'yellow',
    name: 'Yellow',
    shades: {
      100: 'FCF6E4', 300: 'F5DE9B', 400: 'EECA5E', 500: 'E8B520',
      600: 'C59A1B', 700: 'A27F16', 800: '806412', 900: '614C0D',
    },
  },
  {
    id: 'blue',
    name: 'Blue',
    shades: {
      100: 'E6ECF9', 300: 'A1B7EA', 400: '698CDD', 500: '2F5FD0',
      600: '2851B1', 700: '214292', 800: '1A3472', 900: '142857',
    },
  },
  // Secondary
  {
    id: 'orange',
    name: 'Orange',
    shades: {
      100: 'FCEFE6', 300: 'F5C2A1', 400: 'EE9D69', 500: 'E8772E',
      600: 'C56527', 700: 'A25320', 800: '804119', 900: '613213',
    },
  },
  {
    id: 'green',
    name: 'Green',
    shades: {
      100: 'E6F3EA', 300: 'A1D3B0', 400: '69B980', 500: '2E9E4F',
      600: '278643', 700: '206F37', 800: '19572B', 900: '134221',
    },
  },
  {
    id: 'purple',
    name: 'Purple',
    shades: {
      100: 'EFE8F8', 300: 'C4A9E4', 400: 'A075D5', 500: '7B3FC4',
      600: '6936A7', 700: '562C89', 800: '44236C', 900: '341A52',
    },
  },
  // Tertiary
  {
    id: 'red-orange',
    name: 'Red-orange',
    shades: {
      100: 'FBEAE6', 300: 'F1B1A1', 400: 'E98269', 500: 'E0522F',
      600: 'BE4628', 700: '9D3921', 800: '7B2D1A', 900: '5E2214',
    },
  },
  {
    id: 'yellow-orange',
    name: 'Yellow-orange',
    shades: {
      100: 'FDF3E4', 300: 'F7D29C', 400: 'F3B660', 500: 'EE9A22',
      600: 'CA831D', 700: 'A76C18', 800: '835513', 900: '64410E',
    },
  },
  {
    id: 'yellow-green',
    name: 'Yellow-green',
    shades: {
      100: 'F1F6E5', 300: 'CCDE9F', 400: 'ADCA66', 500: '8DB52A',
      600: '789A24', 700: '637F1D', 800: '4E6417', 900: '3B4C12',
    },
  },
  {
    id: 'blue-green',
    name: 'Blue-green',
    shades: {
      100: 'E4F2F1', 300: '9ACDCA', 400: '5EAEAB', 500: '1F8F8A',
      600: '1A7A75', 700: '166461', 800: '114F4C', 900: '0D3C3A',
    },
  },
  {
    id: 'blue-purple',
    name: 'Blue-purple',
    shades: {
      100: 'EAE9F9', 300: 'B0ACE7', 400: '807AD8', 500: '4F46C9',
      600: '433CAB', 700: '37318D', 800: '2B266F', 900: '211D54',
    },
  },
  {
    id: 'red-purple',
    name: 'Red-purple',
    shades: {
      100: 'F6E7F1', 300: 'DCA6CA', 400: 'C871AB', 500: 'B23A8A',
      600: '973175', 700: '7D2961', 800: '62204C', 900: '4B183A',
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
