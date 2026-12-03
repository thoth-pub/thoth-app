const UUID = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/gi;

/**
 * A short, safe event label: record ids become `:id`, anything outside a small alphabet becomes `_`, and the result is
 * cut to 60 characters. Labels come from code constants (form ids, field names, tab values), never from user input;
 * this keeps an unexpected value from carrying a record or text into a report.
 */
export const sanitizeLabel = (value: unknown): string =>
  String(value ?? '')
    .replace(UUID, ':id')
    .replace(/\d{3,}/g, ':n')
    .replace(/[^A-Za-z0-9_.:#/-]/g, '_')
    .slice(0, 60);
