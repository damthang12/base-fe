import { useState } from 'react';
import { RiFlashlightFill } from '@remixicon/react';

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  TooltipProvider,
} from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';

export default function Bonus() {
  const [open, setOpen] = useState(false);

  return (
    <TooltipProvider>
      <Tooltip open={open} onOpenChange={setOpen}>
        <TooltipTrigger asChild>
          <div className="group relative flex cursor-pointer items-center md:h-10 md:bg-zinc-900">
            <div
              className={cn(
                'relative flex items-center justify-center p-2 transition-colors md:h-10 md:p-3',
                open
                  ? 'bg-yellow-500'
                  : 'group-hover:bg-yellow-500 md:bg-zinc-800'
              )}
            >
              <div className="absolute top-0 -left-1 h-3 w-4 bg-zinc-950 [clip-path:polygon(0_0,100%_0,0_100%)]" />
              <RiFlashlightFill
                className={cn(
                  'h-4 w-4 transition-colors md:h-5 md:w-5',
                  open
                    ? 'text-zinc-950'
                    : 'text-yellow-500 group-hover:text-zinc-950'
                )}
              />
            </div>

            <span
              className={cn(
                'font-acromono hidden h-10 border border-zinc-800 bg-zinc-950 p-3 text-xs text-yellow-500 uppercase lg:block',
                'transition-colors group-hover:border-yellow-500 group-hover:bg-zinc-900',
                open && 'border-yellow-500 bg-zinc-900 text-yellow-500'
              )}
            >
              bonus:4%
            </span>
          </div>
        </TooltipTrigger>

        <TooltipContent
          side="bottom"
          align="end"
          sideOffset={13}
          className={cn(
            'rounded-none border-none bg-zinc-900',
            'w-[calc(100vw)] max-w-[calc(100vw)] p-4',
            'md:w-80 md:max-w-[272px]'
          )}
        >
          <div className="w-full">
            <div className="">
              <h4 className="font-acromono text-sm font-bold text-zinc-500 uppercase">
                streak bonus
              </h4>
              <div className="flex items-center gap-2">
                <RiFlashlightFill className="text-yellow-500" size={24} />
                <span className="mt-1 text-2xl text-white">4%</span>
              </div>
            </div>
            <p className="mt-3 text-xs text-zinc-400">
              Earn extra rewards by maintaining your daily streak! The longer
              you stay active, the higher your bonus percentage.
            </p>
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
