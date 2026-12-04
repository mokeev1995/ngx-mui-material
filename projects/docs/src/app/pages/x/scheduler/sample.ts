/** Events and resources shared by the Event Calendar demos: the current week, so a demo is never empty. */
const monday = (() => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
  return d;
})();

const at = (day: number, hour: number, minutes = 0) => {
  const d = new Date(monday);
  d.setDate(d.getDate() + day);
  d.setHours(hour, minutes);
  return d;
};

/** All-day events use `YYYY-MM-DD` strings; the end is the day after the last day. */
const ymd = (day: number) => {
  const d = at(day, 12);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};

export interface DemoEvent {
  id: string;
  title: string;
  start: Date | string;
  end: Date | string;
  resource?: string;
  allDay?: boolean;
}

export const makeEvents = (): DemoEvent[] => [
  { id: 'standup', title: 'Standup', start: at(0, 9), end: at(0, 9, 30), resource: 'team' },
  {
    id: 'review',
    title: 'Design review',
    start: at(1, 11),
    end: at(1, 12, 30),
    resource: 'design',
  },
  { id: 'lunch', title: 'Lunch with Ana', start: at(2, 13), end: at(2, 14), resource: 'personal' },
  { id: 'demo', title: 'Sprint demo', start: at(3, 15), end: at(3, 16), resource: 'team' },
  { id: 'trip', title: 'Conference', start: ymd(4), end: ymd(5), allDay: true },
];

export const RESOURCES = [
  { id: 'team', title: 'Team', eventColor: 'blue' as const },
  { id: 'design', title: 'Design', eventColor: 'purple' as const },
  { id: 'personal', title: 'Personal', eventColor: 'green' as const },
];

/** The first day shown by the demos. */
export const VISIBLE_DATE = at(2, 12);
