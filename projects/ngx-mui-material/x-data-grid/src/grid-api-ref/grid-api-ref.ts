import { signal, type Signal } from '@angular/core';
import type { DataGridProps } from '@mui/x-data-grid';

/** The API object of the grid (`apiRef.current`). */
export type MuiGridApi = NonNullable<NonNullable<DataGridProps['apiRef']>['current']>;

/** What {@link injectGridApiRef} returns. */
export interface MuiGridApiRef {
  /** Pass it as `[apiRef]` of `mui-data-grid`; the grid fills `current`. */
  readonly apiRef: { current: MuiGridApi | null };
  /** `true` once the grid has filled `apiRef.current`. */
  readonly ready: Signal<boolean>;
}

/**
 * The reference to the grid's API object (MUI `useGridApiRef`). Call it in a field initializer and
 * pass `apiRef` to `mui-data-grid`; use `ready` to know when `apiRef.current` can be read.
 */
export function injectGridApiRef(): MuiGridApiRef {
  const ready = signal(false);
  let current: MuiGridApi | null = null;
  const apiRef = {
    get current() {
      return current;
    },
    set current(api: MuiGridApi | null) {
      current = api;
      ready.set(api !== null);
    },
  };
  return { apiRef, ready: ready.asReadonly() };
}
