import { useEffect } from 'react';
import { useConfig } from 'wagmi';
import { watchAccount } from 'wagmi/actions';

import { useAuthStore } from '@/store/useAuthStore';
import { useGlobalStore } from '@/store/useGlobalStore';

export function useAccountSync() {
  const config = useConfig();
  const { token, resetToken } = useAuthStore();
  const { setIsSignMessage } = useGlobalStore();

  useEffect(() => {
    const unwatch = watchAccount(config, {
      onChange: (account, prevAccount) => {
        if (
          prevAccount?.address &&
          account.address &&
          prevAccount.address !== account.address &&
          token
        ) {
          resetToken();
          setIsSignMessage(true);
        }
      },
    });
    return () => {
      unwatch();
    };
  }, [config, token, resetToken, setIsSignMessage]);
}
