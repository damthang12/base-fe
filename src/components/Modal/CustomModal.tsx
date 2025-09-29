import { X } from 'lucide-react';

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogOverlay,
} from '@/components/ui/dialog.tsx';
import { cn } from '@/lib/utils.ts';
import BG_IMAGE from '@/assets/images/bg-reward.png';

interface Props {
  open: boolean;
  onClose: () => void;
  children?: React.ReactNode;
  icon?: React.ReactNode;
  className?: string;
  isPolygon?: boolean;
  bgOverlay?: string;
  showCloseButton?: boolean
}

export default function CustomModal(props: Props) {
  const { open, onClose, children, icon, className, isPolygon, bgOverlay, showCloseButton } =
    props;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogOverlay  className={cn('', `${bgOverlay}`)} >
        <div className="absolute flex items-center justify-center inset-0 z-0">
          <img
            src={BG_IMAGE}
            alt="bg"
            className="h-full w-full object-cover"
          />
        </div>
      </DialogOverlay>
     
      <DialogContent
        showCloseButton={false}
        className={cn(
          'group flex w-full flex-col items-center justify-center rounded-none border border-zinc-800 bg-zinc-900 pt-20 text-white ',
          `${className}`
        )}
      >
        
       
        {showCloseButton &&
          <DialogClose
            className="absolute top-2 right-2 z-10 inline-flex size-8 items-center justify-center rounded-none !border-0 hover:bg-white/10"
            asChild
          >
            <button aria-label="Close">
              <X className="size-6" />
            </button>
          </DialogClose>
        }
      
        {isPolygon && (
          <>
            <div className="absolute -top-[1px] -left-[1px] z-10 h-[28px] w-[32px] bg-zinc-800 [clip-path:polygon(0_0,100%_0,0_100%)]" />
            <div className="absolute -top-[6px] -left-[2px] z-20 h-8 w-9 bg-black/80 [clip-path:polygon(0_0,100%_0,0_100%)]" />
          </>
        )}
        <DialogHeader className="absolute -top-16">{icon}</DialogHeader>
        {children}
      </DialogContent>
    </Dialog>
  );
}
