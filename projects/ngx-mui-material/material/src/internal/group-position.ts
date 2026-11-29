import { InjectionToken, computed, inject, type Signal } from '@angular/core';

/**
 * A MUI group that styles its buttons by position (`ButtonGroup`, `ToggleButtonGroup`). MUI counts
 * its React children for that, but each nested wrapper is its own portal, so MUI sees one child
 * (ADR 0004). The Angular group lists its buttons instead, and each button adds its position class.
 */
export interface GroupItems {
  /** The nested buttons, in template order (`contentChildren` of the item token). */
  readonly items: Signal<readonly unknown[]>;
}

/** Position class names of a MUI group (`buttonGroupClasses`, `toggleButtonGroupClasses`). */
interface PositionClasses {
  readonly firstButton: string;
  readonly middleButton: string;
  readonly lastButton: string;
}

/** The group a button belongs to. */
export const BUTTON_GROUP = new InjectionToken<GroupItems>('MuiButtonGroup');
/** Provided by the buttons of a `mui-button-group`. */
export const BUTTON_GROUP_ITEM = new InjectionToken<unknown>('MuiButtonGroup item');
/** The toggle group a toggle button belongs to. */
export const TOGGLE_BUTTON_GROUP = new InjectionToken<GroupItems>('MuiToggleButtonGroup');
/** Provided by the buttons of a `mui-toggle-button-group`. */
export const TOGGLE_BUTTON_GROUP_ITEM = new InjectionToken<unknown>('MuiToggleButtonGroup item');

/**
 * The position class of `item` in the enclosing group, or `undefined` outside a group or when it is
 * the only button (MUI's own rule). Call it in a field initializer of the button.
 */
export function injectGroupPosition(
  token: InjectionToken<GroupItems>,
  classes: PositionClasses,
  item: unknown,
): Signal<string | undefined> {
  const group = inject(token, { optional: true });
  return computed(() => {
    const items = group?.items() ?? [];
    const index = items.indexOf(item);
    if (index < 0 || items.length < 2) return undefined;
    if (index === 0) return classes.firstButton;
    return index === items.length - 1 ? classes.lastButton : classes.middleButton;
  });
}

/** Joins class names, skipping empty ones; `undefined` when none is left (MUI's default applies). */
export function joinClasses(...names: readonly (string | undefined)[]): string | undefined {
  return names.filter(Boolean).join(' ') || undefined;
}
