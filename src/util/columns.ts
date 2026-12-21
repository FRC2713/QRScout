import type { Config } from '../components/inputs/BaseInputProps.ts';

/**
 * Extracts a short phase name from a field title or section name.
 * e.g., "Auto Actions" → "Auto", "Teleop Actions" → "Teleop"
 */
function extractPhaseName(title: string): string {
  const lower = title.toLowerCase();
  if (lower.includes('auto')) return 'Auto';
  if (lower.includes('teleop')) return 'Teleop';
  if (lower.includes('endgame')) return 'Endgame';
  // Fall back to the first word
  return title.split(' ')[0];
}

interface Column {
  code: string;
  title: string;
  value: unknown;
}

const sectionCache = new WeakMap<Config, Config['sections']>();

/**
 * Shift templates can repeat a code. Give each occurrence its own runtime
 * key without changing the imported config or the order of the QR columns.
 * Keep the first occurrence addressable by existing code-only references.
 */
export function inputSections(config: Config): Config['sections'] {
  const cached = sectionCache.get(config);
  if (cached) return cached;

  const reserved = new Set(
    config.sections.flatMap(section => section.fields.map(field => field.code)),
  );
  const seen = new Set<string>();
  const sections = config.sections.map(section => ({
    ...section,
    fields: section.fields.map(field => {
      if (!seen.has(field.code)) {
        seen.add(field.code);
        return field;
      }
      let suffix = 2;
      while (reserved.has(`${field.code}#${suffix}`)) suffix++;
      const code = `${field.code}#${suffix}`;
      reserved.add(code);
      return { ...field, code };
    }),
  }));
  sectionCache.set(config, sections);
  return sections;
}

/** Spreadsheet headers and QR cells must expand in exactly the same order. */
export function getColumns(config: Config): Column[] {
  return inputSections(config).flatMap(section =>
    section.fields.flatMap<Column>(field => {
      if (field.type !== 'action-tracker') {
        return [
          { code: field.code, title: field.title, value: field.defaultValue },
        ];
      }

      const phase = extractPhaseName(field.title);
      return field.actions.flatMap(action => {
        const code = `${field.code}_${action.code}`;
        const title = `${action.label} in ${phase}`;
        return [
          { code: `${code}_count`, title: `${title} (count)`, value: 0 },
          { code: `${code}_times`, title: `${title} (timestamps)`, value: '' },
        ];
      });
    }),
  );
}

export function isMissing(value: unknown) {
  return value == null || value === '';
}
