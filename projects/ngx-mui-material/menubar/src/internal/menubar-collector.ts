import { InjectionToken } from '@angular/core';
import { ɵcreateCollector, type ɵCollectedChild } from 'ngx-mui-material';

/** Menus of `mui-menubar` register with this collector (ADR 0004). */
export const MENUBAR_COLLECTOR = ɵcreateCollector('menubar');

/** Entries of a menu, a group or a submenu (items, separators, groups, submenus) register with this collector. */
export const MENUBAR_ENTRY_COLLECTOR = ɵcreateCollector('menubar entries');

/** Radio items of a `mui-menubar-radio-group` register with this collector. */
export const MENUBAR_RADIO_COLLECTOR = ɵcreateCollector('menubar radio group');

/** What an entry provides, so its menu finds all of them in template order. */
export const MENUBAR_ENTRY = new InjectionToken<{ readonly child: ɵCollectedChild }>(
  'MUI menubar entry',
);

/** What a radio item provides, so its group finds all of them in template order. */
export const MENUBAR_RADIO_ITEM = new InjectionToken<{ readonly child: ɵCollectedChild }>(
  'MUI menubar radio item',
);
