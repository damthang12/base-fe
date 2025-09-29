import { useEffect } from 'react';
import { useAccount, useConfig } from 'wagmi';

import { useGlobalStore } from '@/store/useGlobalStore';
import { u2uNetwork } from '@/config/wagmi';

export function useNetworkSync() {
  const config = useConfig();
  const { chainId } = useAccount();
  const { setIsSwitchNetwork } = useGlobalStore();

  useEffect(() => {
    if (chainId !== u2uNetwork.id) {
      setIsSwitchNetwork(true);
    } else {
      setIsSwitchNetwork(false);
    }
  }, [config, setIsSwitchNetwork, chainId]);
}
