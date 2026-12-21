import { getColumns, inputSections, isMissing } from '../src/util/columns.ts';
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { serializeRow } from '../src/util/serialize.ts';
import { configSchema } from '../src/components/inputs/BaseInputProps.ts';
import { scoutStorage } from '../src/store/scoutStorage.ts';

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

function storageFixture() {
  const keys = new Map();
  const writes = [];
  const storage = {
    getItem: key => keys.get(key) ?? null,
    setItem(key, value) {
      writes.push(key);
      keys.set(key, value);
    },
    removeItem: key => keys.delete(key),
  };
  const state = {
    formData: { page_title: 'Custom form' },
    matchData: [{ match_number: 7 }],
    fieldValues: [{ code: 'score', value: 3 }],
    showQR: false,
  };
  return { storage, writes, state };
}

test('loads existing v4 saves and preserves config and schedule after splitting', () => {
  const { storage, state } = storageFixture();
  const saved = { state, version: 4 };
  storage.setItem('qrScout', JSON.stringify(saved));
  const adapter = scoutStorage(storage);
  const loaded = adapter.getItem('qrScout');
  assert.deepEqual(loaded, saved);
  adapter.setItem('qrScout', loaded);
  assert.deepEqual(scoutStorage(storage).getItem('qrScout'), saved);
  adapter.removeItem('qrScout');
  assert.equal(storage.getItem('qrScout:settings'), null);
  assert.equal(adapter.getItem('qrScout'), null);
});

test('field changes write only the row, while new schedules and configs persist', () => {
  const { storage, state, writes } = storageFixture();
  const adapter = scoutStorage(storage);
  adapter.setItem('qrScout', { state, version: 4 });
  writes.length = 0;
  const edited = { ...state, fieldValues: [{ code: 'score', value: 8 }] };
  adapter.setItem('qrScout', { state: edited, version: 4 });
  assert.deepEqual(writes, ['qrScout']);
  assert.deepEqual(scoutStorage(storage).getItem('qrScout').state, edited);
  let next = edited;
  for (const change of [
    { matchData: [] },
    { formData: { page_title: 'New' } },
  ]) {
    next = { ...next, ...change };
    adapter.setItem('qrScout', { state: next, version: 4 });
    assert.deepEqual(scoutStorage(storage).getItem('qrScout').state, next);
  }
});

test('repeated shift codes keep separate QR cells and leave explicit codes intact', () => {
  const shifts = ['First', 'Second', 'Third', 'Fourth'].map(name => ({
    name,
    fields: ['robotScore', 'robotShuttle', 'robotDefense', 'died'].map(
      code => ({
        code,
        title: code,
        type: 'boolean',
        defaultValue: false,
      }),
    ),
  }));
  const config = {
    sections: [
      ...shifts,
      {
        name: 'Other',
        fields: [
          {
            code: 'robotScore#2',
            type: 'text',
            title: 'Notes',
            defaultValue: 'ok',
          },
        ],
      },
    ],
  };
  const columns = getColumns(config);
  const sections = inputSections(config);
  assert.equal(new Set(columns.map(c => c.code)).size, 17);
  assert.equal(columns[0].code, 'robotScore');
  assert.equal(columns[16].code, 'robotScore#2');
  assert.equal(shifts[1].fields[0].code, 'robotScore');
  for (let i = 0; i < 4; i++) {
    const code = sections[i].fields[i].code;
    columns.find(c => c.code === code).value = true;
  }
  assert.equal(
    serializeRow(columns, '|'),
    'true|false|false|false|false|true|false|false|false|false|true|false|false|false|false|true|ok',
  );
});
