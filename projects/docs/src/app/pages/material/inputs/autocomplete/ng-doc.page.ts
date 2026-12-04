import type { NgDocPage } from '@ng-doc/core';
import { MuiAutocomplete } from 'ngx-mui-material/material';
import Category from '../ng-doc.category';
import { AutocompleteBasicDemo } from './demos/autocomplete-basic-demo';
import { AutocompleteOptionsDemo } from './demos/autocomplete-options-demo';
import { AutocompleteControllableStatesDemo } from './demos/autocomplete-controllable-states-demo';
import { AutocompleteFreeSoloDemo } from './demos/autocomplete-free-solo-demo';
import { AutocompleteGroupedDemo } from './demos/autocomplete-grouped-demo';
import { AutocompleteDisabledOptionsDemo } from './demos/autocomplete-disabled-options-demo';
import { AutocompleteMultipleDemo } from './demos/autocomplete-multiple-demo';
import { AutocompleteSizesDemo } from './demos/autocomplete-sizes-demo';
import { AutocompleteCustomOptionDemo } from './demos/autocomplete-custom-option-demo';
import { AutocompleteAsynchronousRequestsDemo } from './demos/autocomplete-asynchronous-requests-demo';
import { AutocompleteFormsDemo } from './demos/autocomplete-forms-demo';
import { AutocompleteFixedOptionsDemo } from './demos/autocomplete-fixed-options-demo';
import { AutocompleteCustomFilterDemo } from './demos/autocomplete-custom-filter-demo';
import { AutocompleteHighlightsDemo } from './demos/autocomplete-highlights-demo';
import { AutocompleteCheckboxesDemo } from './demos/autocomplete-checkboxes-demo';

const ru = process.env['DOCS_LOCALE'] === 'ru';

const page: NgDocPage = {
  title: ru ? 'Autocomplete' : 'Autocomplete',
  mdFile: ru ? './index.ru.md' : './index.md',
  category: Category,
  order: 13,
  demos: {
    AutocompleteFixedOptionsDemo,
    AutocompleteCustomFilterDemo,
    AutocompleteHighlightsDemo,
    AutocompleteCheckboxesDemo,
    AutocompleteBasicDemo,
    AutocompleteOptionsDemo,
    AutocompleteControllableStatesDemo,
    AutocompleteFreeSoloDemo,
    AutocompleteGroupedDemo,
    AutocompleteDisabledOptionsDemo,
    AutocompleteMultipleDemo,
    AutocompleteSizesDemo,
    AutocompleteCustomOptionDemo,
    AutocompleteAsynchronousRequestsDemo,
    AutocompleteFormsDemo,
  },
  playgrounds: {
    AutocompletePlayground: {
      target: MuiAutocomplete,
      template: `<ng-doc-selector label="Fruit" [options]="['Apple', 'Banana', 'Cherry']" />`,
    },
  },
};

export default page;
