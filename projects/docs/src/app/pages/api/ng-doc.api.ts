import type { NgDocApi } from '@ng-doc/core';

/** API reference: one scope per entry point (the entry-point schematic adds new ones). */
const api: NgDocApi = {
  title: 'API',
  order: 7,
  scopes: [
    {
      name: 'ngx-mui-material',
      route: 'core',
      include: 'projects/ngx-mui-material/src/public-api.ts',
    },
    {
      name: 'ngx-mui-material/testing',
      route: 'testing',
      include: 'projects/ngx-mui-material/testing/src/public-api.ts',
    },
    {
      name: 'ngx-mui-material/material',
      route: 'material',
      include: 'projects/ngx-mui-material/material/src/public-api.ts',
    },
    {
      name: 'ngx-mui-material/menubar',
      route: 'menubar',
      include: 'projects/ngx-mui-material/menubar/src/public-api.ts',
    },
    {
      name: 'ngx-mui-material/router',
      route: 'router',
      include: 'projects/ngx-mui-material/router/src/public-api.ts',
    },
    {
      name: 'ngx-mui-material/lab',
      route: 'lab',
      include: 'projects/ngx-mui-material/lab/src/public-api.ts',
    },
    {
      name: 'ngx-mui-material/x-data-grid',
      route: 'x-data-grid',
      include: 'projects/ngx-mui-material/x-data-grid/src/public-api.ts',
    },
    {
      name: 'ngx-mui-material/x-date-pickers',
      route: 'x-date-pickers',
      include: 'projects/ngx-mui-material/x-date-pickers/src/public-api.ts',
    },
    {
      name: 'ngx-mui-material/x-charts',
      route: 'x-charts',
      include: 'projects/ngx-mui-material/x-charts/src/public-api.ts',
    },
    {
      name: 'ngx-mui-material/x-tree-view',
      route: 'x-tree-view',
      include: 'projects/ngx-mui-material/x-tree-view/src/public-api.ts',
    },
    {
      name: 'ngx-mui-material/x-scheduler',
      route: 'x-scheduler',
      include: 'projects/ngx-mui-material/x-scheduler/src/public-api.ts',
    },
    {
      name: 'ngx-mui-material/x-chat',
      route: 'x-chat',
      include: 'projects/ngx-mui-material/x-chat/src/public-api.ts',
    },
    {
      name: 'ngx-mui-material/number-field',
      route: 'number-field',
      include: 'projects/ngx-mui-material/number-field/src/public-api.ts',
    },
    // <api-scopes>
  ],
};

export default api;
