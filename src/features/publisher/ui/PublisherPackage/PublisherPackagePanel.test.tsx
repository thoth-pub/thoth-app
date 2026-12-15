import { ThemeProvider } from '@mui/material';
import { type BoundFunctions, cleanup, type queries, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createInstance } from 'i18next';
import { useState } from 'react';
import { I18nextProvider } from 'react-i18next';
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';

import { ThothPackage } from '@/gql/graphql';
import packageEn from '@/src/shared/i18n/locales/en/package.json';
import { theme } from '@/src/shared/theme';

const trackEventMock = vi.fn();

vi.mock('@/src/shared/analytics', () => ({
  trackEvent: (...args: unknown[]) => trackEventMock(...args),
}));
vi.mock('next/image', () => ({
  // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
  default: (props: Record<string, unknown>) => <img {...(props as object)} />,
}));

import { getPackageInfo, type PackageInfo, type PackageKey } from './packages';
import PublisherPackagePanel from './PublisherPackagePanel';

/** The app's English copy, so what is asserted is what a publisher reads. */
const i18n = createInstance();

beforeAll(() =>
  i18n.init({
    lng: 'en',
    fallbackLng: 'en',
    ns: ['package'],
    defaultNS: 'package',
    resources: { en: { package: packageEn } },
    interpolation: { escapeValue: false },
    initAsync: false,
  }),
);

// The name of a link that carries the visually hidden new-tab hint. jsdom has no
// layout, so the testing library joins the hint to the link text without the
// space a browser puts between them: either form is accepted.
const opensInNewTab = (text: string) => new RegExp(`^${text} ?\\(opens in a new tab\\)$`);

const infoFor = (code: ThothPackage): PackageInfo => {
  const info = getPackageInfo(code);

  if (!info) throw new Error(`No display entry for ${code}`);

  return info;
};

type HarnessProps = {
  info: PackageInfo;
  isOpen?: boolean;
  expandedPackage?: PackageKey;
  onClose?: () => void;
};

const ignoreClose = () => {};

// The panel opens beside a control in the menu; a plain button stands in for it.
const Harness = ({ info, isOpen = true, expandedPackage, onClose = ignoreClose }: HarnessProps) => {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  return (
    <I18nextProvider i18n={i18n}>
      <ThemeProvider theme={theme}>
        <button type="button" ref={setAnchorEl}>
          menu control
        </button>
        <PublisherPackagePanel
          info={info}
          anchorEl={isOpen ? anchorEl : null}
          expandedPackage={expandedPackage}
          onClose={onClose}
        />
      </ThemeProvider>
    </I18nextProvider>
  );
};

const openPanel = async (code: ThothPackage, onClose?: () => void, expandedPackage?: PackageKey) => {
  render(<Harness info={infoFor(code)} expandedPackage={expandedPackage} onClose={onClose} />);

  return within(await screen.findByRole('dialog'));
};

const itemsOf = (list: HTMLElement) =>
  within(list)
    .getAllByRole('listitem')
    .map((item) => item.textContent);

/** The names of the packages listed under "Go further", in order. */
const higherPackageNames = (panel: BoundFunctions<typeof queries>) =>
  panel
    .queryAllByRole('button', { name: /^Thoth / })
    .map((button) => /^Thoth [A-Z][a-z]+/.exec(button.textContent ?? '')?.[0]);

// jsdom does not navigate, and says so loudly when a link is followed.
const stopNavigation = (event: MouseEvent) => {
  if (event.target instanceof Element && event.target.closest('a')) event.preventDefault();
};

beforeEach(() => {
  vi.clearAllMocks();
  document.addEventListener('click', stopNavigation);
});

afterEach(() => {
  document.removeEventListener('click', stopNavigation);
  cleanup();
});

describe('PublisherPackagePanel', () => {
  it('renders nothing while it is closed', () => {
    render(<Harness info={infoFor(ThothPackage.Oasis)} isOpen={false} />);

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.queryByText('Your package')).not.toBeInTheDocument();
  });

  describe('the publisher’s own package', () => {
    it('is named in the dialog, in the logo and in a heading', async () => {
      const panel = await openPanel(ThothPackage.Oasis);

      expect(screen.getByRole('dialog', { name: 'Your package: Thoth Oasis' })).toHaveAttribute('aria-modal', 'true');
      expect(panel.getByText('Your package')).toBeInTheDocument();
      expect(panel.getByRole('img', { name: 'Thoth Oasis' })).toHaveAttribute('src', '/package-logos/oasis-lockup.png');
      expect(panel.getByRole('heading', { level: 2, name: 'Metadata package' })).toBeInTheDocument();
      expect(panel.getByText(packageEn.oasis.description)).toBeInTheDocument();
    });

    it.each([
      [ThothPackage.Oasis, 'Metadata package', packageEn.oasis.features],
      [ThothPackage.Obelisk, 'Distribution package', ['Everything in Oasis', ...packageEn.obelisk.features]],
      [ThothPackage.Sphinx, 'Insights package', ['Everything in Oasis and Obelisk', ...packageEn.sphinx.features]],
      [
        ThothPackage.Pyramid,
        'All-in-one package',
        ['Everything in Oasis, Obelisk, and Sphinx', ...packageEn.pyramid.features],
      ],
    ] as const)('lists what %s includes, starting from what it builds on', async (code, label, included) => {
      const panel = await openPanel(code);

      expect(panel.getByRole('heading', { level: 2, name: label })).toBeInTheDocument();
      expect(panel.getByRole('heading', { level: 3, name: "What's included" })).toBeInTheDocument();
      // The first list in the panel is the publisher's own package.
      expect(itemsOf(panel.getAllByRole('list')[0])).toEqual(included);
    });
  });

  describe('the packages above it', () => {
    it.each([
      [ThothPackage.Oasis, ['Thoth Obelisk', 'Thoth Sphinx', 'Thoth Pyramid']],
      [ThothPackage.Obelisk, ['Thoth Sphinx', 'Thoth Pyramid']],
      [ThothPackage.Sphinx, ['Thoth Pyramid']],
    ] as const)('lists only the packages above %s, lowest first', async (code, higher) => {
      const panel = await openPanel(code);

      expect(panel.getByRole('heading', { level: 2, name: 'Go further' })).toBeInTheDocument();
      expect(higherPackageNames(panel)).toEqual(higher);
    });

    // Each package's name is written beside its icon, so the icon adds nothing
    // to the name of the control it sits in.
    it('treats the icons of the higher packages as decoration', async () => {
      const panel = await openPanel(ThothPackage.Oasis);

      const disclosures = panel.getAllByRole('button', { name: /^Thoth / });

      expect(disclosures).toHaveLength(3);

      for (const disclosure of disclosures) {
        expect(disclosure.querySelector('img')).toHaveAttribute('alt', '');
      }
    });

    it.each([
      [ThothPackage.Oasis, 'Obelisk', 'Oasis', packageEn.obelisk.features],
      [ThothPackage.Obelisk, 'Sphinx', 'Obelisk', packageEn.sphinx.features],
      [ThothPackage.Sphinx, 'Pyramid', 'Sphinx', packageEn.pyramid.features],
    ] as const)('opens on the next package up from %s and what it adds', async (code, next, current, features) => {
      const panel = await openPanel(code);

      const disclosure = panel.getByRole('button', { name: new RegExp(`^Thoth ${next}`) });
      const region = panel.getByRole('region', { name: new RegExp(`^Thoth ${next}`) });

      expect(disclosure).toHaveAttribute('aria-expanded', 'true');
      expect(disclosure).toHaveAttribute('aria-controls', region.id);
      expect(within(region).getByText(`Everything in ${current}, plus:`)).toBeInTheDocument();
      expect(itemsOf(within(region).getByRole('list'))).toEqual(features);
      // Only one package is open at a time, so only one region exists.
      expect(panel.getAllByRole('region')).toHaveLength(1);

      const link = within(region).getByRole('link', { name: opensInNewTab(`More about ${next}`) });

      expect(link).toHaveAttribute('href', `https://thoth.pub/packages/${next.toLowerCase()}`);
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    });

    // APP-PKG-MENU-02 (thoth-app#352): an opening can ask for a higher package
    // other than the next one up, as the button of the Metrics page does.
    it.each([
      [ThothPackage.Oasis, 'sphinx', 'Sphinx', 'Obelisk', packageEn.sphinx.features],
      [ThothPackage.Oasis, 'pyramid', 'Pyramid', 'Sphinx', packageEn.pyramid.features],
      [ThothPackage.Oasis, 'obelisk', 'Obelisk', 'Oasis', packageEn.obelisk.features],
      [ThothPackage.Obelisk, 'pyramid', 'Pyramid', 'Sphinx', packageEn.pyramid.features],
    ] as const)(
      'opens %s on the higher package an opening asks for (%s)',
      async (code, asked, shown, buildsOn, features) => {
        const panel = await openPanel(code, undefined, asked);

        const region = panel.getByRole('region', { name: new RegExp(`^Thoth ${shown}`) });

        expect(panel.getByRole('button', { name: new RegExp(`^Thoth ${shown}`) })).toHaveAttribute(
          'aria-expanded',
          'true',
        );
        expect(within(region).getByText(`Everything in ${buildsOn}, plus:`)).toBeInTheDocument();
        expect(itemsOf(within(region).getByRole('list'))).toEqual(features);
        // Still one package open at a time: the next one up is closed.
        expect(panel.getAllByRole('region')).toHaveLength(1);
        // The publisher did not open it, so it is not reported as opened.
        expect(trackEventMock).not.toHaveBeenCalled();
      },
    );

    // What the publisher has is the panel's to know. A package that is not
    // above the publisher's own is not in the list, so nothing changes.
    it.each([
      [ThothPackage.Sphinx, 'sphinx', 'Pyramid'],
      [ThothPackage.Sphinx, 'oasis', 'Pyramid'],
      [ThothPackage.Obelisk, 'obelisk', 'Sphinx'],
      [ThothPackage.Obelisk, 'oasis', 'Sphinx'],
    ] as const)('opens %s on the next package up when an opening asks for %s', async (code, asked, next) => {
      const panel = await openPanel(code, undefined, asked);

      expect(panel.getByRole('button', { name: new RegExp(`^Thoth ${next}`) })).toHaveAttribute(
        'aria-expanded',
        'true',
      );
      expect(panel.getByRole('region', { name: new RegExp(`^Thoth ${next}`) })).toBeInTheDocument();
      expect(panel.getAllByRole('region')).toHaveLength(1);
    });

    it('lets the publisher open another package after an opening that asked for one', async () => {
      const user = userEvent.setup();
      const panel = await openPanel(ThothPackage.Oasis, undefined, 'sphinx');

      await user.click(panel.getByRole('button', { name: /^Thoth Pyramid/ }));

      expect(panel.getByRole('button', { name: /^Thoth Sphinx/ })).toHaveAttribute('aria-expanded', 'false');
      expect(panel.getByRole('button', { name: /^Thoth Pyramid/ })).toHaveAttribute('aria-expanded', 'true');
      expect(trackEventMock.mock.calls).toEqual([['Package', 'package_expand', 'pyramid']]);
    });

    it('opens one package at a time and reports each one opened', async () => {
      const user = userEvent.setup();
      const panel = await openPanel(ThothPackage.Oasis);

      const obelisk = panel.getByRole('button', { name: /^Thoth Obelisk/ });
      const sphinx = panel.getByRole('button', { name: /^Thoth Sphinx/ });
      const pyramid = panel.getByRole('button', { name: /^Thoth Pyramid/ });

      await user.click(sphinx);

      expect(obelisk).toHaveAttribute('aria-expanded', 'false');
      expect(obelisk).not.toHaveAttribute('aria-controls');
      expect(sphinx).toHaveAttribute('aria-expanded', 'true');
      expect(pyramid).toHaveAttribute('aria-expanded', 'false');
      expect(within(panel.getByRole('region')).getByText('Everything in Obelisk, plus:')).toBeInTheDocument();
      expect(trackEventMock).toHaveBeenLastCalledWith('Package', 'package_expand', 'sphinx');

      // Closing the open one leaves every package closed, and is not reported.
      await user.click(sphinx);

      expect(sphinx).toHaveAttribute('aria-expanded', 'false');
      expect(panel.queryByRole('region')).not.toBeInTheDocument();
      expect(trackEventMock).toHaveBeenCalledTimes(1);
    });

    it('can be worked from the keyboard', async () => {
      const user = userEvent.setup();
      const panel = await openPanel(ThothPackage.Oasis);

      const pyramid = panel.getByRole('button', { name: /^Thoth Pyramid/ });

      pyramid.focus();
      await user.keyboard('{Enter}');

      expect(pyramid).toHaveAttribute('aria-expanded', 'true');
      expect(within(panel.getByRole('region')).getByText('Everything in Sphinx, plus:')).toBeInTheDocument();
    });

    it('reports a visit to a package page under that package', async () => {
      const user = userEvent.setup();
      const panel = await openPanel(ThothPackage.Oasis);

      await user.click(panel.getByRole('link', { name: opensInNewTab('More about Obelisk') }));

      expect(trackEventMock).toHaveBeenCalledWith('Package', 'package_page_click', 'obelisk');
    });
  });

  describe('the upgrade prompt', () => {
    it.each([
      [ThothPackage.Oasis, 'oasis'],
      [ThothPackage.Obelisk, 'obelisk'],
      [ThothPackage.Sphinx, 'sphinx'],
    ] as const)('gives %s the contact address and a link to packages and pricing', async (code, key) => {
      const user = userEvent.setup();
      const panel = await openPanel(code);

      const contact = panel.getByRole('link', { name: 'info@thoth.pub' });
      const pricing = panel.getByRole('link', { name: opensInNewTab('See packages and pricing') });

      expect(panel.getByText(/^Ready to upgrade\? Contact us at/)).toBeInTheDocument();
      expect(contact).toHaveAttribute('href', 'mailto:info@thoth.pub');
      expect(pricing).toHaveAttribute('href', 'https://thoth.pub/pricing');
      expect(pricing).toHaveAttribute('target', '_blank');
      expect(pricing).toHaveAttribute('rel', 'noopener noreferrer');

      await user.click(contact);
      await user.click(pricing);

      expect(trackEventMock).toHaveBeenCalledWith('Package', 'contact_click', key);
      expect(trackEventMock).toHaveBeenCalledWith('Package', 'pricing_click', key);
    });

    // Nothing is above Pyramid, so there is nothing to upgrade to.
    it('gives the highest package no upgrade prompt, and points to bespoke services instead', async () => {
      const user = userEvent.setup();
      const panel = await openPanel(ThothPackage.Pyramid);

      expect(panel.queryByRole('heading', { name: 'Go further' })).not.toBeInTheDocument();
      expect(higherPackageNames(panel)).toEqual([]);
      expect(panel.queryByRole('region')).not.toBeInTheDocument();
      expect(panel.queryByText(/Ready to upgrade/)).not.toBeInTheDocument();
      expect(panel.queryByRole('link', { name: /packages and pricing/ })).not.toBeInTheDocument();

      const bespoke = panel.getByRole('link', { name: opensInNewTab('bespoke services') });
      const contact = panel.getByRole('link', { name: 'info@thoth.pub' });

      expect(panel.getByText(/^Pyramid includes everything in the other packages\./)).toBeInTheDocument();
      expect(bespoke).toHaveAttribute('href', 'https://thoth.pub/services/bespoke');
      expect(bespoke).toHaveAttribute('target', '_blank');
      expect(bespoke).toHaveAttribute('rel', 'noopener noreferrer');
      expect(contact).toHaveAttribute('href', 'mailto:info@thoth.pub');

      await user.click(bespoke);
      await user.click(contact);

      expect(trackEventMock).toHaveBeenCalledWith('Package', 'bespoke_click', 'pyramid');
      expect(trackEventMock).toHaveBeenCalledWith('Package', 'contact_click', 'pyramid');
    });

    it.each(['sphinx', 'pyramid'] as const)(
      'shows the highest package the same when an opening asks for %s',
      async (asked) => {
        const panel = await openPanel(ThothPackage.Pyramid, undefined, asked);

        expect(panel.queryByRole('heading', { name: 'Go further' })).not.toBeInTheDocument();
        expect(higherPackageNames(panel)).toEqual([]);
        expect(panel.queryByRole('region')).not.toBeInTheDocument();
        expect(panel.getByRole('link', { name: opensInNewTab('bespoke services') })).toBeInTheDocument();
      },
    );
  });

  describe('closing', () => {
    it('asks to close from the Close button', async () => {
      const user = userEvent.setup();
      const onClose = vi.fn();
      const panel = await openPanel(ThothPackage.Oasis, onClose);

      await user.click(panel.getByRole('button', { name: 'Close' }));

      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('asks to close on Escape', async () => {
      const user = userEvent.setup();
      const onClose = vi.fn();

      await openPanel(ThothPackage.Oasis, onClose);
      await user.keyboard('{Escape}');

      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('asks to close on a click outside it', async () => {
      const user = userEvent.setup();
      const onClose = vi.fn();

      await openPanel(ThothPackage.Oasis, onClose);

      const backdrop = document.querySelector('.MuiBackdrop-root');

      expect(backdrop).not.toBeNull();
      await user.click(backdrop as Element);

      expect(onClose).toHaveBeenCalledTimes(1);
    });
  });

  // General package information only: the same for every publisher on a package.
  it.each(Object.values(ThothPackage))('sends nothing but the package key with the events of %s', async (code) => {
    const user = userEvent.setup();
    const panel = await openPanel(code);

    for (const link of panel.getAllByRole('link')) {
      await user.click(link);
    }

    for (const disclosure of panel.queryAllByRole('button', { name: /^Thoth / })) {
      await user.click(disclosure);
    }

    expect(trackEventMock).toHaveBeenCalled();

    for (const [category, action, name, ...rest] of trackEventMock.mock.calls) {
      expect(category).toBe('Package');
      expect(action).toMatch(/^[a-z]+(_[a-z]+)*$/);
      expect(['oasis', 'obelisk', 'sphinx', 'pyramid']).toContain(name);
      expect(rest).toEqual([]);
    }
  });
});
