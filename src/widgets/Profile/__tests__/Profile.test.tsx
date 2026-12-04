import { render, screen } from '@testing-library/react';
import { ThemeProvider } from '@mui/material';
import { theme } from '@/src/shared/theme';
import { afterEach, describe, expect, it, vi } from 'vitest';

vi.mock('@/src/entities/user', () => ({
  useUser: vi.fn(() => ({ user: { isSuperuser: true } })),
}));

vi.mock('@/src/entities/publisher', () => ({
  EditContact: vi.fn(() => <div data-testid="edit-contact" />),
  EditMetricsDashboardUrl: vi.fn(() => <div data-testid="edit-metrics-dashboard-url" />),
  EditName: vi.fn(() => <div data-testid="edit-name" />),
  EditReport: vi.fn(() => <div data-testid="edit-report" />),
  EditShortname: vi.fn(() => <div data-testid="edit-shortname" />),
  EditStatement: vi.fn(() => <div data-testid="edit-statement" />),
  EditUrl: vi.fn(() => <div data-testid="edit-url" />),
  EditZitadelId: vi.fn(() => <div data-testid="edit-zitadel-id" />),
  PublisherServiceConfiguration: vi.fn(() => <div data-testid="publisher-service-configuration" />),
}));

vi.mock('@/src/features', () => ({
  ImprintsList: vi.fn(() => <div data-testid="imprints-list" />),
}));

vi.mock('@/src/shared/hooks', () => ({
  useNotifications: vi.fn(() => ({ sendError: vi.fn(), sendSuccess: vi.fn() })),
  useT: vi.fn(() => (key: string) => key),
  useDefaultCurrencyOption: vi.fn(() => ({ value: 'USD', label: 'USD' })),
  useTypedTranslation: vi.fn(() => ({ t: (key: string) => key })),
  useEscapeKey: vi.fn(),
}));

import { useUser } from '@/src/entities/user';

import Profile from '../Profile';

function Wrapper({ children }: { children: React.ReactNode }) {
  return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
}

const setSuperuser = (isSuperuser: boolean) =>
  vi.mocked(useUser).mockReturnValue({ user: { isSuperuser } } as unknown as ReturnType<typeof useUser>);

describe('Profile', () => {
  afterEach(() => {
    setSuperuser(true);
  });

  it('renders snapshot', () => {
    const { container } = render(
      <Wrapper><Profile /></Wrapper>
    );
    expect(container).toMatchSnapshot('Profile');
  });

  // thoth-app#355
  it('shows a superuser the metrics dashboard URL row in Settings, right after the Zitadel ID', () => {
    render(<Wrapper><Profile /></Wrapper>);

    const row = screen.getByTestId('edit-metrics-dashboard-url');

    expect(row).toBeVisible();
    expect(screen.getByTestId('edit-zitadel-id').nextElementSibling).toBe(row);
    // Settings is the section that holds the publisher's name.
    expect(row.parentElement).toBe(screen.getByTestId('edit-name').parentElement);
  });

  // thoth-app#355: the row sits in the block the page keeps for superusers, with the Zitadel ID.
  it('does not show that row, or the Zitadel ID, to a user who is not a superuser', () => {
    setSuperuser(false);

    render(<Wrapper><Profile /></Wrapper>);

    expect(screen.getByTestId('edit-name')).toBeVisible();
    expect(screen.getByTestId('edit-metrics-dashboard-url')).not.toBeVisible();
    expect(screen.getByTestId('edit-zitadel-id')).not.toBeVisible();
  });
});
