import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { serializeRow } from '../src/util/serialize.ts';
import { configSchema } from '../src/components/inputs/BaseInputProps.ts';

const row = (values, separator = '\t') =>
  serializeRow(
    values.map(value => ({ value })),
    separator,
  );

test('preserves order, false, zero and empty cells', () => {
  assert.equal(row([null, false, 0, true, undefined]), '\tfalse\t0\ttrue\t');
});
test('uses the team number and configured delimiter', () => {
  assert.equal(row([{ teamNumber: 2713, robot: 'red1' }, 12], '|'), '2713|12');
});
test('notes cannot introduce another spreadsheet row', () => {
  assert.equal(row(['a\r\nb\rc\nd', 'é']), 'a b c d\té');
});
test('production config passes the application schema', () => {
  const store = readFileSync('src/store/store.ts', 'utf8');
  const path = store.match(
    /import configJson from ['"]\.\.\/\.\.\/(config\/[^'"]+)['"]/,
  )[1];
  const config = JSON.parse(readFileSync(path, 'utf8'));
  const parsed = configSchema.parse(config);
  assert.ok(parsed.sections.length > 0);
  assert.equal(
    configSchema.safeParse({ ...config, sections: null }).success,
    false,
  );
});
