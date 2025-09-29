import { useQuery } from '@tanstack/react-query';

import { useAuth } from './useAuth';

import config from '@/config';

export const useFetchReferee = () => {
  const { token } = useAuth();
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ['get-referee', token],
    queryFn: async () => {
      const url = new URL('/api/v1/refs', config.API_BASE_URL);

      const res = await fetch(url.toString(), {
        method: 'GET',
        headers: { 'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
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