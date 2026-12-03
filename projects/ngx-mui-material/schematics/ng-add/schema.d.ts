/** Options of `ng add ngx-mui-material` (see schema.json). */
export interface Schema {
  project?: string;
  packages: readonly string[];
  theme: 'light' | 'dark' | 'system';
  cssBaseline: boolean;
  font: 'fontsource' | 'google-fonts' | 'none';
  icons: boolean;
  formErrors: boolean;
  dateAdapter: 'dayjs' | 'date-fns' | 'luxon' | 'moment';
  strictMode: boolean;
}
