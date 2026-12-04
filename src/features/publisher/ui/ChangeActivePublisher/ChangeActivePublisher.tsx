'use client';

import { useState } from 'react';

import useTypedTranslation from '@/src/shared/hooks/useTypedTranslation';
import { NAMESPACES } from '@/src/shared/i18n/model/i18n.types';
import { TextField } from '@/src/shared/ui';

import { useChangeActivePublisher } from './useChangeActivePublisher';

type ChangeActivePublisherProps = {
  isHidden?: boolean;
};

// APP-SHELL-SU-01 presentation only. The control is the application shell's
// publisher-context switcher, so it now carries an accessible label naming what
// it switches instead of being an unlabelled form control floating above
// unrelated navigation. The copy lives in the navigation namespace because that
// is the shell surface the control belongs to.
//
// Nothing about the state seam changes: the same `useChangeActivePublisher`
// hook is called with the same props, selection still goes through
// `updateActivePublisher`, and persistence, publisher-scoped query reset,
// redirects, linked-publisher derivation and the single-publisher disabled rule
// are all still owned by that unchanged hook.
//
// APP-PKG-MENU-01: a hidden selector stays mounted, for the hook, and so it
// keeps an empty place of its own height in the menu. On a window too short
// for the whole menu that empty place is the first thing to give way: it may
// shrink to nothing, and it takes up the missing height before the list of
// destinations below it starts to scroll. A visible selector never shrinks. So
// where the menu fits, nothing moves when the selector is shown; on a shorter
// window the list hands that height back to it.
const KEEPS_ITS_PLACE = 'shrink-0';
const GIVES_WAY = 'min-h-0 shrink-[999999] overflow-hidden';

const ChangeActivePublisher = ({ isHidden = false }: ChangeActivePublisherProps) => {
  const { activePublisher, publishersOptions, hideSelector, updateActivePublisher } = useChangeActivePublisher({
    isHidden,
  });
  const { t } = useTypedTranslation({ namespace: NAMESPACES.enum.navigation });

  // A selector that has been shown belongs to someone with several publishers.
  // The hook still hides it for a moment in the expanded menu whenever the app
  // has no user: each time the access token is renewed, until `me` answers
  // again. It keeps its place through that, or the list below it would jump up
  // and back on a short window. The collapsed menu never shows a selector, so
  // there its place gives way for everyone.
  const [hasBeenShown, setHasBeenShown] = useState(false);

  if (!hideSelector && !hasBeenShown) setHasBeenShown(true);

  const keepsItsPlace = !hideSelector || (hasBeenShown && !isHidden);

  return (
    <TextField
      options={publishersOptions}
      value={activePublisher?.id ?? ''}
      label={t('currentPublisher')}
      fullWidth
      select
      className={`w-[240px] ${keepsItsPlace ? KEEPS_ITS_PLACE : GIVES_WAY} ${hideSelector ? 'opacity-0' : 'opacity-100'}`}
      slotProps={{
        select: {
          MenuProps: {
            sx: {
              '& .MuiMenuItem-root': {
                textTransform: 'none',
              },
            },
          },
        },
      }}
      sx={{
        '& .MuiSelect-select': {
          textTransform: 'none',
        },
      }}
      onChange={(e) => updateActivePublisher(e.target.value)}
      disabled={publishersOptions.length <= 1}
    />
  );
};

export default ChangeActivePublisher;
