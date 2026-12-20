import { getColumns, isMissing } from '../src/util/columns.ts';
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

test('action columns stay aligned with the QR row across sections', () => {
  const columns = getColumns({
    sections: [
      {
        fields: [
          { type: 'text', title: 'Scout', code: 'scout', defaultValue: 'AB' },
          {
            type: 'action-tracker',
            title: 'Auto Actions',
            code: 'auto',
            actions: [
              { code: 'score', label: 'Score' },
              { code: 'pass', label: 'Pass' },
            ],
          },
        ],
      },
      {
        fields: [
          { type: 'boolean', title: 'Dead', code: 'dead', defaultValue: false },
        ],
      },
    ],
  });
  assert.deepEqual(
    columns.map(({ code, title }) => [code, title]),
    [
      ['scout', 'Scout'],
      ['auto_score_count', 'Score in Auto (count)'],
      ['auto_score_times', 'Score in Auto (timestamps)'],
      ['auto_pass_count', 'Pass in Auto (count)'],
      ['auto_pass_times', 'Pass in Auto (timestamps)'],
      ['dead', 'Dead'],
    ],
  );
  assert.equal(serializeRow(columns, '|'), 'AB|0||0||false');
});

test('required fields accept false and zero', () => {
  assert.deepEqual([undefined, null, '', false, 0].map(isMissing), [
    true,
    true,
    true,
    false,
    false,
  ]);
});
