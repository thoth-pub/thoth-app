import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { describe, expect, it } from 'vitest';

import { ERRORS, FORM_FIELDS, HELPER_TEXT } from '@/src/shared/constants';

const LOCALES_DIR = join(process.cwd(), 'src', 'shared', 'i18n', 'locales');

const LANGUAGES = ['en', 'de', 'es', 'pt'] as const;

const MARKDOWN_NAME = 'publisherMetricsDashboardUrl';

type Texts = { [key: string]: string | Texts };

const readText = (...path: string[]) => readFileSync(join(LOCALES_DIR, ...path), 'utf8');

const readTexts = (language: string, file: string) => JSON.parse(readText(language, file)) as Texts;

// Follows a dotted key, as the translation lookup does, and returns the text it ends at.
const textAt = (texts: Texts, key: string) =>
  key
    .split('.')
    .reduce<string | Texts | undefined>((node, part) => (typeof node === 'object' ? node[part] : undefined), texts);

// thoth-app#355: the row's label, its help text and its validation message exist in every language
// the app ships, under the keys the constants point to. A key missing from one language would show
// that language's users the key itself.
describe.each(LANGUAGES)('metrics dashboard URL texts (%s)', (language) => {
  it('has the label the form field points to', () => {
    const label = textAt(readTexts(language, 'forms.json'), FORM_FIELDS.PUBLISHER_METRICS_DASHBOARD_URL.label);

    expect(label).toEqual(expect.any(String));
    expect(label).not.toBe('');
  });

  it('has the help text the row points to, held in its own markdown file', () => {
    const reference = textAt(readTexts(language, 'forms.json'), HELPER_TEXT.PUBLISHER_METRICS_DASHBOARD_URL);

    expect(reference).toBe(`$md:${MARKDOWN_NAME}-helperText`);

    const index = readText(language, 'markdown', 'index.ts');

    expect(index).toContain(`import ${MARKDOWN_NAME}HelperText from './helperText/${MARKDOWN_NAME}.md';`);
    expect(index).toContain(`'${MARKDOWN_NAME}-helperText': ${MARKDOWN_NAME}HelperText,`);

    const helpText = readText(language, 'markdown', 'helperText', `${MARKDOWN_NAME}.md`);

    expect(helpText.startsWith('# ')).toBe(true);
    // What the help text has to say whatever the language: the scheme the address must have.
    expect(helpText).toContain('`https://`');
  });

  it('has the validation message the address rule points to, in the common texts the field reads', () => {
    const message = textAt(readTexts(language, 'common.json'), ERRORS.METRICS_DASHBOARD_URL_NOT_VALID);

    expect(message).toEqual(expect.any(String));
    // The example address and the length bound are the same in every language.
    expect(message).toContain('https://metrics.example.org/press');
    expect(message).toContain('2048');
  });
});

describe('metrics dashboard URL texts across languages', () => {
  const others = LANGUAGES.filter((language) => language !== 'en');

  it.each(others)('has a %s validation message and help text that are not the English ones', (language) => {
    const englishMessage = textAt(readTexts('en', 'common.json'), ERRORS.METRICS_DASHBOARD_URL_NOT_VALID);
    const message = textAt(readTexts(language, 'common.json'), ERRORS.METRICS_DASHBOARD_URL_NOT_VALID);

    expect(message).not.toBe(englishMessage);
    expect(readText(language, 'markdown', 'helperText', `${MARKDOWN_NAME}.md`)).not.toBe(
      readText('en', 'markdown', 'helperText', `${MARKDOWN_NAME}.md`),
    );
  });
});
