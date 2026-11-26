import {
  DEFAULT_COMMITTEES,
  DEFAULT_GALLERY,
  DEFAULT_MEMBERS,
  DEFAULT_NOTICES,
  DEFAULT_RANKINGS,
  DEFAULT_SCHEDULE,
  DEFAULT_SESSIONS,
  DEFAULT_SETTINGS,
  DEFAULT_SPONSORS,
} from '../constants/hardcodedData';
import {
  Committee,
  GalleryItem,
  Member,
  Notice,
  Ranking,
  ScheduleItem,
  Session,
  Sponsor,
} from '../types';

export interface DemoDatabaseState {
  sessions: Session[];
  schedule: ScheduleItem[];
  settings: Record<string, string>;
  categories: Committee[];
  gallery: GalleryItem[];
  notices: Notice[];
  culturalResults: Ranking[];
  members: Member[];
  sponsors: Sponsor[];
}

const STORAGE_KEY = 'harmonia_mun_demo_state_v1';

export function getInitialDemoState(): DemoDatabaseState {
  return {
    sessions: DEFAULT_SESSIONS,
    schedule: DEFAULT_SCHEDULE,
    settings: { ...DEFAULT_SETTINGS },
    categories: DEFAULT_COMMITTEES,
    gallery: DEFAULT_GALLERY,
    notices: DEFAULT_NOTICES,
    culturalResults: DEFAULT_RANKINGS,
    members: DEFAULT_MEMBERS,
    sponsors: DEFAULT_SPONSORS,
  };
}

export function loadDemoState(): DemoDatabaseState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getInitialDemoState();
    const parsed = JSON.parse(raw) as Partial<DemoDatabaseState>;
    const defaults = getInitialDemoState();
    return {
      sessions: Array.isArray(parsed.sessions) ? parsed.sessions : defaults.sessions,
      schedule: Array.isArray(parsed.schedule) ? parsed.schedule : defaults.schedule,
      settings: parsed.settings && typeof parsed.settings === 'object' ? { ...defaults.settings, ...parsed.settings } : defaults.settings,
      categories: Array.isArray(parsed.categories) ? parsed.categories : defaults.categories,
      gallery: Array.isArray(parsed.gallery) ? parsed.gallery : defaults.gallery,
      notices: Array.isArray(parsed.notices) ? parsed.notices : defaults.notices,
      culturalResults: Array.isArray(parsed.culturalResults) ? parsed.culturalResults : defaults.culturalResults,
      members: Array.isArray(parsed.members) ? parsed.members : defaults.members,
      sponsors: Array.isArray(parsed.sponsors) ? parsed.sponsors : defaults.sponsors,
    };
  } catch {
    return getInitialDemoState();
  }
}

export function saveDemoState(state: DemoDatabaseState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors in restricted environments
  }
}

export function clearDemoState(): DemoDatabaseState {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
  return getInitialDemoState();
}
