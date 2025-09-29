import { Button } from '@/components/ui/button.tsx';
import CustomModal from '@/components/Modal/CustomModal.tsx';
import LogoSvg from '@/components/Icons/LogoSvg.tsx';

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function RewardDialog(props: Props) {
  const { open, onClose } = props;

  return (
    <CustomModal className="p-0" open={open} onClose={onClose}>
      <div className="bg-gradient-4 gap-4 flex items-center justify-center  text-zinc-950 w-full h-[206px]">
        
        <LogoSvg/>
        <span className="font-acromono text-5xl pt-3">50</span>
      </div>
      
      <div className="flex w-full flex-col items-center justify-center p-6">
        <div className=" ">
          <p className="mb-2 text-center text-2xl font-semibold">
            Congratulations!
          </p>
          <p className="mb-4 text-center text-base text-zinc-400">
            Great job! You’ve received rewards for completing your personal survey. We’ll use your answers to create a profile that’s customized for your journey. Let’s go!
          </p>
        </div>

        <Button
          type="button"
          variant="default"
          className="font-acromono relative h-10 w-full rounded-none bg-orange-500 px-4 py-3 text-xs text-black uppercase hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <div className="absolute top-0 left-0 h-2 w-3 bg-zinc-900 [clip-path:polygon(0_0,100%_0,0_100%)]" />
          {'claim it...'}
        </Button>
      </div>
    </CustomModal>
  );
}
