export type TestamentScope = 'OT' | 'Intertestamental' | 'NT';

export type DateCertainty = 'approximate' | 'debated' | 'well-attested';

export type ParallelTrack = 'main' | 'wisdom' | 'prophets' | 'gospels' | 'epistles';

export type ResearchCategory =
  | 'Archaeology'
  | 'Artifact'
  | 'Cultural Context'
  | 'Historical Parallel'
  | 'Textual Note';

export type IllustrationMotif =
  | 'creation'
  | 'eden'
  | 'flood'
  | 'babel'
  | 'ziggurat'
  | 'tent-journey'
  | 'job-suffering'
  | 'egypt-pyramid'
  | 'burning-bush'
  | 'exodus-sea'
  | 'sinai-tablets'
  | 'tabernacle'
  | 'conquest-wall'
  | 'judges-scroll'
  | 'crown-harp'
  | 'solomon-temple'
  | 'divided-kingdom'
  | 'prophets-fire'
  | 'exile-babylon'
  | 'cyrus-cylinder'
  | 'silent-years'
  | 'nativity-star'
  | 'galilee-ministry'
  | 'cross-empty-tomb'
  | 'pentecost-flame'
  | 'mediterranean-ship'
  | 'epistle-scroll'
  | 'patmos-vision';

export type RoleCategory =
  | 'Patriarch / Matriarch'
  | 'Deliverer / Leader'
  | 'King / Ruler'
  | 'Prophet'
  | 'Priest / Scribe'
  | 'Apostle / Disciple'
  | 'Key Figure';

export type BookCategory =
  | 'Law (Torah)'
  | 'History'
  | 'Wisdom & Poetry'
  | 'Major Prophets'
  | 'Minor Prophets'
  | 'Gospels'
  | 'Church History'
  | 'Pauline Epistles'
  | 'General Epistles'
  | 'Prophecy';

export interface Era {
  id: string;
  order: number;
  name: string;
  shortName: string;
  testament: TestamentScope;
  dateRangeLabel: string;
  /** Negative values represent BC, positive values represent AD */
  startYearBC: number;
  /** Negative values represent BC, positive values represent AD */
  endYearBC: number;
  color: string;
  summary: string;
  keyTheme: string;
  worldHistoryContext: string;
}

export interface ResearchNote {
  title: string;
  category: ResearchCategory;
  detail: string;
  sourceHint?: string;
}

export interface BibleEvent {
  id: string;
  eraId: string;
  chronologicalOrder: number;
  title: string;
  dateLabel: string;
  /** Negative = BC, positive = AD */
  yearEstimate: number;
  dateCertainty: DateCertainty;
  dateDebateNote?: string;
  parallelTrack: ParallelTrack;
  parallelTrackLabel?: string;
  scriptureRefs: string[];
  bookIds: string[];
  characterIds: string[];
  locationIds: string[];
  summary: string;
  whyItMatters: string;
  /** Offline-safe concise scripture excerpt or summary shown if API is unreachable */
  fallbackExcerpt: string;
  researchNotes: ResearchNote[];
  illustrationMotif: IllustrationMotif;
  imageCaption: string;
}

export interface Character {
  id: string;
  name: string;
  alsoKnownAs: string[];
  firstAppearanceOrder: number;
  firstAppearanceEventId: string;
  firstAppearanceRef: string;
  eraIds: string[];
  lifespanNote: string;
  /** Approximate active window for "Who Lived at the Same Time?" overlap */
  activeStartYear: number;
  activeEndYear: number;
  role: string;
  roleCategory: RoleCategory;
  shortBio: string;
  parents: string[];
  children: string[];
  keyEvents: string[];
}

export interface Book {
  id: string;
  name: string;
  testament: 'Old Testament' | 'New Testament';
  canonicalOrder: number;
  chronologicalOrder: number;
  category: BookCategory;
  eraIds: string[];
  writtenApprox: string;
  coversPeriod: string;
  whyOutOfOrderNote: string;
  chapters: number;
}

export interface Location {
  id: string;
  ancientName: string;
  modernName: string;
  region: string;
  lat: number;
  lng: number;
  significance: string;
  eventIds: string[];
}

export interface JourneyWaypoint {
  locationId: string;
  step: number;
  label: string;
  note: string;
}

export interface Journey {
  id: string;
  name: string;
  characterId: string;
  eraId: string;
  color: string;
  distanceApprox: string;
  summary: string;
  waypoints: JourneyWaypoint[];
}
