import {
  DestroyRef,
  ElementRef,
  InjectionToken,
  computed,
  inject,
  signal,
  type Signal,
} from '@angular/core';

/**
 * The buttons of a MUI group that styles them by position (`ButtonGroup`, `ToggleButtonGroup`).
 * MUI counts its React children for that, but each nested wrapper is its own portal, so MUI sees
 * one child (ADR 0004, addendum). Buttons register their host element here instead, also from
 * inside other components, and get their position in DOM order.
 */
export class GroupItems {
  private readonly registered = signal<readonly Element[]>([]);

  /**
   * @param moves - the group's `contentChildren` of the item token: read so that buttons moved by
   * `@for` (without being created or destroyed) are ordered again.
   */
  constructor(private readonly moves: Signal<readonly unknown[]>) {}

  /** The registered host elements, in DOM order. */
  readonly items = computed(() => {
    this.moves();
    return [...this.registered()].sort((a, b) =>
      a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1,
    );
  });

  /** Registers a button's host; returns the function that unregisters it. */
  add(host: Element): () => void {
    this.registered.update((items) => [...items, host]);
    return () => this.registered.update((items) => items.filter((item) => item !== host));
  }
}

/** Position class names of a MUI group (`buttonGroupClasses`, `toggleButtonGroupClasses`). */
interface PositionClasses {
  readonly firstButton: string;
  readonly middleButton: string;
  readonly lastButton: string;
}

/** The buttons of the `mui-button-group` a button belongs to. */
export const BUTTON_GROUP = new InjectionToken<GroupItems>('MuiButtonGroup');
/** Provided by the buttons of a `mui-button-group`, so the group sees them move. */
export const BUTTON_GROUP_ITEM = new InjectionToken<unknown>('MuiButtonGroup item');
/** The buttons of the `mui-toggle-button-group` a toggle button belongs to. */
export const TOGGLE_BUTTON_GROUP = new InjectionToken<GroupItems>('MuiToggleButtonGroup');
/** Provided by the buttons of a `mui-toggle-button-group`, so the group sees them move. */
export const TOGGLE_BUTTON_GROUP_ITEM = new InjectionToken<unknown>('MuiToggleButtonGroup item');

/**
 * Registers the current button with the enclosing group and returns its position class, or
 * `undefined` outside a group or when it is the only button (MUI's own rule). Call it in a field
 * initializer of the button.
 */
export function injectGroupPosition(
  token: InjectionToken<GroupItems>,
  classes: PositionClasses,
): Signal<string | undefined> {
  const group = inject(token, { optional: true });
  const host = inject(ElementRef).nativeElement as Element;
  if (group) inject(DestroyRef).onDestroy(group.add(host));
  return computed(() => {
    const items = group?.items() ?? [];
    const index = items.indexOf(host);
    if (index < 0 || items.length < 2) return undefined;
    if (index === 0) return classes.firstButton;
    return index === items.length - 1 ? classes.lastButton : classes.middleButton;
  });
}

/** Joins class names, skipping empty ones; `undefined` when none is left (MUI's default applies). */
export function joinClasses(...names: readonly (string | undefined)[]): string | undefined {
  return names.filter(Boolean).join(' ') || undefined;
}
