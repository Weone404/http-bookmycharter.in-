import type { SiteImageName } from './site-images.generated';

/**
 * What the quote form offers, in one place, so the form and the server agree
 * on every value and label.
 *
 * Seat ranges are the spread of typical cabin configurations in
 * aircraft.generated.ts (fleet-details.md), grouped by class and by engine
 * count. They are shown as "usually", never as a promise for a given tail.
 */
export type CraftId = 'jet' | 'helicopter' | 'aircraft';

export interface CraftClass {
  readonly id: string;
  readonly label: string;
  /** Short line under the label: seats and what it suits. */
  readonly hint: string;
  /** Upper end of the typical range, for the passenger hint. */
  readonly seatsMax: number;
}

export interface Craft {
  readonly id: CraftId;
  readonly label: string;
  readonly line: string;
  readonly image: SiteImageName;
  /** The value the request API and the CRM already know. */
  readonly preference: 'private-jet' | 'helicopter' | 'turboprop';
  readonly classes: readonly CraftClass[];
  /** "Twin-engine helicopter": how the class reads in the CRM note. */
  readonly noun: string;
}

export const UNSURE_CLASS = 'help-me-choose';

export const CRAFTS: readonly Craft[] = [
  {
    id: 'jet',
    label: 'Private jet',
    line: 'Fastest between airports, city to city',
    image: 'group-private-jets',
    preference: 'private-jet',
    noun: 'jet',
    classes: [
      { id: 'light-jet', label: 'Light jet', hint: 'Usually 5–9 seats · short city pairs', seatsMax: 9 },
      { id: 'midsize-jet', label: 'Midsize jet', hint: 'Usually 7–9 seats · longer domestic hops', seatsMax: 9 },
      { id: 'super-midsize-jet', label: 'Super-midsize jet', hint: 'Usually 8–10 seats · roomier cabin', seatsMax: 10 },
      { id: 'large-jet', label: 'Large jet', hint: 'Usually 8–16 seats · long range', seatsMax: 16 },
    ],
  },
  {
    id: 'helicopter',
    label: 'Helicopter',
    line: 'No runway needed: venues, hills, helipads',
    image: 'group-helicopters',
    preference: 'helicopter',
    noun: 'helicopter',
    classes: [
      { id: 'single-engine-helicopter', label: 'Single engine', hint: 'Usually 4–7 seats · short hops and hills', seatsMax: 7 },
      { id: 'twin-engine-helicopter', label: 'Twin engine', hint: 'Usually 5–12 seats · city helipads, VIP, medical', seatsMax: 12 },
    ],
  },
  {
    id: 'aircraft',
    label: 'Aircraft',
    line: 'Turboprop comfort for smaller airports',
    image: 'group-turboprops',
    preference: 'turboprop',
    noun: 'turboprop aircraft',
    classes: [
      { id: 'single-engine-aircraft', label: 'Single engine', hint: 'Usually 6–9 seats · short regional routes', seatsMax: 9 },
      { id: 'twin-engine-aircraft', label: 'Twin engine', hint: 'Usually 5–11 seats · regional and group trips', seatsMax: 11 },
    ],
  },
];

export interface PurposeOption {
  readonly id: string;
  readonly label: string;
}

/** Most-asked first. "other" opens a short text box. */
export const HELICOPTER_PURPOSES: readonly PurposeOption[] = [
  { id: 'wedding', label: 'Wedding' },
  { id: 'flower-shower', label: 'Flower shower' },
  { id: 'pilgrimage', label: 'Char Dham & pilgrimage' },
  { id: 'vip-arrival', label: 'VIP arrival' },
  { id: 'medical', label: 'Air ambulance' },
  { id: 'film-and-aerial', label: 'Film & aerial shoot' },
  { id: 'other', label: 'Something else' },
];

export const PLANE_PURPOSES: readonly PurposeOption[] = [
  { id: 'corporate', label: 'Business trip' },
  { id: 'leisure', label: 'Family & leisure' },
  { id: 'wedding', label: 'Wedding' },
  { id: 'medical', label: 'Air ambulance' },
  { id: 'election', label: 'Election campaign' },
  { id: 'other', label: 'Something else' },
];

/** Every purpose value the API accepts, with the label the desk reads. */
export const PURPOSE_LABEL: Readonly<Record<string, string>> = {
  corporate: 'Business trip',
  leisure: 'Family & leisure',
  wedding: 'Wedding',
  medical: 'Air ambulance',
  'film-and-aerial': 'Film & aerial shoot',
  pilgrimage: 'Char Dham & pilgrimage',
  event: 'Event',
  'flower-shower': 'Flower shower',
  'vip-arrival': 'VIP arrival',
  election: 'Election campaign',
  other: 'Other',
};

export const CLASS_LABEL: Readonly<Record<string, string>> = Object.fromEntries([
  ...CRAFTS.flatMap((craft) =>
    craft.classes.map((c) => [
      c.id,
      craft.id === 'jet' ? c.label : `${c.label.replace(' engine', '-engine')} ${craft.noun}`,
    ]),
  ),
  [UNSURE_CLASS, 'Not sure, desk to recommend'],
]);

export const LOCAL_FLIGHT = 'Local flight, back to pick-up';

/** Call slots offered in the scheduler, IST. Matches the desk's 9 am to 8 pm day. */
export const CALL_DAY = { firstHour: 9, lastSlot: '19:30', days: 14 } as const;
