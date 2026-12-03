import type { GridColDef } from '@mui/x-data-grid';
import { t } from '../../../i18n/i18n';

/** Rows shared by the Data Grid feature demos. */
export const people = [
  { id: 1, name: 'Ada Lovelace', role: 'Mathematician', age: 36 },
  { id: 2, name: 'Grace Hopper', role: 'Admiral', age: 85 },
  { id: 3, name: 'Alan Turing', role: 'Cryptanalyst', age: 41 },
  { id: 4, name: 'Margaret Hamilton', role: 'Engineer', age: 88 },
  { id: 5, name: 'Linus Torvalds', role: 'Maintainer', age: 55 },
  { id: 6, name: 'Barbara Jones', role: 'Professor', age: 86 },
  { id: 7, name: 'Dennis Thomas', role: 'Designer', age: 70 },
];

export type Person = (typeof people)[number];

/** A person by position, wrapping around. */
function pick(index: number): Person {
  return people.at(index % people.length) ?? (people[0] as Person);
}

/** `count` generated rows for the paging, virtualization and server demos. */
export function manyPeople(count: number): Person[] {
  return Array.from({ length: count }, (_, index) => ({
    id: index + 1,
    name: `${pick(index).name} ${Math.floor(index / people.length) + 1}`,
    role: pick(index * 3).role,
    age: 20 + ((index * 7) % 60),
  }));
}

/** Name, role and age columns with localized headers. */
export function personColumns(): GridColDef[] {
  return [
    { field: 'name', headerName: t({ en: 'Name', ru: 'Имя' }), flex: 1, minWidth: 140 },
    { field: 'role', headerName: t({ en: 'Role', ru: 'Роль' }), flex: 1, minWidth: 120 },
    { field: 'age', headerName: t({ en: 'Age', ru: 'Возраст' }), type: 'number', width: 100 },
  ];
}
