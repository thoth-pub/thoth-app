'use client';

import { useSyncExternalStore } from 'react';

import type { PackageKey } from './packages';

// APP-PKG-MENU-02 (thoth-app#352): how a control elsewhere in the app opens the
// package panel.
//
// The panel belongs to the package control in the menu, and whether it is open
// stays that control's own state. While the control is in the menu, it registers
// here the function that opens its panel, and it withdraws that function when it
// leaves. A component that wants to open the panel reads the function with
// `useOpenPackagePanel` and calls it when a person presses its own control.
//
// A request is served at once, by the control that is in the menu, or it cannot
// be made at all. Nothing is kept for later, so the panel never opens by itself
// when a package control comes back to the menu.

/** Where a request comes from. A code constant: it selects the event reported for the opening. */
export type PackagePanelSource = 'metrics';

export type PackagePanelRequest = {
  source: PackagePanelSource;
  /** A higher package to show open in the panel. The panel uses it only when it is above the publisher's own. */
  expandedPackage?: PackageKey;
};

export type OpenPackagePanel = (request: PackagePanelRequest) => void;

// One entry for each package control in the menu. The menu shows one control at
// a time. Should two ever be in it, the one that came last serves the requests,
// and the earlier one serves them again once that one has left.
const registrations: { open: OpenPackagePanel }[] = [];
const listeners = new Set<() => void>();

const notify = () => {
  for (const listener of listeners) listener();
};

/**
 * For the package control of the menu: registers the function that opens its panel. Returns the function that
 * withdraws it, to be called when the control leaves the menu.
 */
export const registerPackagePanel = (open: OpenPackagePanel) => {
  const registration = { open };

  registrations.push(registration);
  notify();

  return () => {
    const index = registrations.indexOf(registration);

    // Withdrawn already.
    if (index === -1) return;

    registrations.splice(index, 1);
    notify();
  };
};

const subscribe = (listener: () => void) => {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
};

const getOpener = () => registrations.at(-1)?.open ?? null;
const getServerOpener = () => null;

/**
 * The function that opens the package panel beside the package control of the menu, or `null` while the menu has no
 * package control (the publisher's package is not known, or there is no active publisher). Call it from a person's
 * action only, such as a click.
 */
export const useOpenPackagePanel = (): OpenPackagePanel | null =>
  useSyncExternalStore(subscribe, getOpener, getServerOpener);
