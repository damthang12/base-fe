import { Explore } from '@/types/api.params.ts';

export interface ExploreState {
  filters: Explore;
}

export interface ExploreActions {
  setFilters: (filters: Explore) => void;
  updateFilters: (filters: Partial<Explore>) => void;
  resetFilters: () => void;
}
