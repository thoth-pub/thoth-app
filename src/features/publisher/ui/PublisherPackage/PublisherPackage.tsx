'use client';

import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';
import { ButtonBase, Skeleton, Tooltip } from '@mui/material';
import Image from 'next/image';
import { type MouseEvent, useState } from 'react';

import usePublisherServiceConfiguration from '@/src/entities/publisher/api/hooks/usePublisherServiceConfiguration';
import usePublisherStateMachine from '@/src/entities/publisher/store/hooks/usePublisherStateMachine';
import { trackEvent } from '@/src/shared/analytics';
import useTypedTranslation from '@/src/shared/hooks/useTypedTranslation';
import { NAMESPACES } from '@/src/shared/i18n/model/i18n.types';

import { getPackageInfo, type PackageInfo } from './packages';
import PublisherPackagePanel, { PACKAGE_EVENT_CATEGORY } from './PublisherPackagePanel';

type PackageControlProps = {
  info: PackageInfo;
  isCompact: boolean;
};

// The menu control for a package that is known, and the panel it opens.
//
// Whether the panel is open is this component's own state, and
// `PublisherPackage` renders it only while a package is known. When the control
// leaves the menu, that state goes with it, so the panel opens on a click and
// at no other time.
const PackageControl = ({ info, isCompact }: PackageControlProps) => {
  const { t } = useTypedTranslation({ namespace: NAMESPACES.enum.package });

  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  const label = t(`${info.key}.label`);
  const hint = t('seeWhatsIncluded');
  const isOpen = anchorEl !== null;

  const controlProps = {
    'aria-haspopup': 'dialog',
    'aria-expanded': isOpen,
    'aria-label': `${info.name}, ${label}. ${hint}`,
    // Read by the account box in the menu, which highlights its border while
    // the panel is open.
    'data-package-panel': isOpen ? 'open' : 'closed',
    onClick: (event: MouseEvent<HTMLElement>) => {
      trackEvent(PACKAGE_EVENT_CATEGORY, 'panel_open', info.key);
      setAnchorEl(event.currentTarget);
    },
    sx: {
      backgroundColor: info.tint,
      '&:hover': { backgroundColor: info.tintHover },
      // Inset, because both menu states clip what overflows them.
      '&.Mui-focusVisible': { outline: '2px solid var(--color-primary)', outlineOffset: '-2px' },
    },
  } as const;

  const mark = (
    <Image
      src={info.mark.src}
      alt=""
      width={info.mark.width}
      height={info.mark.height}
      className="h-full w-full object-contain"
    />
  );

  return (
    <>
      {isCompact ? (
        <Tooltip
          placement="right"
          title={
            <span className="flex flex-col gap-0.5">
              <span className="font-economica text-base leading-[1.1] font-bold text-(--color-typography) uppercase xl:text-xl">
                {info.name}
              </span>
              <span className="text-[0.65rem] leading-[1.3] text-(--color-blue) xl:text-[0.8125rem]">{label}</span>
              <span className="mt-1 text-[0.65rem] leading-[1.3] font-semibold text-(--color-primary) xl:text-[0.8125rem]">
                {hint}
              </span>
            </span>
          }
        >
          <ButtonBase
            {...controlProps}
            className="h-10 w-10 shrink-0 rounded-(--border-nav-radius) border border-(--color-nav-border) p-1 aria-expanded:border-(--color-primary)"
          >
            {mark}
          </ButtonBase>
        </Tooltip>
      ) : (
        <ButtonBase
          {...controlProps}
          className="flex min-h-13 w-full items-center justify-start gap-2 rounded-t-[calc(var(--border-nav-radius)-1px)] border-b border-(--color-nav-border) py-1.5 pr-2.5 pl-3.5 text-left text-(--color-typography)"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center">{mark}</span>
          <span className="flex min-w-0 flex-1 flex-col gap-px">
            <span className="font-economica text-base leading-[1.1] font-bold tracking-(--default-letter-spacing) uppercase xl:text-xl">
              {info.name}
            </span>
            <span className="text-[0.65rem] leading-[1.3] tracking-(--default-letter-spacing) text-(--color-blue) xl:text-[0.8125rem]">
              {label}
            </span>
          </span>
          <ChevronRightRoundedIcon color="primary" className="h-[1.125rem] w-[1.125rem] shrink-0" />
        </ButtonBase>
      )}

      <PublisherPackagePanel info={info} anchorEl={anchorEl} onClose={() => setAnchorEl(null)} />
    </>
  );
};

type PublisherPackageProps = {
  /** The collapsed menu shows the package as its icon alone. */
  isCompact?: boolean;
};

// APP-PKG-MENU-01 (thoth-app#346): the active publisher's Thoth package in the
// application menu.
//
// Expanded, it is the tinted band on top of the account box; collapsed, the
// package icon alone. Either one opens the package panel.
//
// Display only. The package is read from the publisher's service configuration
// and shown: nothing here derives a capability from it or gates anything, and
// the backend remains the authorization boundary. The same code path serves an
// ordinary publisher user and Thoth staff working in a publisher, because both
// have an active publisher.
//
// A failed read never shows a package. While the configuration loads, a
// placeholder holds the place; if the read fails, returns nothing, or returns a
// package this build does not know, nothing is rendered at all.
const PublisherPackage = ({ isCompact = false }: PublisherPackageProps) => {
  const { activePublisher } = usePublisherStateMachine();
  const publisherId = activePublisher?.id ?? '';

  const { serviceConfiguration, isLoading, error } = usePublisherServiceConfiguration(publisherId);

  if (!activePublisher) return null;

  if (isLoading) {
    return isCompact ? (
      <Skeleton variant="rounded" width={40} height={40} className="shrink-0" />
    ) : (
      <Skeleton variant="rectangular" height={52} className="rounded-t-[calc(var(--border-nav-radius)-1px)]" />
    );
  }

  const info = error ? undefined : getPackageInfo(serviceConfiguration?.subscriptionPackage);

  if (!info) return null;

  // Keyed, so a panel that is open closes when the publisher or its package
  // changes instead of carrying on with another package's content.
  return <PackageControl key={`${publisherId}:${info.key}`} info={info} isCompact={isCompact} />;
};

export default PublisherPackage;
