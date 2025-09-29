import { useMutation } from "@tanstack/react-query";
import { useWriteContract } from 'wagmi';
import { waitForTransactionReceipt } from '@wagmi/core';

import REWARD_POOL_ABI from '@/abis/RewardPool.json'
import { wagmiAdapter } from "@/config/wagmi";
import config from "@/config";

export const useClaimReward = () => {
  const { writeContractAsync } = useWriteContract()
  const { mutateAsync: claimReward , isPending, isSuccess} = useMutation({
    mutationFn: async ({signature, amount, surveyId, referrer, refAmount}: {signature: string, amount: string, surveyId: string, referrer: string, refAmount: string}) => {
      console.log('claimReward', signature, amount, surveyId);
      console.log('REWARD_POOL_ADDRESS', config.REWARD_POOL_ADDRESS);
      const txHash: `0x${string}` = await writeContractAsync({
        address: config.REWARD_POOL_ADDRESS as `0x${string}`,
        abi: REWARD_POOL_ABI,
        functionName: 'claim',
        args: [amount, surveyId, referrer, refAmount, signature],
      })

      const receipt = await waitForTransactionReceipt(wagmiAdapter.wagmiConfig, {hash: txHash, pollingInterval: 1000})

      return receipt
    },
  });

  return {
    claimReward,
    isPending,
    isSuccess
  }
};