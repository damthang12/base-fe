import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type SortKey = 'newest' | 'oldest' | 'popular' | 'title-asc' | 'title-desc';
export type Tag = 'QUIZ' | 'MEME' | 'SURVEY' | 'TRADING' | 'CRYPTO' | 'FUNNY';

type ExploreState = {
  search: string;
  sort: SortKey;
  tags: Tag[];
  page: number;
  limit: number;
  
  // actions
  setSearch: (v: string) => void;
  setSort: (v: SortKey) => void;
  toggleTag: (t: Tag) => void;
  setTags: (t: Tag[]) => void;
  clearFilters: () => void;    // chỉ clear tag + search
  resetAll: () => void;        // reset cả sort, page, filters
  setPage: (p: number) => void;
  setPerPage: (n: number) => void;
};

const initialState: Pick<ExploreState, 'search'|'sort'|'tags'|'page'|'limit'> = {
  search: '',
  sort: 'newest',
  tags: [],
  page: 1,
  limit: 12
};

export const useExploreStore = create<ExploreState>()(
  persist(
    (set, get) => ({
      ...initialState,
      
      setSearch: (v) => set({ search: v, page: 1 }), // đổi search → về page 1
      setSort: (v) => set({ sort: v, page: 1 }),
      toggleTag: (t) => {
        const tags = new Set(get().tags);
        // eslint-disable-next-line @typescript-eslint/no-unused-expressions
        tags.has(t) ? tags.delete(t) : tags.add(t);
        set({ tags: Array.from(tags), page: 1 });
      },
      setTags: (t) => set({ tags: t, page: 1 }),
      clearFilters: () => set({ search: '', tags: [], page: 1 }),
      resetAll: () => set({ ...initialState }),
      setPage: (p) => set({ page: p }),
      setPerPage: (n) => set({ limit: n, page: 1 }),
    }),
    {
      name: 'explore-store',
      partialize: (s) => ({
        search: s.search,
        sort: s.sort,
        tags: s.tags,
        limit: s.limit,
      }),
    }
  )
);
