import { useState } from 'react';

import LogoSvg from '../Icons/LogoSvg';

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover.tsx';
import { cn } from '@/lib/utils.ts';

export default function Balance() {
  const [open, setOpen] = useState(false);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <div className="group relative flex cursor-pointer items-center md:h-10 md:bg-zinc-900">
          <div
            className={cn(
              'flex h-10 items-center justify-center border-t border-b border-l border-zinc-800 bg-zinc-800 p-3 group-hover:border-white',
              open && 'border-white'
            )}
          >
            <div
              className={cn(
                'absolute top-[0px] left-[0px] z-10 h-[10px] w-[13px] [clip-path:polygon(0_0,100%_0,0_100%)] group-hover:bg-white',
                open ? 'bg-white' : 'bg-zinc-950'
              )}
            />
            <div className="absolute -top-[6px] -left-[2px] z-20 h-4 w-5 bg-zinc-950 [clip-path:polygon(0_0,100%_0,0_100%)]" />
            <LogoSvg
              className={cn(
                'h-4 w-4 group-hover:fill-zinc-950 md:h-5 md:w-5',
                `${open ? 'fill-zinc-950' : ''}`
              )}
            />
          </div>
          <div
            className={cn(
              'flex h-10 w-[140px] items-center justify-between border-t border-r border-b border-zinc-800 group-hover:border-white md:w-auto',
              open && 'border-t border-r border-b border-white'
            )}
          >
            <span className="font-acromono p-3 text-xs text-white uppercase">
              100000
            </span>
          </div>
        </div>
      </PopoverTrigger>
      <PopoverContent
        align="start"
        sideOffset={13}
        className={cn(
          'rounded-none border-none bg-zinc-950',
          'w-[calc(100vw)] max-w-[calc(100vw)]',
          'md:w-80 md:max-w-80'
        )}
      >
        <div className="">
          <div className="space-y-2">
            <h4 className="font-acromono text-zinc-500 uppercase">
              $INS balance
            </h4>
            <div className="flex items-center gap-2">
              <LogoSvg
                className={cn(
                  'h-4 w-4 group-hover:fill-zinc-950 md:h-5 md:w-5',
                  `${open ? 'fill-zinc-950' : ''}`
                )}
              />
              <span className="text-2xl text-white">100000</span>
            </div>
          </div>
          <p className="mt-3 text-xs text-zinc-400">
            Your current token balance reflects the total tokens you’ve earned
            through surveys, quizzes, and referrals. Use these tokens to unlock
            special rewards.
          </p>
        </div>
      </PopoverContent>
    </Popover>
  );
}
