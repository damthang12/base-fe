import { useQuery } from '@tanstack/react-query';

import config from '@/config';
import { useAuth } from '@/hooks/useAuth.ts';

export const useAsset = (code?: string) => {
  const {token} = useAuth();
  
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ['get-asset-by-code', (code ?? '').trim()],
    enabled: code !== undefined && code !== null && String(code).trim() !== '',
    queryFn: async ({signal}) => {
      const path = `/assets/${encodeURIComponent(code!)}.jpg`;
      const url = new URL(path, config.API_BASE_URL);

      const res = await fetch(url.toString(), {
        method: 'GET',
        headers: {
          Accept: 'image/*,application/json',
          Authorization: `Bearer ${token}`
        },
        signal
      });
      const rsJson = await res.json();
      console.log(rsJson);

      return rsJson;
    },
  });
  return {
    data,
    isLoading,
    error,
    refetch,
  };
};