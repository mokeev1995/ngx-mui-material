import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  MuiTimeline,
  MuiTimelineConnector,
  MuiTimelineContent,
  MuiTimelineDot,
  MuiTimelineItem,
  MuiTimelineOppositeContent,
  MuiTimelineSeparator,
} from 'ngx-mui-material/lab';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-timeline-alternate-demo',
  imports: [
    MuiTimeline,
    MuiTimelineItem,
    MuiTimelineSeparator,
    MuiTimelineConnector,
    MuiTimelineContent,
    MuiTimelineDot,
    MuiTimelineOppositeContent,
  ],
  template: `
    <mui-timeline position="alternate">
      <mui-timeline-item>
        <mui-timeline-separator>
          <mui-timeline-dot />
          <mui-timeline-connector />
        </mui-timeline-separator>
        <mui-timeline-content>{{ t({ en: 'Eat', ru: 'Завтрак' }) }}</mui-timeline-content>
      </mui-timeline-item>
      <mui-timeline-item>
        <mui-timeline-separator>
          <mui-timeline-dot />
          <mui-timeline-connector />
        </mui-timeline-separator>
        <mui-timeline-content>{{ t({ en: 'Code', ru: 'Код' }) }}</mui-timeline-content>
      </mui-timeline-item>
      <mui-timeline-item>
        <mui-timeline-separator>
          <mui-timeline-dot />
        </mui-timeline-separator>
        <mui-timeline-content>{{ t({ en: 'Sleep', ru: 'Сон' }) }}</mui-timeline-content>
      </mui-timeline-item>
    </mui-timeline>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TimelineAlternateDemo {
  protected readonly t = t;
}
