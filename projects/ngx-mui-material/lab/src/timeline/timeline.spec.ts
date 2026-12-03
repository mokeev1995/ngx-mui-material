import { ChangeDetectionStrategy, Component } from '@angular/core';
import { describeWrapperContract } from '../../../test/contract';
import { renderHost } from '../../../test/render';
import { MuiTimelineConnector } from '../timeline-connector/timeline-connector';
import { MuiTimelineContent } from '../timeline-content/timeline-content';
import { MuiTimelineDot } from '../timeline-dot/timeline-dot';
import { MuiTimelineItem } from '../timeline-item/timeline-item';
import { MuiTimelineOppositeContent } from '../timeline-opposite-content/timeline-opposite-content';
import { MuiTimelineSeparator } from '../timeline-separator/timeline-separator';
import { MuiTimeline } from './timeline';

describeWrapperContract({
  wrapper: MuiTimeline,
  root: '.MuiTimeline-root',
  inputs: {
    position: ['left', 'right'],
  },
});

@Component({
  imports: [
    MuiTimeline,
    MuiTimelineItem,
    MuiTimelineSeparator,
    MuiTimelineDot,
    MuiTimelineConnector,
    MuiTimelineContent,
    MuiTimelineOppositeContent,
  ],
  template: `
    <mui-timeline position="alternate">
      <mui-timeline-item id="with">
        <mui-timeline-opposite-content>9:30</mui-timeline-opposite-content>
        <mui-timeline-separator>
          <mui-timeline-dot />
          <mui-timeline-connector />
        </mui-timeline-separator>
        <mui-timeline-content>Eat</mui-timeline-content>
      </mui-timeline-item>
      <mui-timeline-item id="without">
        <mui-timeline-separator><mui-timeline-dot /></mui-timeline-separator>
        <mui-timeline-content>Sleep</mui-timeline-content>
      </mui-timeline-item>
    </mui-timeline>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Steps {}

describe('MuiTimeline', () => {
  it('renders a list of items with their parts', async () => {
    const { el } = await renderHost(Steps);
    const list = el.querySelector('ul.MuiTimeline-root');
    expect(list?.querySelectorAll(':scope > li.MuiTimelineItem-root').length).toBe(2);
    expect(list?.querySelectorAll('.MuiTimelineDot-root').length).toBe(2);
    expect(list?.querySelectorAll('.MuiTimelineConnector-root').length).toBe(1);
  });

  it('puts the parts of an item in template order and finds the opposite content', async () => {
    const { el } = await renderHost(Steps);
    const items = el.querySelectorAll('li.MuiTimelineItem-root');
    expect(items[0]?.classList.contains('MuiTimelineItem-missingOppositeContent')).toBe(false);
    expect(items[1]?.classList.contains('MuiTimelineItem-missingOppositeContent')).toBe(true);
    const parts = [...(items[0]?.children ?? [])].map(
      (child) =>
        child.className.match(/MuiTimeline(?:OppositeContent|Separator|Content)-root/)?.[0],
    );
    expect(parts).toEqual([
      'MuiTimelineOppositeContent-root',
      'MuiTimelineSeparator-root',
      'MuiTimelineContent-root',
    ]);
  });

  it('gives the items the position of the timeline', async () => {
    const { el } = await renderHost(Steps);
    expect(el.querySelector('li.MuiTimelineItem-root')?.className).toContain(
      'MuiTimelineItem-positionAlternate',
    );
  });
});
