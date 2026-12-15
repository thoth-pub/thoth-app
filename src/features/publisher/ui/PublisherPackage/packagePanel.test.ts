import { act, renderHook } from '@testing-library/react';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { type OpenPackagePanel, registerPackagePanel, useOpenPackagePanel } from './packagePanel';

// The registry lives as long as the module does, so each test withdraws what
// it registered, whether or not it got that far itself.
const withdrawals: (() => void)[] = [];

/** Puts a stand-in for a package control into the menu. */
const register = (open: OpenPackagePanel = vi.fn<OpenPackagePanel>()) => {
  let withdraw = () => {};

  act(() => {
    withdraw = registerPackagePanel(open);
  });
  withdrawals.push(withdraw);

  return { open, withdraw: () => act(() => withdraw()) };
};

afterEach(() => {
  act(() => {
    for (const withdraw of withdrawals.splice(0)) withdraw();
  });
});

describe('useOpenPackagePanel', () => {
  it('gives nothing while no package control is in the menu', () => {
    const { result } = renderHook(() => useOpenPackagePanel());

    expect(result.current).toBeNull();
  });

  it('gives the function of the control in the menu, which receives the request as it was made', () => {
    const { result } = renderHook(() => useOpenPackagePanel());
    const { open } = register();

    expect(result.current).toBe(open);
    // Registering a control opens nothing: only a request does.
    expect(open).not.toHaveBeenCalled();

    result.current?.({ source: 'metrics', expandedPackage: 'sphinx' });

    expect(open).toHaveBeenCalledTimes(1);
    expect(open).toHaveBeenCalledWith({ source: 'metrics', expandedPackage: 'sphinx' });
  });

  it('gives it to a component that arrives after the control', () => {
    const { open } = register();
    const { result } = renderHook(() => useOpenPackagePanel());

    expect(result.current).toBe(open);
  });

  it('gives nothing again once the control has left the menu', () => {
    const { result } = renderHook(() => useOpenPackagePanel());
    const { open, withdraw } = register();

    withdraw();

    expect(result.current).toBeNull();
    expect(open).not.toHaveBeenCalled();
  });

  // The expanded and the collapsed menu each have their own control, and one
  // takes the other's place when the menu changes.
  it('gives the function of the new control when one control replaces another', () => {
    const { result } = renderHook(() => useOpenPackagePanel());
    const band = register();

    band.withdraw();

    const icon = register();

    expect(result.current).toBe(icon.open);
  });

  it('asks the control that came last, and the earlier one again once that has left', () => {
    const { result } = renderHook(() => useOpenPackagePanel());
    const first = register();
    const second = register();

    expect(result.current).toBe(second.open);

    second.withdraw();

    expect(result.current).toBe(first.open);

    first.withdraw();

    expect(result.current).toBeNull();
  });

  it('keeps the control that came last when an earlier one leaves', () => {
    const { result } = renderHook(() => useOpenPackagePanel());
    const first = register();
    const second = register();

    first.withdraw();

    expect(result.current).toBe(second.open);
  });

  it('ignores a control that withdraws twice', () => {
    const { result } = renderHook(() => useOpenPackagePanel());
    const open = vi.fn<OpenPackagePanel>();
    // The same function registered twice, as two controls would never do, shows
    // that a withdrawal removes one registration and no more.
    const first = register(open);
    const second = register(open);

    first.withdraw();
    first.withdraw();

    expect(result.current).toBe(open);

    second.withdraw();

    expect(result.current).toBeNull();
  });

  it('stops telling a component that is gone', () => {
    const onRender = vi.fn();
    const { unmount } = renderHook(() => {
      onRender();

      return useOpenPackagePanel();
    });

    unmount();
    onRender.mockClear();

    register();

    expect(onRender).not.toHaveBeenCalled();
  });

  // Controls register in an effect, which never runs on the server. A page
  // rendered there shows what it shows without a package control.
  it('gives nothing on the server, whatever is registered', () => {
    register();

    const Probe = () => createElement('span', null, useOpenPackagePanel() ? 'panel' : 'no panel');

    expect(renderToString(createElement(Probe))).toBe('<span>no panel</span>');
  });
});
