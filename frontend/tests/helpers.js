import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const tokens = () => readFileSync(resolve(__dirname, '../src/styles/tokens.css'), 'utf8');

export function tokenHex(name) {
  const m = tokens().match(new RegExp(`${name}\\s*:\\s*(#[0-9A-Fa-f]{6})\\s*;`));
  if (!m) throw new Error(`token ${name} not found`);
  return m[1].toUpperCase();
}
