import { InjectionToken } from '@angular/core';
import { ɵcreateCollector, type ɵCollectedChild } from 'ngx-mui-material';

/** Children of `mui-list` register with this collector (ADR 0004). */
export const LIST_COLLECTOR = ɵcreateCollector('list');

/** What a child of `mui-list` provides, so the list finds them all in template order. */
export const LIST_CHILD = new InjectionToken<{ readonly child: ɵCollectedChild }>('MUI list child');
