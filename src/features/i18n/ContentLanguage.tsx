'use client';

import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { trackEvent } from '@/src/shared/analytics';
import { sanitizeLabel } from '@/src/shared/analytics/label';
import { contentLanguageOptions } from '@/src/shared/constants';
import type { Locale } from '@/src/shared/i18n/model/i18n.types';
import { TextField } from '@/src/shared/ui';

const ContentLanguage = () => {
  const { i18n } = useTranslation();
  const [locale, setLocale] = useState(i18n.language);

  const handleChange = (value: Locale) => {
    trackEvent('Preferences', 'content_language', sanitizeLabel(value));
    i18n.changeLanguage(value);
    setLocale(value);
    document.documentElement.lang = value;
  };

  return (
    <TextField
      value={locale}
      select
      options={contentLanguageOptions}
      name="contentLanguage"
      className="mt-2 w-full shrink-0"
      onChange={(e) => handleChange(e.target.value as Locale)}
    />
  );
};

export default ContentLanguage;
