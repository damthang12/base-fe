import { Link } from 'react-router';

import { Button } from '@/components/ui/button.tsx';
import CustomModal from '@/components/Modal/CustomModal.tsx';
import RewardSvg from '@/components/Icons/RewardSvg.tsx';
import BorderGradientSmSvg from '@/components/Icons/BorderSmSvg.tsx';
import DiamondSvg from '@/components/Icons/DiamondSvg.tsx';
import { cn, formatDisplayedTokenAmount } from '@/lib/utils.ts';

interface Props {
  open: boolean;
  onClose: () => void;
  error?: string | null;
  rewardAmount?: string;
}

export default function RewardCompleteDialog(props: Readonly<Props>) {
  const { open, onClose, rewardAmount } = props;

  return (
    <CustomModal
      bgOverlay=""
      className="border-none bg-transparent"
      open={open}
      onClose={onClose}
      icon={<RewardSvg />}
      showCloseButton={false}
    >
      <div>
        <p className="mt-4 text-center text-2xl font-semibold">
          We’re sending your rewards
        </p>
        <p className="mb-4 text-center text-base text-zinc-400">
          Your rewards are on the way! The transfer is being processed and will
          be completed soon.
        </p>
      </div>
      <div className="relative h-[80px] w-full">
        <BorderGradientSmSvg className="pointer-events-none absolute inset-0 h-full w-full" />
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center p-4">
          <div className="flex w-full flex-col gap-3">
            <div className="relative flex h-10 items-center bg-zinc-900">
              <div className="flex h-10 w-full items-center justify-center bg-zinc-800 p-2">
                <div className="absolute top-0 left-0 h-2 w-3 bg-zinc-950 [clip-path:polygon(0_0,100%_0,0_100%)]" />
                <div className="flex w-full items-center justify-start gap-2">
                  <DiamondSvg className={cn('h-5 w-5 fill-[#00B8DB]')} />
                  <p className="mt-1 text-sm">Reward</p>
                </div>
              </div>
              <div
                className="font-acromono h-10 w-full border border-zinc-800 p-3 text-right text-sm text-white"
                aria-live="polite"
              >
                <span className="text-zinc-500">
                  {formatDisplayedTokenAmount(rewardAmount)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="flex w-full items-center justify-between gap-4">
        <Button
          type="button"
          variant="default"
          disabled
          className="font-acromono relative h-10 w-[48%] rounded-none bg-zinc-800 px-4 py-3 text-xs text-white uppercase hover:bg-zinc-900 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <div className="absolute top-0 left-0 h-2 w-3 bg-zinc-950 [clip-path:polygon(0_0,100%_0,0_100%)]" />
          view history
        </Button>
        <Link
          to="/"
          type="button"
          className="font-acromono relative flex h-10 w-[48%] items-center justify-center rounded-none bg-zinc-800 px-4 py-3 text-xs text-white uppercase hover:bg-zinc-900 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <div className="absolute top-0 left-0 h-2 w-3 bg-zinc-950 [clip-path:polygon(0_0,100%_0,0_100%)]" />
          back to home
        </Link>
      </div>
    </CustomModal>
  );
}
