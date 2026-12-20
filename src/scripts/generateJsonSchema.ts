import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { z } from 'zod';
import { zodToJsonSchema } from 'zod-to-json-schema';
import { configSchema } from '../components/inputs/BaseInputProps.ts';

const schema = configSchema.extend({ $schema: z.string().optional() });
const json = JSON.stringify(zodToJsonSchema(schema), null, 2);
const outputs = process.argv.slice(2);
if (!outputs.length)
  outputs.push('src/assets/schema.json', 'public/schema.json');

for (const path of outputs) {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, json);
}
