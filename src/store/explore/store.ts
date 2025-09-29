// src/store/explore/index.ts
import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

import type { ExploreActions, ExploreState } from './types';

const DEFAULT_STATE: ExploreState = {
  filters: {
    type: '',
    tag: '',
    page: 1,
    limit: 10,
    order: '',
    orderBy: 'all',
  },
};

export const useExploreStore = create<ExploreState & ExploreActions>()(
  devtools(
    set => ({
      ...DEFAULT_STATE,

      setFilters: filters => set({ filters }),

      updateFilters: patch =>
        set(state => ({
          filters: {
            ...state.filters,
            ...patch,
          },
        })),

      resetFilters: () => set(DEFAULT_STATE),
    }),
    {
      name: 'explore-filter',
    }
  )
);
