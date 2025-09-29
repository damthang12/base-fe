import { RiTimerFlashFill } from '@remixicon/react';

import { Button } from '@/components/ui/button.tsx';
import CustomModal from '@/components/Modal/CustomModal.tsx';
import BorderGradientSvg from '@/components/Icons/BorderSvg.tsx';
import DiamondSvg from '@/components/Icons/DiamondSvg.tsx';
import { cn, formatDisplayedTokenAmount } from '@/lib/utils.ts';
import CompleteSvg from '@/components/Icons/CompleteSvg.tsx';

interface Props {
  open: boolean;
  onClose: () => void;
  error?: string | null;
  loading?: boolean;
  onClaim?: () => void;
  rewardAmount?: string;
}

export default function SurveyCompleteDialog(props: Props) {
  const { open, onClose, loading, onClaim, rewardAmount } = props;

  return (
    <CustomModal
      bgOverlay=""
      className="border-none bg-transparent"
      open={open}
      onClose={onClose}
      icon={<CompleteSvg />}
      showCloseButton={false}
    >
      <div>
        <p className="mt-4 text-center text-2xl font-semibold">
          Survey completed!
        </p>
        <p className="mb-4 text-center text-base text-zinc-400">
          Well done! You’ve successfully completed the survey, and your rewards
          are ready. Let’s check them out!
        </p>
      </div>
      <div className="relative h-[144px] w-full">
        <BorderGradientSvg className="pointer-events-none absolute inset-0 h-full w-full" />
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-4 p-4">
          <div className="flex w-full flex-col gap-3">
            <div className="relative flex h-10 items-center bg-zinc-900">
              <div className="flex h-10 w-full items-center justify-center bg-zinc-800 p-2">
                <div className="absolute top-0 left-0 h-2 w-3 bg-zinc-950 [clip-path:polygon(0_0,100%_0,0_100%)]" />
                <div className="flex w-full items-center justify-start gap-2">
                  <RiTimerFlashFill className="h-5 w-5 text-[#00B8DB]" />
                  <p className="mt-1 text-sm">Completion time</p>
                </div>
              </div>
              <div
                className="font-acromono h-10 w-full border border-zinc-800 p-3 text-right text-sm text-white"
                aria-live="polite"
              >
                <span className="text-zinc-500">1</span>
              </div>
            </div>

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
      <Button
        type="button"
        variant="default"
        onClick={onClaim}
        disabled={loading}
        className="font-acromono relative h-10 w-full rounded-none bg-orange-500 px-4 py-3 text-xs text-black uppercase hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <div className="absolute top-0 left-0 h-2 w-3 bg-zinc-900 [clip-path:polygon(0_0,100%_0,0_100%)]" />
        Claim rewards
      </Button>
    </CustomModal>
  );
}
