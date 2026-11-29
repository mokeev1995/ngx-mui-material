import type { NgDocPage } from '@ng-doc/core';
import { MuiAvatar } from 'ngx-mui-material/material';
import Category from '../ng-doc.category';
import { AvatarBasicDemo } from './demos/avatar-basic-demo';
import { AvatarLettersDemo } from './demos/avatar-letters-demo';
import { AvatarSizesDemo } from './demos/avatar-sizes-demo';
import { AvatarIconsDemo } from './demos/avatar-icons-demo';
import { AvatarVariantsDemo } from './demos/avatar-variants-demo';
import { AvatarFallbacksDemo } from './demos/avatar-fallbacks-demo';
import { AvatarGroupedDemo } from './demos/avatar-grouped-demo';
import { AvatarBadgeDemo } from './demos/avatar-badge-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Avatar' : 'Avatar',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  demos: {
    AvatarBasicDemo,
    AvatarLettersDemo,
    AvatarSizesDemo,
    AvatarIconsDemo,
    AvatarVariantsDemo,
    AvatarFallbacksDemo,
    AvatarGroupedDemo,
    AvatarBadgeDemo,
  },
  playgrounds: {
    AvatarPlayground: {
      target: MuiAvatar,
      template: `<ng-doc-selector>R</ng-doc-selector>`,
    },
  },
};

export default page;
