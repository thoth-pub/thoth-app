'use client';

import AddRoundedIcon from '@mui/icons-material/AddRounded';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import ExpandMoreRoundedIcon from '@mui/icons-material/ExpandMoreRounded';
import OpenInNewRoundedIcon from '@mui/icons-material/OpenInNewRounded';
import { Button, ButtonBase, IconButton, Popover } from '@mui/material';
import Image from 'next/image';
import { useId, useState } from 'react';

import { trackEvent } from '@/src/shared/analytics';
import {
  THOTH_BESPOKE_SERVICES_URL,
  THOTH_CONTACT_EMAIL,
  THOTH_PRICING_URL,
} from '@/src/shared/constants/thothWebsite';
import useTypedTranslation from '@/src/shared/hooks/useTypedTranslation';
import { NAMESPACES } from '@/src/shared/i18n/model/i18n.types';

import { getHigherPackages, getPreviousPackage, type PackageInfo, type PackageKey } from './packages';

// The Matomo category of every event sent from the menu control and the panel.
// Event names are code constants: only package keys are ever sent with them.
export const PACKAGE_EVENT_CATEGORY = 'Package';

// The gap, in pixels, between the menu control and the panel beside it.
const PANEL_OFFSET = 24;

const SECTION_LABEL =
  'text-[0.65rem] leading-[1.3] font-semibold tracking-[0.08em] text-(--color-primary) uppercase xl:text-xs';
const PACKAGE_NAME = 'font-economica text-base leading-[1.1] font-bold uppercase xl:text-xl';
const PACKAGE_LABEL = 'text-[0.65rem] leading-[1.3] text-(--color-blue) xl:text-[0.8125rem]';
const TEXT_LINK = 'font-bold text-(--color-link) underline';
const FOCUS_RING = { '&.Mui-focusVisible': { outline: '2px solid var(--color-primary)', outlineOffset: '-2px' } };

type FeatureListProps = {
  items: string[];
  /** A check for what the publisher has, a plus for what a higher package adds. */
  marker: 'check' | 'plus';
};

const FeatureList = ({ items, marker }: FeatureListProps) => {
  const Marker = marker === 'check' ? CheckRoundedIcon : AddRoundedIcon;

  return (
    <ul className="flex flex-col gap-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2">
          <Marker color="primary" className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
};

const NewTabHint = () => {
  const { t } = useTypedTranslation({ namespace: NAMESPACES.enum.package });

  return <span className="sr-only"> ({t('newTab')})</span>;
};

type HigherPackageProps = {
  info: PackageInfo;
  /** The short name of the package this one builds on. */
  buildsOn: string;
  features: string[];
  isOpen: boolean;
  onToggle: () => void;
};

// One higher package on the "Go further" side: a disclosure that opens to show
// what the package adds. It states what the package adds and nothing about what
// the publisher lacks.
const HigherPackage = ({ info, buildsOn, features, isOpen, onToggle }: HigherPackageProps) => {
  const { t } = useTypedTranslation({ namespace: NAMESPACES.enum.package });
  const buttonId = useId();
  const regionId = useId();

  return (
    <div
      className="overflow-hidden rounded-lg border"
      style={{
        borderColor: isOpen ? info.border : 'var(--color-nav-border)',
        backgroundColor: isOpen ? info.tint : 'var(--white)',
      }}
    >
      <h3>
        <ButtonBase
          id={buttonId}
          aria-expanded={isOpen}
          aria-controls={isOpen ? regionId : undefined}
          onClick={onToggle}
          className="flex min-h-13 w-full items-center justify-start gap-3 px-3 py-2 text-left"
          sx={FOCUS_RING}
        >
          <span className="flex h-9 w-10 shrink-0 items-center justify-center">
            <Image
              src={info.mark.src}
              alt=""
              width={info.mark.width}
              height={info.mark.height}
              className="h-full w-full object-contain"
            />
          </span>
          <span className="flex min-w-0 flex-1 flex-col gap-px">
            <span className={PACKAGE_NAME}>{info.name}</span>
            <span className={PACKAGE_LABEL}>{t(`${info.key}.label`)}</span>
          </span>
          <ExpandMoreRoundedIcon
            color="primary"
            className={`h-5 w-5 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : 'rotate-0'}`}
          />
        </ButtonBase>
      </h3>

      {isOpen && (
        <div id={regionId} role="region" aria-labelledby={buttonId} className="flex flex-col gap-2.5 px-4 pt-1 pb-4">
          <p className="font-semibold">{t('everythingInPlus', { name: buildsOn })}</p>
          <FeatureList items={features} marker="plus" />
          <a
            href={info.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`${TEXT_LINK} self-start`}
            onClick={() => trackEvent(PACKAGE_EVENT_CATEGORY, 'package_page_click', info.key)}
          >
            {t('moreAbout', { name: info.shortName })}
            <NewTabHint />
          </a>
        </div>
      )}
    </div>
  );
};

type PanelContentProps = {
  info: PackageInfo;
  expandedPackage?: PackageKey;
  onClose: () => void;
};

// Mounted only while the panel is open, so every opening starts from the same
// state: one higher package is shown open. It is the next package up, unless
// the opening asks for another one that is above the publisher's own.
const PanelContent = ({ info, expandedPackage, onClose }: PanelContentProps) => {
  const { t } = useTypedTranslation({ namespace: NAMESPACES.enum.package });

  const higherPackages = getHigherPackages(info);
  const previousPackage = getPreviousPackage(info);
  const isTopPackage = higherPackages.length === 0;

  const [expandedKey, setExpandedKey] = useState<PackageKey | null>(
    () => (higherPackages.find((entry) => entry.key === expandedPackage) ?? higherPackages.at(0))?.key ?? null,
  );

  const featuresOf = (entry: PackageInfo) =>
    Array.from({ length: entry.featureCount }, (_, index) => t(`${entry.key}.features.${index}`));

  const handleToggle = (key: PackageKey) => {
    if (expandedKey !== key) trackEvent(PACKAGE_EVENT_CATEGORY, 'package_expand', key);

    setExpandedKey((current) => (current === key ? null : key));
  };

  return (
    <div className="@container flex min-h-0 flex-col text-xs leading-[1.4] tracking-(--default-letter-spacing) text-(--color-typography) xl:text-sm">
      {/* When the panel is taller than the window, this part scrolls and the footer below it stays in view. */}
      <div className="relative min-h-0 overflow-y-auto">
        <IconButton aria-label={t('close')} onClick={onClose} className="absolute top-2.5 right-4 z-10">
          <CloseRoundedIcon className="h-5 w-5" />
        </IconButton>

        <div className={`grid grid-cols-1 ${isTopPackage ? '' : '@[40rem]:grid-cols-[1fr_1.2fr]'}`}>
          <section className="flex min-w-0 flex-col">
            <div className="flex flex-col gap-2.5 px-6 py-5" style={{ backgroundColor: info.tint }}>
              <p className={SECTION_LABEL}>{t('yourPackage')}</p>
              <Image
                src={info.lockup.src}
                alt={info.name}
                width={info.lockup.width}
                height={info.lockup.height}
                className="h-16 w-auto self-start xl:h-22"
              />
            </div>

            <div className="flex flex-col gap-4 px-6 pt-5 pb-6">
              <div className="flex flex-col gap-1">
                <h2 className="text-sm leading-normal font-semibold xl:text-base">{t(`${info.key}.label`)}</h2>
                <p className="leading-normal text-(--color-blue)">{t(`${info.key}.description`)}</p>
              </div>

              <div className="flex flex-col gap-2">
                <h3 className="font-semibold">{t('whatsIncluded')}</h3>
                <FeatureList
                  items={[...(previousPackage ? [t(`${info.key}.inherits`)] : []), ...featuresOf(info)]}
                  marker="check"
                />
              </div>
            </div>
          </section>

          {!isTopPackage && (
            <section className="flex min-w-0 flex-col gap-2.5 border-t border-(--color-nav-border) bg-(--color-background)/50 px-6 pt-3 pb-6 @[40rem]:border-t-0 @[40rem]:border-l">
              <h2 className={`${SECTION_LABEL} flex min-h-8 items-center pr-8`}>{t('goFurther')}</h2>

              {higherPackages.map((entry) => (
                <HigherPackage
                  key={entry.key}
                  info={entry}
                  buildsOn={getPreviousPackage(entry)?.shortName ?? ''}
                  features={featuresOf(entry)}
                  isOpen={expandedKey === entry.key}
                  onToggle={() => handleToggle(entry.key)}
                />
              ))}
            </section>
          )}
        </div>
      </div>

      {isTopPackage ? (
        // The highest package has nothing above it, so there is no upgrade
        // prompt: the footer points to bespoke services instead.
        <p className="shrink-0 border-t border-(--color-nav-border) bg-(--color-background)/50 px-6 py-4 leading-normal">
          {t('topPackageLead')}{' '}
          <a
            href={THOTH_BESPOKE_SERVICES_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={TEXT_LINK}
            onClick={() => trackEvent(PACKAGE_EVENT_CATEGORY, 'bespoke_click', info.key)}
          >
            {t('bespokeServices')}
            <NewTabHint />
          </a>{' '}
          {t('topPackageContact')}{' '}
          <a
            href={`mailto:${THOTH_CONTACT_EMAIL}`}
            className={TEXT_LINK}
            onClick={() => trackEvent(PACKAGE_EVENT_CATEGORY, 'contact_click', info.key)}
          >
            {THOTH_CONTACT_EMAIL}
          </a>
        </p>
      ) : (
        <div className="flex shrink-0 flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-(--color-nav-border) px-6 py-4">
          <p className="leading-normal">
            {t('upgradeContact')}{' '}
            <a
              href={`mailto:${THOTH_CONTACT_EMAIL}`}
              className={TEXT_LINK}
              onClick={() => trackEvent(PACKAGE_EVENT_CATEGORY, 'contact_click', info.key)}
            >
              {THOTH_CONTACT_EMAIL}
            </a>
          </p>
          <Button
            variant="contained"
            href={THOTH_PRICING_URL}
            target="_blank"
            rel="noopener noreferrer"
            endIcon={<OpenInNewRoundedIcon />}
            // Stays on the right when a long translation wraps it onto its own line.
            className="ml-auto"
            onClick={() => trackEvent(PACKAGE_EVENT_CATEGORY, 'pricing_click', info.key)}
          >
            {t('pricing')}
            <NewTabHint />
          </Button>
        </div>
      )}
    </div>
  );
};

type PublisherPackagePanelProps = {
  info: PackageInfo;
  /** The menu control the panel opens beside; `null` while the panel is closed. */
  anchorEl: HTMLElement | null;
  /**
   * A higher package to show open at this opening. It is used only when it is above the publisher's own package;
   * otherwise the next package up is shown open, as it is when the panel is opened from the menu.
   */
  expandedPackage?: PackageKey;
  onClose: () => void;
};

// APP-PKG-MENU-01 (thoth-app#346): the panel that explains the publisher's
// package and what each higher package adds.
//
// It is general package information and not a statement of this publisher's
// own settings. The labels and the feature lists were taken from the package
// cards on thoth.pub, and the descriptions are shorter versions of theirs; a
// change to the website does not reach the app by itself. Oasis differs, by
// decisions on thoth-app#346: its label, "Metadata package", was chosen there
// and was not taken from its card, and the word "free" was left out of its
// description. The panel shows no prices and nothing as locked, and it gates
// nothing: what a user can do is decided by the Thoth API.
//
// The panel is a modal dialog beside the menu. Focus moves into it when it
// opens and returns, when it closes, to the control that opened it: the menu
// control, or a control elsewhere in the app that asked for the panel
// (APP-PKG-MENU-02, thoth-app#352). Escape and a click outside both close it.
const PublisherPackagePanel = ({ info, anchorEl, expandedPackage, onClose }: PublisherPackagePanelProps) => {
  const { t } = useTypedTranslation({ namespace: NAMESPACES.enum.package });
  const isTopPackage = getHigherPackages(info).length === 0;

  return (
    <Popover
      open={anchorEl !== null}
      anchorEl={anchorEl}
      onClose={onClose}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      transformOrigin={{ vertical: 'bottom', horizontal: -PANEL_OFFSET }}
      slotProps={{
        paper: {
          role: 'dialog',
          'aria-modal': true,
          'aria-label': `${t('yourPackage')}: ${info.name}`,
          className: `flex flex-col overflow-hidden rounded-xl border border-(--color-nav-border) ${
            isTopPackage ? 'w-[min(27.5rem,calc(100vw-2rem))]' : 'w-[min(50rem,calc(100vw-2rem))]'
          }`,
        },
      }}
    >
      <PanelContent info={info} expandedPackage={expandedPackage} onClose={onClose} />
    </Popover>
  );
};

export default PublisherPackagePanel;
