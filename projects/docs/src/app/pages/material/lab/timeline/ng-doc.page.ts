import type { NgDocPage } from '@ng-doc/core';
import {
  MuiTimeline,
  MuiTimelineContent,
  MuiTimelineItem,
  MuiTimelineSeparator,
} from 'ngx-mui-material/lab';
import Category from '../ng-doc.category';
import { TimelineAlternateDemo } from './demos/timeline-alternate-demo';
import { TimelineAlignmentDemo } from './demos/timeline-alignment-demo';
import { TimelineCustomDemo } from './demos/timeline-custom-demo';
import { TimelineOutlinedDemo } from './demos/timeline-outlined-demo';
import { TimelineReverseDemo } from './demos/timeline-reverse-demo';
import { TimelineBasicDemo } from './demos/timeline-basic-demo';
import { TimelineColorsDemo } from './demos/timeline-colors-demo';
import { TimelineLeftDemo } from './demos/timeline-left-demo';
import { TimelineOppositeDemo } from './demos/timeline-opposite-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Timeline' : 'Timeline',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  imports: [MuiTimelineItem, MuiTimelineSeparator, MuiTimelineContent],
  demos: {
    TimelineBasicDemo,
    TimelineLeftDemo,
    TimelineAlternateDemo,
    TimelineReverseDemo,
    TimelineColorsDemo,
    TimelineOutlinedDemo,
    TimelineOppositeDemo,
    TimelineCustomDemo,
    TimelineAlignmentDemo,
  },
  playgrounds: {
    TimelinePlayground: {
      target: MuiTimeline,
      template: `<ng-doc-selector position="right"><mui-timeline-item><mui-timeline-separator /><mui-timeline-content>One</mui-timeline-content></mui-timeline-item><mui-timeline-item><mui-timeline-separator /><mui-timeline-content>Two</mui-timeline-content></mui-timeline-item></ng-doc-selector>`,
    },
  },
};

export default page;
