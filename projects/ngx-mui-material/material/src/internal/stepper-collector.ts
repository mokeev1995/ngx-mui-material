import { InjectionToken } from '@angular/core';
import { ɵcreateCollector, type ɵCollectedChild } from 'ngx-mui-material';

/** Steps of `mui-stepper` register with this collector (ADR 0004). */
export const STEPPER_COLLECTOR = ɵcreateCollector('stepper');

/** The connector of `mui-stepper` (`mui-step-connector`) registers with this collector. */
export const STEPPER_CONNECTOR_COLLECTOR = ɵcreateCollector('stepper connector');

/** Parts of a `mui-step` (label, button, content) register with this collector. */
export const STEP_COLLECTOR = ɵcreateCollector('step');

/** What a part of a step provides, so the step finds them all in template order. */
export const STEP_CHILD = new InjectionToken<{ readonly child: ɵCollectedChild }>('MUI step child');
