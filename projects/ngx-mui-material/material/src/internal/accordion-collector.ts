import { InjectionToken } from '@angular/core';
import { ɵcreateCollector, type ɵCollectedChild } from 'ngx-mui-material';

/** Children of `mui-accordion` register with this collector (ADR 0004). */
export const ACCORDION_COLLECTOR = ɵcreateCollector('accordion');

/** What a child of `mui-accordion` provides, so the accordion finds them all in template order. */
export const ACCORDION_CHILD = new InjectionToken<{ readonly child: ɵCollectedChild }>(
  'MUI accordion child',
);
