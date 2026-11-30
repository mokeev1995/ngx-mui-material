import { InjectionToken } from '@angular/core';
import { ɵcreateCollector, type ɵCollectedChild } from 'ngx-mui-material';

/** Children of `mui-breadcrumbs` register with this collector (ADR 0004). */
export const BREADCRUMBS_COLLECTOR = ɵcreateCollector('breadcrumbs');

/** What a child of `mui-breadcrumbs` provides, so the breadcrumbs find them all in template order. */
export const BREADCRUMBS_CHILD = new InjectionToken<{ readonly child: ɵCollectedChild }>(
  'MUI breadcrumbs child',
);
