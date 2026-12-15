'use client';

import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import { initReactI18next } from 'react-i18next';

import { LOCALES } from '../../constants';
import { resolveMarkdownRefs } from '../lib/resolveMarkdownRefs';
// Deutsch
import commonDe from '../locales/de/common.json';
import contributorAdminDe from '../locales/de/contributorAdmin.json';
import dashboardDe from '../locales/de/dashboard.json';
import filtersDe from '../locales/de/filters.json';
import formsDe from '../locales/de/forms.json';
import markdownDe from '../locales/de/markdown';
import metricsDe from '../locales/de/metrics.json';
import navigationDe from '../locales/de/navigation.json';
import notificationsDe from '../locales/de/notifications.json';
import packageDe from '../locales/de/package.json';
import profileDe from '../locales/de/profile.json';
import publishersDe from '../locales/de/publishers.json';
import seriesDe from '../locales/de/series.json';
import setsDe from '../locales/de/sets.json';
import warningsDe from '../locales/de/warnings.json';
import worksDe from '../locales/de/works.json';
// English
import commonEn from '../locales/en/common.json';
import contributorAdminEn from '../locales/en/contributorAdmin.json';
import dashboardEn from '../locales/en/dashboard.json';
import filtersEn from '../locales/en/filters.json';
import formsEn from '../locales/en/forms.json';
import markdownEn from '../locales/en/markdown';
import metricsEn from '../locales/en/metrics.json';
import navigationEn from '../locales/en/navigation.json';
import notificationsEn from '../locales/en/notifications.json';
import packageEn from '../locales/en/package.json';
import profileEn from '../locales/en/profile.json';
import publishersEn from '../locales/en/publishers.json';
import seriesEn from '../locales/en/series.json';
import setsEn from '../locales/en/sets.json';
import warningsEn from '../locales/en/warnings.json';
import worksEn from '../locales/en/works.json';
// Spanish
import commonEs from '../locales/es/common.json';
import contributorAdminEs from '../locales/es/contributorAdmin.json';
import dashboardEs from '../locales/es/dashboard.json';
import filtersEs from '../locales/es/filters.json';
import formsEs from '../locales/es/forms.json';
import markdownEs from '../locales/es/markdown';
import metricsEs from '../locales/es/metrics.json';
import navigationEs from '../locales/es/navigation.json';
import notificationsEs from '../locales/es/notifications.json';
import packageEs from '../locales/es/package.json';
import profileEs from '../locales/es/profile.json';
import publishersEs from '../locales/es/publishers.json';
import seriesEs from '../locales/es/series.json';
import setsEs from '../locales/es/sets.json';
import warningsEs from '../locales/es/warnings.json';
import worksEs from '../locales/es/works.json';
// Portuguese
import commonPt from '../locales/pt/common.json';
import contributorAdminPt from '../locales/pt/contributorAdmin.json';
import dashboardPt from '../locales/pt/dashboard.json';
import filtersPt from '../locales/pt/filters.json';
import formsPt from '../locales/pt/forms.json';
import markdownPt from '../locales/pt/markdown';
import metricsPt from '../locales/pt/metrics.json';
import navigationPt from '../locales/pt/navigation.json';
import notificationsPt from '../locales/pt/notifications.json';
import packagePt from '../locales/pt/package.json';
import profilePt from '../locales/pt/profile.json';
import publishersPt from '../locales/pt/publishers.json';
import seriesPt from '../locales/pt/series.json';
import setsPt from '../locales/pt/sets.json';
import warningsPt from '../locales/pt/warnings.json';
import worksPt from '../locales/pt/works.json';
import { NAMESPACES } from '../model/i18n.types';

i18n
  .use(initReactI18next)
  .use(LanguageDetector)
  .init({
    resources: {
      [LOCALES.enum.en]: {
        common: commonEn,
        dashboard: dashboardEn,
        navigation: navigationEn,
        metrics: metricsEn,
        profile: profileEn,
        forms: resolveMarkdownRefs(formsEn, markdownEn),
        filters: filtersEn,
        sets: setsEn,
        series: seriesEn,
        works: worksEn,
        publishers: publishersEn,
        contributorAdmin: contributorAdminEn,
        warnings: warningsEn,
        notifications: notificationsEn,
        package: packageEn,
      },
      [LOCALES.enum.pt]: {
        common: commonPt,
        dashboard: dashboardPt,
        navigation: navigationPt,
        metrics: metricsPt,
        profile: profilePt,
        forms: resolveMarkdownRefs(formsPt, markdownPt),
        filters: filtersPt,
        sets: setsPt,
        series: seriesPt,
        works: worksPt,
        publishers: publishersPt,
        contributorAdmin: contributorAdminPt,
        warnings: warningsPt,
        notifications: notificationsPt,
        package: packagePt,
      },
      [LOCALES.enum.es]: {
        common: commonEs,
        dashboard: dashboardEs,
        navigation: navigationEs,
        metrics: metricsEs,
        profile: profileEs,
        forms: resolveMarkdownRefs(formsEs, markdownEs),
        filters: filtersEs,
        sets: setsEs,
        series: seriesEs,
        works: worksEs,
        publishers: publishersEs,
        contributorAdmin: contributorAdminEs,
        warnings: warningsEs,
        notifications: notificationsEs,
        package: packageEs,
      },
      [LOCALES.enum.de]: {
        common: commonDe,
        dashboard: dashboardDe,
        navigation: navigationDe,
        metrics: metricsDe,
        profile: profileDe,
        forms: resolveMarkdownRefs(formsDe, markdownDe),
        filters: filtersDe,
        sets: setsDe,
        series: seriesDe,
        works: worksDe,
        publishers: publishersDe,
        contributorAdmin: contributorAdminDe,
        warnings: warningsDe,
        notifications: notificationsDe,
        package: packageDe,
      },
    },
    // debug: true,
    supportedLngs: LOCALES.options,
    fallbackLng: LOCALES.enum.en,
    lng: undefined,
    detection: {
      order: ['navigator'],
    },
    interpolation: {
      escapeValue: false,
    },
    saveMissing: process.env.NODE_ENV === 'development',
    parseMissingKeyHandler: (key, _defaultValue, options) => {
      console.warn(`Missing translation: ${key}, ${options}`);
      return key;
    },
    defaultNS: NAMESPACES.enum.common,
    ns: NAMESPACES.options,
  });

export default i18n;
