import { useState } from 'react';
import {
  RiBardFill,
  RiBookmark3Fill,
  RiHandCoinFill,
  RiShutDownLine,
  RiUser5Fill,
  RiWalletFill,
} from '@remixicon/react';
import { useAccount, useDisconnect } from 'wagmi';
import { Link } from 'react-router';
import { ChevronDown, ChevronUp } from 'lucide-react';

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover.tsx';
import { cn, shortenAddress } from '@/lib/utils.ts';
import { Button } from '@/components/ui/button.tsx';
import { useAuth } from '@/hooks/useAuth';

const settings = [
  {
    title: 'My profile',
    href: '/profile',
    icon: <RiUser5Fill size={20} className="text-zinc-500" />,
  },
  {
    title: 'Bookmark',
    href: '/',
    icon: <RiBookmark3Fill size={20} className="text-zinc-500" />,
  },
  {
    title: 'Invite to Earn',
    href: '/referral',
    icon: <RiHandCoinFill size={20} className="text-zinc-500" />,
  },
  {
    title: 'Gift code',
    href: '/',
    icon: <RiBardFill size={20} className="text-zinc-500" />,
  },
];

export default function Setting() {
  const [open, setOpen] = useState(false);

  const { disconnect: appkitDisconnect } = useDisconnect();
  const { address } = useAccount();
  const { disconnect: authDisconnect } = useAuth();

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
            <RiWalletFill size={16} className={cn('text-white')} />
          </div>
          <div
            className={cn(
              'flex h-10 w-[140px] items-center justify-between border-t border-r border-b border-zinc-800 group-hover:border-white md:w-auto',
              open && 'border-t border-r border-b border-white'
            )}
          >
            <span className="font-acromono p-3 text-xs text-white uppercase">
              {address ? shortenAddress(address) : 'Not connected'}
            </span>

            <div>
              {open ? (
                <ChevronUp size={16} className="mr-3 text-white" />
              ) : (
                <ChevronDown size={16} className="mr-3 text-white" />
              )}
            </div>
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
        <div className="w-full">
          {settings.map(setting => (
            <ul className="flex flex-col space-y-4" key={setting.title}>
              <li>
                <Link
                  to={setting.href}
                  className="flex items-center gap-2 p-3 text-sm text-zinc-400 hover:bg-zinc-800 hover:text-white"
                >
                  {setting.icon}
                  <p className="h-full">{setting.title}</p>
                </Link>
              </li>
            </ul>
          ))}

          <div className="mt-3 border-t !border-t-zinc-800 pt-4">
            <Button
              variant="default"
              className="flex w-full justify-start !rounded-none !border-none !bg-zinc-950 !p-3 text-white hover:!bg-zinc-800"
              onClick={() => {
                authDisconnect();
                appkitDisconnect();
              }}
            >
              <RiShutDownLine size={20} className="" />
              Disconnect
            </Button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
