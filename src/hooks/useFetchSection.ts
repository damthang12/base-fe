import { useQuery } from '@tanstack/react-query';
import { useAccount } from 'wagmi';

import config from '@/config';
import { Section, SectionResponse } from '@/types/section';

export const useFetchSection = () => {
  const { address } = useAccount();
  const { data, isLoading, error, refetch } = useQuery<SectionResponse>({
    queryKey: ['get-sections', address],
    queryFn: async () => {
      const res = await fetch(`${config.API_BASE_URL}/api/v1/sections`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      const rsJson = await res.json();
      const sectionResponse: SectionResponse = {
        requestId: rsJson.request_id ?? '',
        data: Array.isArray(rsJson.data)
          ? rsJson.data.map(
            (section: {
              id: number
              name: string
              icon: string
              code: string
              is_hidden: boolean
              created_at: number
              updated_at: number
            }): Section => ({
              id: section.id,
              name: section.name,
              icon: section.icon,
              code: section.code,
              isHidden: section.is_hidden,
              createdAt: section.created_at,
              updatedAt: section.updated_at,
            })
          )
          : null,
      };
      return sectionResponse;
    },
  });
  return {
    data,
    isLoading,
    error,
    refetch,
  };
};