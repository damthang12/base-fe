import { useQuery } from '@tanstack/react-query';
import { useAccount } from 'wagmi';

import config from '@/config';
import { useAuth } from '@/hooks/useAuth';
import { UserProfile } from '@/types/global';

export const useUserProfile = () => {
  const { address } = useAccount();
  const { token } = useAuth();
  const { data, isLoading, error, refetch } = useQuery<UserProfile>({
    queryKey: ['user-profile', address],
    queryFn: async () => {
      const res = await fetch(`${config.API_BASE_URL}/api/v1/profile`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      });

      const rsJsonProfile = await res.json();
      const profile: UserProfile = {
        avatar: rsJsonProfile.data.avatar,
        role: rsJsonProfile.data.role,
        id: rsJsonProfile.data.id,
        username: rsJsonProfile.data.username,
        email: rsJsonProfile.data.email,
        phoneNumber: rsJsonProfile.data.phone_number,
        refEarn: rsJsonProfile.data.ref_earn,
        refCode: rsJsonProfile.data.ref_code,
        selfEarn: rsJsonProfile.data.self_earn,
        status: rsJsonProfile.data.status,
        totalBalance: rsJsonProfile.data.total_balance,
        createdAt: rsJsonProfile.data.created_at,
        updatedAt: rsJsonProfile.data.updated_at,
        stats: {
          streak: rsJsonProfile.data.stats?.streak || 0,
          winRate: rsJsonProfile.data.stats?.win_rate || 0,
          isCompletedTutorial:
            rsJsonProfile.data.stats?.is_completed_tutorial || false,
        },
      };
      return profile;
    },
    refetchInterval: 1000 * 60 * 2,
  });
  return {
    data,
    isLoading,
    error,
    refetch,
  };
};
