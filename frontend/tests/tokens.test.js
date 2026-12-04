import { tokenHex } from './helpers';

// Brand values from the guide; a typo here ships the wrong colour everywhere
const brand = {
  '--orange': '#FF7E3C', '--pink': '#FA3B68', '--magenta': '#E12A82', '--purple': '#691B8C',
  '--violet': '#3B0F5E', '--ink': '#0F131B', '--ink-700': '#232A38', '--ink-500': '#5B6475',
  '--ink-300': '#A8AEBA', '--ivory': '#F4EEE2', '--ivory-200': '#E8E0D0', '--paper': '#FBF8F2',
  '--error': '#B3123E', '--success': '#14774F',
};

test.each(Object.entries(brand))('token %s is the guide value %s', (name, hex) => {
  expect(tokenHex(name)).toBe(hex);
});
