'use client';

import type { SvgIconComponent } from '@mui/icons-material';
import ArrowBackIosNewRoundedIcon from '@mui/icons-material/ArrowBackIosNewRounded';
import ArrowDropDownRoundedIcon from '@mui/icons-material/ArrowDropDownRounded';
import ArrowForwardIosRoundedIcon from '@mui/icons-material/ArrowForwardIosRounded';
import { motion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import { Activity, type ReactNode, useState } from 'react';

import { useUser } from '@/src/entities/user';
import { ADMIN_PAGES, PAGES, ROUTES } from '@/src/shared/constants';
import useTypedTranslation from '@/src/shared/hooks/useTypedTranslation';
import { NAMESPACES } from '@/src/shared/i18n/model/i18n.types';
import { useUIContext } from '@/src/shared/store';
import { IconButton, Paper, TranslatedContent, Typography } from '@/src/shared/ui';

import { SignOutButton } from '../../auth';
import ContentLanguage from '../../i18n/ContentLanguage';
import { ChangeActivePublisher } from '../../publisher';
import PublisherOperatingContext from '../../publisher/ui/PublisherOperatingContext/PublisherOperatingContext';
import PublisherPackage from '../../publisher/ui/PublisherPackage/PublisherPackage';

type NavigationGroupProps = {
  label: string;
  hasVisibleHeading?: boolean;
  pages: { name: string; href: string; icon: SvgIconComponent; isNew?: boolean }[];
  isExpanded: boolean;
  children?: ReactNode;
};

// APP-SHELL-SU-01: one labelled application-shell navigation group.
//
// The group's accessible name is carried by the navigation landmark itself, so
// the grouping survives in every state without depending on visual styling.
// Collapsed, no heading is rendered at all, so the compact shell shows no
// clipped or empty label block.
//
// APP-SHELL-SU-02 makes the *visible* heading independent of that accessible
// name. A group can therefore stay a distinct, named landmark while showing no
// section heading at all - which is what the publisher-context group now does,
// after CTO review found its heading redundant above the publisher switcher it
// already sits under. Groups that do want a heading keep one by default.
//
// The destinations, their routes, ordering and semantics are exactly the
// collections passed in - this component groups presentation only and decides
// nothing about which pages exist or who may reach them.
//
// APP-PKG-MENU-01 makes the group the one part of the shell that gives way on a
// short window, while the logo above it and the account area below it keep
// their height. A hidden publisher selector goes first: its empty place shrinks
// to nothing before anything else moves (the classes that do it are the
// selector's own, in `ChangeActivePublisher`). Then the list of destinations
// scrolls inside its own border. The list has no minimum height. On a window
// too short for the fixed parts alone it shrinks to nothing, and below that the
// bottom of the menu is cut off.
//
// A list that scrolls says so in the expanded menu, with a thin scrollbar in
// the colour of its border. The browser draws it only while the list is taller
// than its place. The collapsed menu is too narrow for a scrollbar and keeps
// the app's hidden one.
const EXPANDED_LIST_SCROLLBAR = '[scrollbar-color:var(--color-nav-border)_transparent] [scrollbar-width:thin]';
const COLLAPSED_LIST_SCROLLBAR = 'scrollbar-hidden';

const NavigationGroup = ({ label, hasVisibleHeading = true, pages, isExpanded, children }: NavigationGroupProps) => (
  <div className="flex min-h-0 flex-col gap-3">
    {isExpanded && hasVisibleHeading && (
      <Typography color="primary" component="h2" variant="body2" className="px-1 font-semibold tracking-wide uppercase">
        {label}
      </Typography>
    )}

    {children}

    <nav aria-label={label} className="flex min-h-0 flex-col">
      <ul
        className={`flex min-h-0 flex-col overflow-y-auto rounded-(--border-nav-radius) border border-(--color-nav-border) ${isExpanded ? EXPANDED_LIST_SCROLLBAR : COLLAPSED_LIST_SCROLLBAR}`}
      >
        {pages.map(({ name, href, icon: Icon, isNew }) => (
          <li key={href} className={`py-2 duration-300 hover:bg-(--color-hover) ${isExpanded ? 'px-4' : 'px-1.5'}`}>
            <Link href={href} className="flex shrink-0 items-center gap-2">
              <Icon color="primary" className={`${!isExpanded && 'm-auto'}`} />
              {isExpanded && (
                <Typography
                  color="primary"
                  component="span"
                  className="capitalize opacity-100 transition-opacity duration-300"
                >
                  <TranslatedContent content={name} namespace={NAMESPACES.enum.navigation} />
                </Typography>
              )}
              {isExpanded && isNew && (
                <Typography
                  color="primary"
                  component="span"
                  variant="caption"
                  className="rounded-full border border-current px-1.5 font-semibold tracking-wide uppercase"
                >
                  <TranslatedContent content="new" namespace={NAMESPACES.enum.navigation} />
                </Typography>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  </div>
);

type NavigationProps = {
  mode?: 'publisher' | 'admin';
};

// APP-ADM-01 (ADR-0010): one shell component, two explicit application modes.
//
// ADR-0010 separates the global Admin console from the ordinary publisher
// workspace. Rather than duplicate the shell, `mode` selects which application
// the user is in: Admin shows only Admin destinations and never an
// active-publisher control; the publisher workspace shows only publisher
// destinations and never an Admin one. There is no combined navigation, and the
// publisher application is not duplicated under `/admin/publishers/:id/...`.
const Navigation = ({ mode = 'publisher' }: NavigationProps) => {
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const { user, isAuthoritative } = useUser();
  const { isExpanded, updateIsExpanded } = useUIContext();
  const { t } = useTypedTranslation({ namespace: NAMESPACES.enum.navigation });

  const handleUserMenuOpen = () => {
    setIsUserMenuOpen((prev) => !prev);
  };

  const isAdminMode = mode === 'admin';

  // Which publisher treatment the workspace shows. An authoritative superuser
  // operates a deliberately-entered publisher context and therefore gets the
  // persistent indicator and Return to Admin action; everyone else - including a
  // claimed superuser whose identity is not yet authoritative - keeps the
  // existing active-publisher selector and its unchanged semantics.
  //
  // Presentation only: the backend remains the authorization boundary, and the
  // selector's own hook independently refuses to initialise an ordinary
  // publisher selection for an authoritative superuser.
  const isStaffOperator = isAuthoritative && user.isSuperuser;

  return (
    <Paper
      component="aside"
      elevation={3}
      className="sticky top-2 max-h-[calc(100dvh-2rem)] shrink-0 rounded-(--border-nav-radius) border border-(--color-nav-border) bg-(--color-nav-background) p-3 lg:top-3"
    >
      <motion.div
        initial={false}
        animate={{ width: isExpanded ? '15rem' : '2.5rem' }}
        className="flex h-full max-w-60 flex-col gap-4 overflow-hidden duration-300"
      >
        <div className={`flex shrink-0 items-center justify-between gap-4 ${isExpanded ? 'flex-row' : 'flex-col'}`}>
          {/* The shell home action stays inside the current application. */}
          <Link className="cursor-pointer" href={isAdminMode ? ROUTES.ADMIN : ROUTES.DASHBOARD}>
            <Activity mode={isExpanded ? 'visible' : 'hidden'}>
              <Image
                src="/logo.png"
                alt="Thoth Open Metadata logo"
                className="animate-fade-in block min-h-[97px] min-w-[170px] shrink-0"
                width={170}
                height={97}
                priority
                fetchPriority="high"
              />
            </Activity>

            <Activity mode={isExpanded ? 'hidden' : 'visible'}>
              <Image
                src="/logo_small.png"
                alt="Thoth Open Metadata logo"
                className="animate-fade-in block min-h-[42px] min-w-[40px] shrink-0"
                width={40}
                height={42}
                priority
                fetchPriority="high"
              />
            </Activity>
          </Link>
          <IconButton onClick={updateIsExpanded} className={`${isExpanded && 'self-start'}`}>
            {!isExpanded ? <ArrowForwardIosRoundedIcon /> : <ArrowBackIosNewRoundedIcon />}
          </IconButton>
        </div>

        {isAdminMode ? (
          /* Admin: the global staff console. No publisher destinations and no
             active-publisher control of any kind appear here - entering a
             publisher is an explicit action taken from the publisher directory,
             never a side effect of the shell. */
          <NavigationGroup label={t('admin')} pages={ADMIN_PAGES} isExpanded={isExpanded} />
        ) : (
          /* Publisher workspace: the destinations that operate against the
             current publisher, preceded by whichever publisher treatment fits
             the viewer.

             APP-SHELL-SU-02 drops the visible heading here only. The landmark
             keeps its accessible name, so the group remains distinct to
             assistive technology while the expanded shell reads as the publisher
             treatment and the destinations that follow from it. */
          <NavigationGroup
            label={t('publisherContext')}
            hasVisibleHeading={false}
            pages={PAGES}
            isExpanded={isExpanded}
          >
            {isStaffOperator ? <PublisherOperatingContext /> : <ChangeActivePublisher isHidden={!isExpanded} />}
          </NavigationGroup>
        )}

        {isExpanded && (
          /* APP-PKG-MENU-01: the account box. In the publisher workspace the
             active publisher's package sits on top of the user's name, inside
             the same border, which is highlighted while the package panel is
             open. Admin has no publisher, so it shows no package. */
          <div className="mt-auto flex shrink-0 flex-col rounded-(--border-nav-radius) border border-(--color-nav-border) has-[[data-package-panel=open]]:border-(--color-primary)">
            {!isAdminMode && <PublisherPackage />}

            <div className="flex gap-2 px-4 py-2">
              <div
                className={`flex max-w-full flex-1 flex-col gap-1 transition-opacity duration-300 ${isExpanded ? 'opacity-100' : 'opacity-0'}`}
              >
                <div className="flex items-center justify-between gap-1">
                  <Typography color="primary" component="span" className="max-w-[85%] truncate font-semibold">
                    {user.firstName} {user.lastName}
                  </Typography>
                  <IconButton className="shrink-0 p-0" onClick={handleUserMenuOpen}>
                    <ArrowDropDownRoundedIcon className={isUserMenuOpen ? 'rotate-180' : 'rotate-0'} />
                  </IconButton>
                </div>

                {/* The line keeps its height while there is no email to show: the
                    app has no user for a moment whenever the access token is
                    renewed, and a box that changed height then would make the
                    list above it hop on a short window. */}
                <Typography
                  color="primary"
                  component="span"
                  variant="body2"
                  className="min-h-[1lh] overflow-hidden text-ellipsis"
                >
                  {user.email}
                </Typography>
                {isUserMenuOpen && <ContentLanguage />}
              </div>
            </div>
          </div>
        )}

        <div className={`flex shrink-0 flex-col items-center gap-4 ${!isExpanded ? 'mt-auto' : ''}`}>
          {/* Collapsed, the account box is hidden, so the package is its icon
              alone, above the sign-out action. */}
          {!isExpanded && !isAdminMode && <PublisherPackage isCompact />}
          <SignOutButton />
        </div>
      </motion.div>
    </Paper>
  );
};

export default Navigation;
