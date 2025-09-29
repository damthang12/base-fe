import { useEffect, useState } from 'react';
import { useAppKitAccount } from '@reown/appkit/react';
import { useMutation } from '@tanstack/react-query';
import { Address } from 'viem';
import { useSignMessage } from 'wagmi';
import { useSearchParams } from 'react-router';

import config from '@/config';
import { useAuthStore } from '@/store/useAuthStore';
import { queryClient } from '@/config/wagmi';
import { UserProfile } from '@/types/global';

export const useAuth = () => {
  const params = useSearchParams();

  const {
    setToken,
    setRefreshToken,
    setExpiredAt,
    token,
    refreshToken,
    disconnect,
    expiredAt,
  } = useAuthStore();
  const { signMessageAsync } = useSignMessage();
  const { address, isConnected } = useAppKitAccount();
  const [refCode, setRefCode] = useState('');

  useEffect(() => {
    const [searchParams] = params;
    const ref = searchParams.get('ref');
    setRefCode(ref || '');
  }, [params]);

  const { mutateAsync, isPending: isLoggingIn } = useMutation({
    mutationFn: async () => {
      if (!isConnected) {
        throw new Error('User is not connected');
      }

      const requestedAt = Math.floor(Date.now() / 1000);

      const message = `auth-requestoYo${requestedAt}`;
      const signature = await signMessageAsync({
        message,
        account: address as Address,
      });

      const res = await fetch(`${config.API_BASE_URL}/auth`, {
        method: 'POST',
        body: JSON.stringify({
          request_by: address?.toLowerCase(),
          signature,
          ref_by: refCode,
          request_at: requestedAt,
        }),
        headers: {
          'Content-Type': 'application/json',
        },
      });

      const rsJson = await res.json();
      const { token, refresh_token, expired_at } = rsJson.data;

      const resProfile = await fetch(`${config.API_BASE_URL}/api/v1/profile`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      });

      const rsJsonProfile = await resProfile.json();
      const profile: UserProfile = {
        id: rsJsonProfile.data.id,
        username: rsJsonProfile.data.username,
        email: rsJsonProfile.data.email,
        phoneNumber: rsJsonProfile.data.phone_number,
        refEarn: rsJsonProfile.data.ref_earn,
        selfEarn: rsJsonProfile.data.self_earn,
        refCode: rsJsonProfile.data.ref_code,
        status: rsJsonProfile.data.status,
        totalBalance: rsJsonProfile.data.total_balance,
        createdAt: rsJsonProfile.data.created_at,
        updatedAt: rsJsonProfile.data.updated_at,
        avatar: rsJsonProfile.data.avatar,
        role: rsJsonProfile.data.role,
        stats: {
          streak: rsJsonProfile.data.stats?.streak || 0,
          winRate: rsJsonProfile.data.stats?.win_rate || 0,
          isCompletedTutorial:
            rsJsonProfile.data.stats?.is_completed_tutorial || false,
        },
      };
      queryClient.setQueryData(['user-profile', address], profile);

      setToken(token);
      setRefreshToken(refresh_token);
      setExpiredAt(expired_at);

      return true;
    },
  });

  const { mutateAsync: refreshNewToken, error: refreshNewTokenError } =
    useMutation({
      mutationFn: async () => {
        const res = await fetch(`${config.API_BASE_URL}/auth/refresh`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            refresh_token: refreshToken,
          }),
        });

        const rsJson = await res.json();
        const { token, refresh_token, expired_at } = rsJson.data;

        setToken(token);
        setRefreshToken(refresh_token);
        setExpiredAt(expired_at);

        return true;
      },
    });

  return {
    token,
    refreshToken,
    expiredAt,
    login: mutateAsync,
    refreshNewToken,
    refreshNewTokenError,
    isLoggingIn,
    disconnect,
  };
};
