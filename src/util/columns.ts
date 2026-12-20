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

/** Spreadsheet headers and QR cells must expand in exactly the same order. */
export function getColumns(config: Config): Column[] {
  return config.sections.flatMap(section =>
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
