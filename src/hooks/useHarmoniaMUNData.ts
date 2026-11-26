import { useCallback, useState } from 'react';
import {
  clearDemoState,
  DemoDatabaseState,
  loadDemoState,
  saveDemoState,
} from '../lib/demoStore';
import { Profile } from '../types';

export type DemoTableName =
  | 'matches'
  | 'schedule'
  | 'committees'
  | 'members'
  | 'sponsors'
  | 'notices'
  | 'gallery'
  | 'rankings';

const TABLE_TO_KEY: Record<DemoTableName, keyof Omit<DemoDatabaseState, 'settings'>> = {
  matches: 'sessions',
  schedule: 'schedule',
  committees: 'categories',
  members: 'members',
  sponsors: 'sponsors',
  notices: 'notices',
  gallery: 'gallery',
  rankings: 'culturalResults',
};

const DEMO_ADMIN_PROFILE: Profile = {
  id: 'demo-secretariat-admin',
  email: 'secretariat@harmoniamun.org',
  is_super_admin: true,
  created_at: '2026-04-01T00:00:00Z',
};

export function useHarmoniaMUNData() {
  const [state, setState] = useState<DemoDatabaseState>(() => loadDemoState());
  const [isRefreshing, setIsRefreshing] = useState(false);

  const commit = useCallback((updater: (prev: DemoDatabaseState) => DemoDatabaseState) => {
    setState((prev) => {
      const next = updater(prev);
      saveDemoState(next);
      return next;
    });
  }, []);

  const refresh = useCallback(() => {
    setIsRefreshing(true);
    setState(loadDemoState());
    setIsRefreshing(false);
  }, []);

  const addRecord = useCallback(
    (table: DemoTableName, record: Record<string, any>) => {
      const key = TABLE_TO_KEY[table];
      commit((prev) => {
        const list = prev[key] as any[];
        const nextId =
          table === 'committees'
            ? record.id || `${(record.slug || 'council').toLowerCase()}-${Date.now()}`
            : list.reduce((max, item) => Math.max(max, Number(item.id) || 0), 0) + 1;

        const newItem = {
          created_at: new Date().toISOString(),
          ...record,
          id: record.id ?? nextId,
        };

        return {
          ...prev,
          [key]: table === 'notices' || table === 'rankings' ? [newItem, ...list] : [...list, newItem],
        };
      });
    },
    [commit]
  );

  const updateRecord = useCallback(
    (table: DemoTableName, id: string | number, updates: Record<string, any>) => {
      const key = TABLE_TO_KEY[table];
      commit((prev) => ({
        ...prev,
        [key]: (prev[key] as any[]).map((item) =>
          item.id === id ? { ...item, ...updates } : item
        ),
      }));
    },
    [commit]
  );

  const deleteRecord = useCallback(
    (table: DemoTableName, id: string | number) => {
      const key = TABLE_TO_KEY[table];
      commit((prev) => ({
        ...prev,
        [key]: (prev[key] as any[]).filter((item) => item.id !== id),
      }));
    },
    [commit]
  );

  const upsertSetting = useCallback(
    (keyName: string, val: string) => {
      commit((prev) => ({
        ...prev,
        settings: {
          ...prev.settings,
          [keyName]: val,
        },
      }));
    },
    [commit]
  );

  const resetDemoData = useCallback(() => {
    const fresh = clearDemoState();
    setState(fresh);
  }, []);

  return {
    sessions: state.sessions,
    schedule: state.schedule,
    settings: state.settings,
    categories: state.categories,
    gallery: state.gallery,
    notices: state.notices,
    culturalResults: state.culturalResults,
    members: state.members,
    sponsors: state.sponsors,
    profile: DEMO_ADMIN_PROFILE,
    loading: false,
    isRefreshing,
    error: null as string | null,
    refresh,
    addRecord,
    updateRecord,
    deleteRecord,
    upsertSetting,
    resetDemoData,
  };
}
