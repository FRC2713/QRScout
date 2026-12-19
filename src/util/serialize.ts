function removeNewlines(value: string): string {
  return value.replace(/\r\n|\r|\n/g, ' ');
}

/** Serialize a field value for QR code or display; TBA-team-and-robot is stored as an object. */
export function fieldValueToQrString(value: unknown): string {
  if (value != null && typeof value === 'object' && 'teamNumber' in value) {
    const { teamNumber } = value as { teamNumber: number };
    return String(teamNumber);
  }
  if (value === null || value === undefined) return '';
  return removeNewlines(String(value));
}

export function serializeRow(
  fields: readonly { value: unknown }[],
  delimiter: string,
) {
  return fields.map(field => fieldValueToQrString(field.value)).join(delimiter);
}
