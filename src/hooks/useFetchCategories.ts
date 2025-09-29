import { useQuery } from '@tanstack/react-query';

import config from '@/config';
import { CategoriesResponse, Category } from '@/types/categories';
import { Pagination } from '@/types/global';

export const useFetchCategories = (
  sectionId?: number | string,
  pagination?: Pagination,
  order?: string,
  search?: string
) => {
  const { data, isLoading, error, refetch } = useQuery<CategoriesResponse>({
    queryKey: [
      'get-categories',
      sectionId ? String(sectionId) : 'all',
      pagination,
      order,
      search,
    ],
    queryFn: async () => {
      const url = new URL('/api/v1/categories', config.API_BASE_URL);
      if (
        sectionId !== undefined &&
        sectionId !== null &&
        String(sectionId).trim() !== ''
      ) {
        url.searchParams.set('sections', String(sectionId));
      }

      if (
        order !== undefined &&
        order !== null &&
        String(order).trim() !== ''
      ) {
        url.searchParams.set('sort', String(order));
      }
      if (
        search !== undefined &&
        search !== null &&
        String(search).trim() !== ''
      ) {
        url.searchParams.set('search', String(search));
      }
      url.searchParams.set('page', String(pagination?.page ?? 1));
      url.searchParams.set('limit', String(pagination?.limit ?? 10));

      const res = await fetch(url.toString(), {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      });

      const rsJson = await res.json();
      const categories: CategoriesResponse = {
        categories: Array.isArray(rsJson.data.categories)
          ? rsJson.data.categories.map(
              (section: {
                id: number;
                name: string;
                code: string;
                description: string;
                status: string;
                tags: string[];
                section_id: number;
                question_size: number;
                ac_size: number;
                session_time: number;
                created_at: number;
                updated_at: number;
              }): Category => ({
                id: section.id,
                name: section.name,
                code: section.code,
                description: section.description,
                status: section.status,
                tags: section.tags,
                sectionId: section.section_id,
                questionSize: section.question_size,
                acSize: section.ac_size,
                sessionTime: section.session_time,
                createdAt: section.created_at,
                updatedAt: section.updated_at,
              })
            )
          : null,

        page: rsJson.data.page,
        limit: rsJson.data.limit,
        total: rsJson.data.total,
      };

      return categories;
    },
  });
  return {
    data,
    isLoading,
    error,
    refetch,
  };
};
