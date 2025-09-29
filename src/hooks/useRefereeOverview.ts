import { useQuery } from "@tanstack/react-query";

import config from "@/config";
import { useAuth } from "@/hooks/useAuth";
import { RefereeOverview } from "@/types/referee";

export const useRefereeOverview = () => {
  const { token } = useAuth();
  const { data, isLoading, error, refetch } = useQuery<RefereeOverview>({
    queryKey: ['referee-overview', token],
    queryFn: async () => {
      if (!token) {
        throw new Error('No token available');
      }
      const url = new URL('/api/v1/refs/overview', config.API_BASE_URL);
      const res = await fetch(url.toString(), {
        method: 'GET',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      const rsJson = await res.json();
      const refereeOverview: RefereeOverview = {
        id: rsJson.data.referee.id,
        username: rsJson.data.referee.username,
        avatar: rsJson.data.referee.avatar,
        email: rsJson.data.referee.email,
        phoneNumber: rsJson.data.referee.phone_number,
        totalBalance: rsJson.data.referee.total_balance,
        selfEarn: rsJson.data.referee.self_earn,
        refEarn: rsJson.data.referee.ref_earn,
        refCode: rsJson.data.referee.ref_code,
        stats: {
          streak: rsJson.data.referee.stats?.streak || 0,
          winRate: rsJson.data.referee.stats?.win_rate || 0,
          isCompletedTutorial: rsJson.data.referee.stats?.is_completed_tutorial || false,
        }
      };
      return refereeOverview;
    },
    enabled: !!token,
  });
  
  return {
    data,
    isLoading,
    error,
    refetch,
  };
};