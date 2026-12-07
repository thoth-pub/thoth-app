import { ThemeProvider } from '@mui/material';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { appConfig } from '@/src/shared/config';
import { FORM_FIELDS, HELPER_TEXT, IDs } from '@/src/shared/constants';
import { useServices } from '@/src/shared/context';
import { FormStateMachineContext } from '@/src/shared/store/forms/forms.provider';
import { theme } from '@/src/shared/theme';

type Publisher = { id: string; name: string };

type EditableContentProps = { onSubmit: (data: Record<string, string>) => void | Promise<void> };

const mocks = vi.hoisted(() => ({
  user: { isSuperuser: true },
  activePublisher: { id: 'pub-A', name: 'Press A' } as Publisher | null,
  getPublisherMetricsDashboardUrl: vi.fn(),
  setPublisherMetricsDashboardUrl: vi.fn(),
  sendErrorNotification: vi.fn(),
  trackEvent: vi.fn(),
  editableContentRendered: vi.fn(),
  // Whatever goes through the translation lookup comes back marked, so that a translated text can be
  // told from one that is shown as it is.
  t: (key: string) => `t(${key})`,
}));

vi.mock('react-i18next', () => ({
  useTranslation: vi.fn(() => ({ t: mocks.t })),
}));

vi.mock('@/src/shared/hooks', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/src/shared/hooks')>()),
  useEscapeKey: vi.fn(),
  useIsDesktop: vi.fn(() => true),
  useNotifications: vi.fn(() => ({ sendErrorNotification: mocks.sendErrorNotification })),
}));

vi.mock('@/src/shared/analytics', () => ({ trackEvent: mocks.trackEvent }));

vi.mock('@/src/entities/user', () => ({
  useUser: vi.fn(() => ({ user: mocks.user })),
}));

vi.mock('../../../store/hooks/usePublisherStateMachine', () => ({
  default: vi.fn(() => ({ activePublisher: mocks.activePublisher })),
}));

// The real component, with a note of the props it was given, so that the `onSubmit` the row hands
// over can also be called directly (see the tests of a failed save).
vi.mock('@/src/shared/ui/layout/EditableContent/EditableContent', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/src/shared/ui/layout/EditableContent/EditableContent')>();

  return {
    EditableContent: (props: Parameters<typeof actual.EditableContent>[0]) => {
      mocks.editableContentRendered(props);

      return <actual.EditableContent {...props} />;
    },
  };
});

import EditMetricsDashboardUrl from '../EditMetricsDashboardUrl';

const FIELD = FORM_FIELDS.PUBLISHER_METRICS_DASHBOARD_URL.name;
const LABEL = `t(${FORM_FIELDS.PUBLISHER_METRICS_DASHBOARD_URL.label})`;
const MESSAGE = 't(errors.metricsDashboardUrlNotValid)';
const HELP_TEXT = `t(${HELPER_TEXT.PUBLISHER_METRICS_DASHBOARD_URL})`;
const STORED = 'https://old.example.org:8443/press';
const CHANGED = 'https://old.example.org:8443/press/2026';
const QUERY_KEY = (publisherId: string) => ['publisherMetricsDashboardUrl', publisherId];

// The app's own query defaults, and no retry, so that a failed read settles at once.
const createQueryClient = () => new QueryClient({ defaultOptions: { queries: { ...appConfig.query, retry: false } } });

const renderRow = (queryClient = createQueryClient()) => {
  const tree = () => (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={theme}>
        {/* eslint-disable-next-line @eslint-react/no-context-provider -- an XState actor context, not a React one */}
        <FormStateMachineContext.Provider>
          <EditMetricsDashboardUrl />
        </FormStateMachineContext.Provider>
      </ThemeProvider>
    </QueryClientProvider>
  );
  const view = render(tree());

  return { ...view, queryClient, rerenderRow: () => view.rerender(tree()) };
};

const setActivePublisher = (publisher: Publisher | null) => {
  mocks.activePublisher = publisher;
};

const addButton = () => screen.findByRole('button', { name: /t\(actions\.add\)/ });
const queryAddButton = () => screen.queryByRole('button', { name: /t\(actions\.add\)/ });
const saveButton = () => screen.getByRole('button', { name: 'submit form' });
const closeButton = () => screen.getByRole('button', { name: 'Close' });
const field = () => screen.getByRole('textbox');

const editButton = (container: HTMLElement) => {
  const button = container.querySelector('[data-testid="EditIcon"]')?.closest('button');

  if (!button) throw new Error('The row has no edit button');

  return button;
};

const lastOnSubmit = () => (mocks.editableContentRendered.mock.calls.at(-1)?.[0] as EditableContentProps).onSubmit;

// Lets anything that was started settle: a read that should not have been started would show up.
const settle = () => act(() => new Promise<void>((resolve) => setTimeout(resolve, 0)));

// A read that answers only when the test says so, for the cases where a read and a save cross.
const heldRead = () => {
  let answer: (address: string | null) => void = () => {};
  const read = new Promise<string | null>((resolve) => {
    answer = resolve;
  });

  return { read, answer: (address: string | null) => act(async () => answer(address)) };
};

const readsInFlight = (queryClient: QueryClient, publisherId: string) =>
  queryClient.isFetching({ queryKey: QUERY_KEY(publisherId) });

describe('EditMetricsDashboardUrl', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.user = { isSuperuser: true };
    setActivePublisher({ id: 'pub-A', name: 'Press A' });
    mocks.getPublisherMetricsDashboardUrl.mockResolvedValue(null);
    mocks.setPublisherMetricsDashboardUrl.mockResolvedValue(null);
    vi.mocked(useServices).mockReturnValue({
      publisherService: {
        getPublisherMetricsDashboardUrl: mocks.getPublisherMetricsDashboardUrl,
        setPublisherMetricsDashboardUrl: mocks.setPublisherMetricsDashboardUrl,
      },
    } as unknown as ReturnType<typeof useServices>);
  });

  describe('who sees the row', () => {
    it('renders nothing and reads nothing for a user who is not a superuser', async () => {
      mocks.user = { isSuperuser: false };
      mocks.getPublisherMetricsDashboardUrl.mockResolvedValue(STORED);

      const { container } = renderRow();
      await settle();

      expect(container).toBeEmptyDOMElement();
      expect(mocks.getPublisherMetricsDashboardUrl).not.toHaveBeenCalled();
    });

    it('renders nothing for a user who is not a superuser, whatever the cache holds', async () => {
      // The Metrics page reads the address under the same key, for every user. The second entry is
      // the key this row falls back to for such a user: it is never written, and even if it were,
      // the row would not show.
      mocks.user = { isSuperuser: false };
      const queryClient = createQueryClient();
      queryClient.setQueryData(QUERY_KEY('pub-A'), STORED);
      queryClient.setQueryData(QUERY_KEY(''), STORED);

      const { container } = renderRow(queryClient);
      await settle();

      expect(container).toBeEmptyDOMElement();
      expect(mocks.getPublisherMetricsDashboardUrl).not.toHaveBeenCalled();
    });

    it('renders nothing and reads nothing without an active publisher', async () => {
      setActivePublisher(null);

      const { container } = renderRow();
      await settle();

      expect(container).toBeEmptyDOMElement();
      expect(mocks.getPublisherMetricsDashboardUrl).not.toHaveBeenCalled();
    });

    it('shows the row to a superuser, reading the address of the active publisher', async () => {
      renderRow();

      expect(await addButton()).toBeVisible();
      expect(mocks.getPublisherMetricsDashboardUrl).toHaveBeenCalledTimes(1);
      expect(mocks.getPublisherMetricsDashboardUrl).toHaveBeenCalledWith('pub-A');
    });
  });

  describe('what the row shows', () => {
    it('shows nothing until the address has been read', async () => {
      let finishRead: (address: string | null) => void = () => {};
      mocks.getPublisherMetricsDashboardUrl.mockReturnValue(
        new Promise<string | null>((resolve) => {
          finishRead = resolve;
        }),
      );

      const { container } = renderRow();
      await settle();

      expect(container).toBeEmptyDOMElement();

      await act(async () => finishRead(null));

      expect(await addButton()).toBeVisible();
    });

    it('does not offer to add an address when the stored one could not be read', async () => {
      mocks.getPublisherMetricsDashboardUrl.mockRejectedValue(new Error('Network error'));

      const { container, queryClient } = renderRow();

      await waitFor(() => expect(queryClient.getQueryState(QUERY_KEY('pub-A'))?.status).toBe('error'));
      await settle();

      expect(container).toBeEmptyDOMElement();
    });

    it('shows a stored address exactly as stored, a port included, and not through the translation lookup', async () => {
      mocks.getPublisherMetricsDashboardUrl.mockResolvedValue(STORED);

      const { container } = renderRow();

      expect(await screen.findByText(STORED)).toBeVisible();
      expect(container).not.toHaveTextContent(`t(${STORED})`);
      expect(screen.getByText(LABEL)).toBeVisible();
      expect(editButton(container)).toBeEnabled();
      expect(queryAddButton()).not.toBeInTheDocument();
    });

    it('offers to add an address when the publisher has none', async () => {
      const { container } = renderRow();

      expect(await addButton()).toBeEnabled();
      expect(container.querySelector('[data-testid="EditIcon"]')).not.toBeInTheDocument();
    });

    it('shows each publisher its own address', async () => {
      mocks.getPublisherMetricsDashboardUrl.mockImplementation(async (publisherId: string) =>
        publisherId === 'pub-A' ? 'https://a.example.org/' : 'https://b.example.org/',
      );

      const { rerenderRow } = renderRow();

      expect(await screen.findByText('https://a.example.org/')).toBeVisible();

      setActivePublisher({ id: 'pub-B', name: 'Press B' });
      rerenderRow();

      expect(await screen.findByText('https://b.example.org/')).toBeVisible();
      expect(screen.queryByText('https://a.example.org/')).not.toBeInTheDocument();
      expect(mocks.getPublisherMetricsDashboardUrl).toHaveBeenLastCalledWith('pub-B');
    });

    it('does not carry an open form, or what was typed in it, over to another publisher', async () => {
      const user = userEvent.setup();
      const queryClient = createQueryClient();
      // Press B's address is in the cache already, so the row is there for Press B at once and
      // nothing but its key tells it that the publisher has changed.
      queryClient.setQueryData(QUERY_KEY('pub-B'), 'https://b.example.org/');
      const { container, rerenderRow } = renderRow(queryClient);

      await user.click(await addButton());
      await user.type(field(), 'typed-for-a.example.org');

      setActivePublisher({ id: 'pub-B', name: 'Press B' });
      rerenderRow();

      expect(await screen.findByText('https://b.example.org/')).toBeVisible();
      expect(screen.queryByRole('textbox')).not.toBeInTheDocument();

      await user.click(editButton(container));

      expect(field()).toHaveValue('b.example.org/');
      expect(saveButton()).toBeDisabled();
      expect(mocks.setPublisherMetricsDashboardUrl).not.toHaveBeenCalled();
    });
  });

  describe('the form', () => {
    it('ties the label to the field', async () => {
      const user = userEvent.setup();
      renderRow();

      await user.click(await addButton());

      expect(screen.getByLabelText(LABEL)).toBe(field());
    });

    it('offers the help text of this field', async () => {
      const user = userEvent.setup();
      renderRow();

      await user.click(await addButton());
      await user.click(screen.getByRole('button', { name: 'Show info' }));

      expect(await screen.findByText(HELP_TEXT)).toBeVisible();
    });
  });

  describe('saving through the form', () => {
    it('sets an address: https:// goes in front of what is typed, and the row then shows the stored address', async () => {
      const user = userEvent.setup();
      mocks.setPublisherMetricsDashboardUrl.mockResolvedValue('https://metrics.example.org:8443/press?tab=1#top');
      renderRow();

      await user.click(await addButton());
      await user.type(field(), 'metrics.example.org:8443/press?tab=1#top');
      await user.click(saveButton());

      await waitFor(() => expect(mocks.setPublisherMetricsDashboardUrl).toHaveBeenCalledTimes(1));
      expect(mocks.setPublisherMetricsDashboardUrl).toHaveBeenCalledWith(
        'pub-A',
        'https://metrics.example.org:8443/press?tab=1#top',
      );

      expect(await screen.findByText('https://metrics.example.org:8443/press?tab=1#top')).toBeVisible();
      expect(screen.queryByRole('textbox')).not.toBeInTheDocument();
      expect(mocks.sendErrorNotification).not.toHaveBeenCalled();
    });

    it('accepts a pasted address that already starts with https:// and sends it unchanged', async () => {
      const user = userEvent.setup();
      mocks.setPublisherMetricsDashboardUrl.mockResolvedValue('https://metrics.example.org/press');
      renderRow();

      await user.click(await addButton());
      await user.click(field());
      await user.paste('https://metrics.example.org/press');
      await user.click(saveButton());

      await waitFor(() => expect(mocks.setPublisherMetricsDashboardUrl).toHaveBeenCalledTimes(1));
      expect(mocks.setPublisherMetricsDashboardUrl).toHaveBeenCalledWith('pub-A', 'https://metrics.example.org/press');
    });

    it("shows the API's answer after a save, from the cache the Metrics page reads, without a second read", async () => {
      const user = userEvent.setup();
      // An answer that differs from what was typed, to tell the two apart.
      mocks.setPublisherMetricsDashboardUrl.mockResolvedValue('https://stored.example.org/');
      const { queryClient } = renderRow();

      await user.click(await addButton());
      await user.type(field(), 'typed.example.org');
      await user.click(saveButton());

      expect(await screen.findByText('https://stored.example.org/')).toBeVisible();
      expect(screen.queryByText('https://typed.example.org')).not.toBeInTheDocument();
      expect(queryClient.getQueryData(QUERY_KEY('pub-A'))).toBe('https://stored.example.org/');
      expect(mocks.getPublisherMetricsDashboardUrl).toHaveBeenCalledTimes(1);
    });

    it("keeps the API's answer when an older read of the address answers after the save", async () => {
      const user = userEvent.setup();
      const olderRead = heldRead();
      mocks.getPublisherMetricsDashboardUrl.mockResolvedValueOnce(STORED).mockReturnValueOnce(olderRead.read);
      mocks.setPublisherMetricsDashboardUrl.mockResolvedValue(CHANGED);
      const { container, queryClient } = renderRow();

      await screen.findByText(STORED);
      await user.click(editButton(container));
      await user.type(field(), '/2026');

      // A read of the same entry leaves before the save and is still unanswered when the save's
      // answer arrives, as a refetch on window focus can be when the API is slow.
      act(() => {
        void queryClient.refetchQueries({ queryKey: QUERY_KEY('pub-A') });
      });

      expect(readsInFlight(queryClient, 'pub-A')).toBe(1);

      await user.click(saveButton());

      expect(await screen.findByText(CHANGED)).toBeVisible();

      // The older read now answers with what the API held before the save.
      await olderRead.answer(STORED);
      await settle();

      expect(queryClient.getQueryData(QUERY_KEY('pub-A'))).toBe(CHANGED);
      expect(screen.getByText(CHANGED)).toBeVisible();
      expect(screen.queryByText(STORED)).not.toBeInTheDocument();
      expect(readsInFlight(queryClient, 'pub-A')).toBe(0);
      expect(mocks.getPublisherMetricsDashboardUrl).toHaveBeenCalledTimes(2);
    });

    it('changes a stored address: the field holds it without the https:// in front, which the save puts back', async () => {
      const user = userEvent.setup();
      mocks.getPublisherMetricsDashboardUrl.mockResolvedValue(STORED);
      mocks.setPublisherMetricsDashboardUrl.mockResolvedValue('https://old.example.org:8443/press/2026');
      const { container } = renderRow();

      await screen.findByText(STORED);
      await user.click(editButton(container));

      expect(field()).toHaveValue('old.example.org:8443/press');
      expect(screen.getByText('https://')).toBeVisible();
      // Nothing has changed yet, so there is nothing to save.
      expect(saveButton()).toBeDisabled();

      await user.type(field(), '/2026');
      await user.click(saveButton());

      await waitFor(() => expect(mocks.setPublisherMetricsDashboardUrl).toHaveBeenCalledTimes(1));
      expect(mocks.setPublisherMetricsDashboardUrl).toHaveBeenCalledWith(
        'pub-A',
        'https://old.example.org:8443/press/2026',
      );
      expect(await screen.findByText('https://old.example.org:8443/press/2026')).toBeVisible();
    });

    it('clears a stored address with an empty field: the API gets null, and the row offers to add one again', async () => {
      const user = userEvent.setup();
      mocks.getPublisherMetricsDashboardUrl.mockResolvedValue(STORED);
      mocks.setPublisherMetricsDashboardUrl.mockResolvedValue(null);
      const { container, queryClient } = renderRow();

      await screen.findByText(STORED);
      await user.click(editButton(container));
      await user.clear(field());

      expect(screen.queryByText(MESSAGE)).not.toBeInTheDocument();

      await user.click(saveButton());

      await waitFor(() => expect(mocks.setPublisherMetricsDashboardUrl).toHaveBeenCalledTimes(1));
      expect(mocks.setPublisherMetricsDashboardUrl).toHaveBeenCalledWith('pub-A', null);

      expect(await addButton()).toBeVisible();
      expect(screen.queryByText(STORED)).not.toBeInTheDocument();
      expect(queryClient.getQueryData(QUERY_KEY('pub-A'))).toBeNull();
    });

    it.each([
      ['a capitalised scheme', 'Https://metrics.example.org'],
      ['another scheme', 'ftp://metrics.example.org'],
      ['plain http', 'http://metrics.example.org'],
      ['a user name', 'user@metrics.example.org'],
      ['a space', 'metrics.example.org/a b'],
      ['a ? right after the host', 'metrics.example.org?tab=1'],
    ])('does not save an address with %s, and says why', async (_case, typed) => {
      const user = userEvent.setup();
      renderRow();

      await user.click(await addButton());
      await user.type(field(), typed);

      expect(await screen.findByText(MESSAGE)).toBeVisible();
      expect(saveButton()).toBeDisabled();

      // Enter in the field does not get past the rule either.
      await user.type(field(), '{Enter}');
      await settle();

      expect(mocks.setPublisherMetricsDashboardUrl).not.toHaveBeenCalled();
      expect(field()).toBeInTheDocument();
    });

    it('lets a corrected address through after an invalid one', async () => {
      const user = userEvent.setup();
      mocks.setPublisherMetricsDashboardUrl.mockResolvedValue('https://metrics.example.org/press');
      renderRow();

      await user.click(await addButton());
      await user.type(field(), 'metrics.example.org/a b');

      expect(await screen.findByText(MESSAGE)).toBeVisible();

      await user.clear(field());
      await user.type(field(), 'metrics.example.org/press');

      await waitFor(() => expect(saveButton()).toBeEnabled());
      await user.click(saveButton());

      await waitFor(() =>
        expect(mocks.setPublisherMetricsDashboardUrl).toHaveBeenCalledWith(
          'pub-A',
          'https://metrics.example.org/press',
        ),
      );
    });

    it('accepts an https:// address pasted over a refused http:// one', async () => {
      const user = userEvent.setup();
      mocks.setPublisherMetricsDashboardUrl.mockResolvedValue('https://metrics.example.org/press');
      renderRow();

      await user.click(await addButton());
      await user.click(field());
      await user.paste('http://metrics.example.org/press');

      expect(await screen.findByText(MESSAGE)).toBeVisible();
      // The shared field now shows http:// in front, and keeps it until an address with https:// arrives.
      expect(screen.getByText('http://')).toBeVisible();

      await user.clear(field());
      await user.paste('https://metrics.example.org/press');

      await waitFor(() => expect(saveButton()).toBeEnabled());
      expect(screen.getByText('https://')).toBeVisible();

      await user.click(saveButton());

      await waitFor(() =>
        expect(mocks.setPublisherMetricsDashboardUrl).toHaveBeenCalledWith(
          'pub-A',
          'https://metrics.example.org/press',
        ),
      );
    });

    it('leaves the stored address alone when the form is closed without saving', async () => {
      const user = userEvent.setup();
      mocks.getPublisherMetricsDashboardUrl.mockResolvedValue(STORED);
      const { container } = renderRow();

      await screen.findByText(STORED);
      await user.click(editButton(container));
      await user.type(field(), '/draft');
      await user.click(closeButton());

      expect(await screen.findByText(STORED)).toBeVisible();
      expect(mocks.setPublisherMetricsDashboardUrl).not.toHaveBeenCalled();
    });
  });

  describe('a save that fails', () => {
    // The form library rethrows a rejected submit from its own submit handler, where nothing catches
    // it, so a failed save leaves one unhandled rejection behind. That is a limit of the shared form,
    // the same for the app's other awaited saves. While a test presses Save on a failing save, the
    // rejections are collected here, as EditIsbn.test.tsx does, so that this one does not count
    // against the test run. Any other rejection that was left unhandled fails the test.
    const pressingSaveOnFailingSave = async (failure: Error, steps: () => Promise<void>) => {
      const rejections: unknown[] = [];
      const onUnhandledRejection = (reason: unknown) => rejections.push(reason);

      process.on('unhandledRejection', onUnhandledRejection);

      try {
        await steps();
        // One more turn of the event loop, so that a rejection of the last step is collected too.
        await settle();
      } finally {
        process.off('unhandledRejection', onUnhandledRejection);
      }

      expect(rejections.filter((reason) => reason !== failure)).toEqual([]);
    };

    it('keeps the form open with what was typed, shows the error once, and lets Save be pressed again', async () => {
      const user = userEvent.setup();
      const failure = new Error('Invalid credentials.');
      mocks.getPublisherMetricsDashboardUrl.mockResolvedValue(STORED);
      mocks.setPublisherMetricsDashboardUrl.mockRejectedValueOnce(failure).mockResolvedValue(CHANGED);
      const { container, queryClient } = renderRow();
      await screen.findByText(STORED);

      await pressingSaveOnFailingSave(failure, async () => {
        await user.click(editButton(container));
        await user.type(field(), '/2026');
        await user.click(saveButton());

        await waitFor(() => expect(mocks.sendErrorNotification).toHaveBeenCalledTimes(1));
        expect(mocks.sendErrorNotification).toHaveBeenCalledWith('Invalid credentials.');
        expect(mocks.setPublisherMetricsDashboardUrl).toHaveBeenCalledWith('pub-A', CHANGED);

        // The form is still there, with what was typed, and nothing of it has reached the cache.
        expect(field()).toHaveValue('old.example.org:8443/press/2026');
        expect(queryClient.getQueryData(QUERY_KEY('pub-A'))).toBe(STORED);
        await waitFor(() => expect(saveButton()).toBeEnabled());

        // A second attempt is a deliberate one, and it goes through.
        await user.click(saveButton());

        expect(await screen.findByText(CHANGED)).toBeVisible();
      });

      expect(screen.queryByRole('textbox')).not.toBeInTheDocument();
      expect(mocks.setPublisherMetricsDashboardUrl).toHaveBeenCalledTimes(2);
      expect(mocks.sendErrorNotification).toHaveBeenCalledTimes(1);
    });

    it('lets Save be pressed again at once, while the stored address is still being read again', async () => {
      const user = userEvent.setup();
      const failure = new Error('Network error');
      const reread = heldRead();
      mocks.getPublisherMetricsDashboardUrl.mockResolvedValueOnce(STORED).mockReturnValueOnce(reread.read);
      mocks.setPublisherMetricsDashboardUrl.mockRejectedValueOnce(failure).mockResolvedValue(CHANGED);
      const { container, queryClient } = renderRow();
      await screen.findByText(STORED);

      await pressingSaveOnFailingSave(failure, async () => {
        await user.click(editButton(container));
        await user.type(field(), '/2026');
        await user.click(saveButton());

        await waitFor(() => expect(mocks.sendErrorNotification).toHaveBeenCalledTimes(1));

        // The re-read has left and has not answered. Save does not wait for it.
        expect(mocks.getPublisherMetricsDashboardUrl).toHaveBeenCalledTimes(2);
        await waitFor(() => expect(saveButton()).toBeEnabled());
        expect(readsInFlight(queryClient, 'pub-A')).toBe(1);

        // The second attempt succeeds while that read is still out. When the read then answers with
        // what the API held before, the saved address stays.
        await user.click(saveButton());

        expect(await screen.findByText(CHANGED)).toBeVisible();

        await reread.answer(STORED);
      });

      expect(queryClient.getQueryData(QUERY_KEY('pub-A'))).toBe(CHANGED);
      expect(screen.getByText(CHANGED)).toBeVisible();
      expect(screen.queryByText(STORED)).not.toBeInTheDocument();
      expect(mocks.getPublisherMetricsDashboardUrl).toHaveBeenCalledTimes(2);
    });

    it('does not show or cache the address that was not saved, and reads the stored one again', async () => {
      const user = userEvent.setup();
      const failure = new Error('Network error');
      mocks.getPublisherMetricsDashboardUrl.mockResolvedValue(STORED);
      mocks.setPublisherMetricsDashboardUrl.mockRejectedValue(failure);
      const { container, queryClient } = renderRow();
      await screen.findByText(STORED);

      expect(mocks.getPublisherMetricsDashboardUrl).toHaveBeenCalledTimes(1);

      await pressingSaveOnFailingSave(failure, async () => {
        await user.click(editButton(container));
        await user.type(field(), '/2026');
        await user.click(saveButton());

        await waitFor(() => expect(mocks.getPublisherMetricsDashboardUrl).toHaveBeenCalledTimes(2));
        await waitFor(() => expect(readsInFlight(queryClient, 'pub-A')).toBe(0));
        await user.click(closeButton());
      });

      expect(await screen.findByText(STORED)).toBeVisible();
      expect(screen.queryByText(CHANGED)).not.toBeInTheDocument();
      expect(queryClient.getQueryData(QUERY_KEY('pub-A'))).toBe(STORED);
      expect(mocks.setPublisherMetricsDashboardUrl).toHaveBeenCalledTimes(1);
    });

    it('shows what the API holds when a save that failed in transit was applied all the same', async () => {
      const user = userEvent.setup();
      const failure = new Error('Network error');
      mocks.getPublisherMetricsDashboardUrl.mockResolvedValueOnce(STORED).mockResolvedValue(CHANGED);
      mocks.setPublisherMetricsDashboardUrl.mockRejectedValue(failure);
      const { container, queryClient } = renderRow();
      await screen.findByText(STORED);

      await pressingSaveOnFailingSave(failure, async () => {
        await user.click(editButton(container));
        await user.type(field(), '/2026');
        await user.click(saveButton());

        await waitFor(() => expect(queryClient.getQueryData(QUERY_KEY('pub-A'))).toBe(CHANGED));

        // The form stays as it was left. Closing it shows the address the API holds.
        expect(field()).toHaveValue('old.example.org:8443/press/2026');
        await user.click(closeButton());
      });

      expect(await screen.findByText(CHANGED)).toBeVisible();
      expect(screen.queryByText(STORED)).not.toBeInTheDocument();
    });

    it('rejects from the submit handler it gives the form, with the error of the save', async () => {
      // This is what keeps the shared form open: it closes only when the handler it was given resolves.
      const failure = new Error('Invalid credentials.');
      mocks.getPublisherMetricsDashboardUrl.mockResolvedValue(STORED);
      mocks.setPublisherMetricsDashboardUrl.mockRejectedValue(failure);
      renderRow();
      await screen.findByText(STORED);

      let outcome: unknown = 'resolved';

      await act(async () => {
        try {
          await lastOnSubmit()({ [FIELD]: 'https://new.example.org/' });
        } catch (error) {
          outcome = error;
        }
      });
      await settle();

      expect(outcome).toBe(failure);
      expect(mocks.setPublisherMetricsDashboardUrl).toHaveBeenCalledTimes(1);
      expect(mocks.setPublisherMetricsDashboardUrl).toHaveBeenCalledWith('pub-A', 'https://new.example.org/');
    });
  });

  describe('what the generic events carry', () => {
    it('names the form in its events and sends no part of an address, refused or saved', async () => {
      const user = userEvent.setup();
      mocks.setPublisherMetricsDashboardUrl.mockResolvedValue('https://secret-host.example.org:8443/press');
      renderRow();

      await user.click(await addButton());
      await user.click(field());
      await user.paste('http://refused-host.example.org:8443/press');
      await screen.findByText(MESSAGE);
      await user.clear(field());
      await user.paste('https://secret-host.example.org:8443/press');
      await user.click(saveButton());
      await screen.findByText('https://secret-host.example.org:8443/press');

      const formId = IDs.PUBLISHER_METRICS_DASHBOARD_URL;

      expect(mocks.trackEvent).toHaveBeenCalledWith('Form', 'open', formId);
      expect(mocks.trackEvent).toHaveBeenCalledWith('Form', 'submit', formId, expect.any(Number));

      // Whatever the shared form sends, its label is the form's id, or that id and the field's name
      // (its validation event), and the only other value is a number of seconds.
      for (const [category, action, label, value] of mocks.trackEvent.mock.calls) {
        expect(['Form', 'Validation']).toContain(category);
        expect(['open', 'submit', 'cancel', 'field_error']).toContain(action);
        expect([formId, `${formId}.${FIELD}`]).toContain(label);
        expect(['undefined', 'number']).toContain(typeof value);
      }

      const sent = JSON.stringify(mocks.trackEvent.mock.calls);

      expect(sent).not.toContain('host');
      expect(sent).not.toContain('example.org');
      expect(sent).not.toContain('8443');
    });

    it('sends the form id alone when the form is closed without saving', async () => {
      const user = userEvent.setup();
      renderRow();

      await user.click(await addButton());
      await user.type(field(), 'secret-host.example.org');
      await user.click(closeButton());
      await addButton();

      expect(mocks.trackEvent.mock.calls).toEqual([
        ['Form', 'open', IDs.PUBLISHER_METRICS_DASHBOARD_URL],
        ['Form', 'cancel', IDs.PUBLISHER_METRICS_DASHBOARD_URL, expect.any(Number)],
      ]);
    });
  });
});
