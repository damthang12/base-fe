import { useSwitchChain } from 'wagmi';
import { toast } from 'sonner';

import ErrorSvg from '../Icons/ErrorSvg';

import { Button } from '@/components/ui/button.tsx';
import CustomModal from '@/components/Modal/CustomModal.tsx';
import { useGlobalStore } from '@/store/useGlobalStore';
import { u2uNetwork } from '@/config/wagmi';

export default function SwitchNetworkDialog() {
  const { isSwitchNetwork, setIsSwitchNetwork } = useGlobalStore();
  const { switchChainAsync, isPending } = useSwitchChain();

  const handleSwitchNetwork = async () => {
    try {
      await switchChainAsync({ chainId: u2uNetwork.id });
      toast.success('Switched network successfully');
    } catch (err) {
      console.error('❌ Switch failed:', err);
      toast.error('Failed to switch network');
    }
  };

  return (
    <CustomModal
      bgOverlay="bg-black/30 blur-md"
      open={isSwitchNetwork}
      onClose={() => setIsSwitchNetwork(false)}
      icon={<ErrorSvg />}
    >
      <div className="flex w-full flex-col items-center justify-center">
        <div>
          <p className="mb-2 text-center text-2xl font-semibold">
            Wrong network
          </p>
          <p className="mb-4 text-center text-base text-zinc-400">
            You’re connecting the wrong network. Please connect to Nebulas
            Testnet to continue
          </p>
        </div>

        <div className="gradient-border mb-6 flex w-full flex-col gap-1 rounded-lg bg-zinc-950 p-3">
          <p className="font-acromono text-sm text-zinc-400 uppercase">Name</p>
          <p className="text-sm text-zinc-50">{u2uNetwork.name}</p>
        </div>

        <Button
          type="button"
          variant="default"
          onClick={handleSwitchNetwork}
          disabled={isPending}
          className="font-acromono relative h-10 w-full rounded-none bg-orange-500 px-4 py-3 text-xs text-black uppercase hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <div className="absolute top-0 left-0 h-2 w-3 bg-zinc-900 [clip-path:polygon(0_0,100%_0,0_100%)]" />
          {isPending ? 'Loading...' : 'switch network'}
        </Button>
      </div>
    </CustomModal>
  );
}
