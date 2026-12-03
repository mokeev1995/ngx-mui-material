import { t } from '../../../i18n/i18n';

/** An item of the sample file tree. */
export interface FileItem {
  id: string;
  label: string;
  children?: FileItem[];
}

/** Shared data of the Tree View demos: a small file tree with stable ids. */
export const FILES: FileItem[] = [
  {
    id: 'docs',
    label: t({ en: 'Documents', ru: 'Документы' }),
    children: [
      { id: 'cv', label: t({ en: 'CV', ru: 'Резюме' }) },
      { id: 'letters', label: t({ en: 'Letters', ru: 'Письма' }) },
    ],
  },
  {
    id: 'pics',
    label: t({ en: 'Pictures', ru: 'Картинки' }),
    children: [
      { id: 'holiday', label: t({ en: 'Holiday', ru: 'Отпуск' }) },
      { id: 'family', label: t({ en: 'Family', ru: 'Семья' }) },
    ],
  },
  { id: 'notes', label: t({ en: 'Notes', ru: 'Заметки' }) },
];
