import { InjectionToken } from '@angular/core';
import { ɵcreateCollector, type ɵCollectedChild } from 'ngx-mui-material';

/** Items of `mui-timeline` register with this collector (ADR 0004). */
export const TIMELINE_COLLECTOR = ɵcreateCollector('timeline');

/** Parts of a `mui-timeline-item` (separator, content, opposite content) register with this collector. */
export const TIMELINE_ITEM_COLLECTOR = ɵcreateCollector('timeline item');

/** What a part of an item provides, so the item finds them all in template order. */
export const TIMELINE_ITEM_CHILD = new InjectionToken<{ readonly child: ɵCollectedChild }>(
  'MUI timeline item child',
);
