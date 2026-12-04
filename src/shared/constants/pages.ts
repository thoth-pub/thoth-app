import type { SvgIconComponent } from '@mui/icons-material';
import BusinessRoundedIcon from '@mui/icons-material/BusinessRounded';
import Filter1Icon from '@mui/icons-material/Filter1';
import HomeRoundedIcon from '@mui/icons-material/HomeRounded';
import InsightsRoundedIcon from '@mui/icons-material/InsightsRounded';
import LibraryBooksRoundedIcon from '@mui/icons-material/LibraryBooksRounded';
import MenuBookRoundedIcon from '@mui/icons-material/MenuBookRounded';
import PeopleAltRoundedIcon from '@mui/icons-material/PeopleAltRounded';
import PermIdentityRoundedIcon from '@mui/icons-material/PermIdentityRounded';

import { IS_METRICS_PAGE_ENABLED } from './featureSwitches';
import { ROUTES } from './routes';

type PageEntry = { name: string; href: string; icon: SvgIconComponent; isNew?: boolean };

const METRICS_PAGE: PageEntry = {
  name: 'metrics',
  href: ROUTES.METRICS,
  icon: InsightsRoundedIcon,
  isNew: true,
};

export const PAGES: PageEntry[] = [
  {
    name: 'dashboard',
    href: ROUTES.DASHBOARD,
    icon: HomeRoundedIcon,
  },
  {
    name: 'books',
    href: ROUTES.WORKS,
    icon: MenuBookRoundedIcon,
  },
  {
    name: 'series',
    href: ROUTES.SERIES,
    icon: LibraryBooksRoundedIcon,
  },
  {
    name: 'sets',
    href: ROUTES.BOOKS_SETS,
    icon: Filter1Icon,
  },
  {
    name: 'publisher',
    href: ROUTES.PUBLISHER,
    icon: PermIdentityRoundedIcon,
  },
  // APP-METRICS-HOLD-01 (thoth-app#350): Metrics is a destination only while
  // its page is switched on.
  ...(IS_METRICS_PAGE_ENABLED ? [METRICS_PAGE] : []),
];

// APP-ADM-01 (ADR-0010): the destinations of the global Admin shell.
//
// These are reached only through the `/admin` namespace, which the Admin access
// gate protects, so they are no longer mixed into the publisher workspace's own
// navigation. This slice deliberately ships only the Admin home and the existing
// publisher directory: no activity, attention or reports entry is added, because
// no authoritative operational read model exists yet.
export const ADMIN_PAGES = [
  {
    name: 'adminHome',
    href: ROUTES.ADMIN,
    icon: HomeRoundedIcon,
  },
  {
    name: 'publishers',
    href: ROUTES.PUBLISHERS,
    icon: BusinessRoundedIcon,
  },
  {
    name: 'contributors',
    href: ROUTES.CONTRIBUTORS,
    icon: PeopleAltRoundedIcon,
  },
];
