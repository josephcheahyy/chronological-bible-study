import type { BibleEvent } from './schema';
import { EARLY_EVENTS } from './eventsEarly';
import { LATE_OT_EVENTS } from './eventsLateOt';
import { NT_EVENTS } from './eventsNt';

export const EVENTS: BibleEvent[] = [
  ...EARLY_EVENTS,
  ...LATE_OT_EVENTS,
  ...NT_EVENTS,
];
