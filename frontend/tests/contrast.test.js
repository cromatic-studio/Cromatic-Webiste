import { contrastRatio } from '../src/lib/contrast';
import { tokenHex as t } from './helpers';

// Ratios from the guide's accessible-pairings table (fg on bg)
const table = [
  ['--ink', '--orange', 7.4], ['--ink', '--pink', 5.2], ['--ivory', '--purple', 8.5],
  ['--ivory', '--violet', 12.8], ['--ivory', '--ink', 16.1], ['--ink', '--ivory', 16.1],
  ['--orange', '--ink', 7.4], ['--pink', '--ink', 5.2], ['--purple', '--ivory', 8.5],
];

test.each(table)('%s on %s is about %s:1', (fg, bg, want) => {
  expect(Math.abs(contrastRatio(t(fg), t(bg)) - want)).toBeLessThan(0.15);
});

test('ivory text on orange fails body contrast', () => {
  expect(contrastRatio(t('--ivory'), t('--orange'))).toBeLessThan(3);
});

test('ratio is symmetric and 21 for black on white', () => {
  expect(contrastRatio('#000000', '#FFFFFF')).toBeCloseTo(21, 5);
  expect(contrastRatio('#FFFFFF', '#000000')).toBeCloseTo(21, 5);
});
