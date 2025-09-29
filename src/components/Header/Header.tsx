import { useState } from 'react';
import { Link, useLocation } from 'react-router';
import { Menu } from 'lucide-react';
import { cva } from 'class-variance-authority';
import { RiCloseLine } from '@remixicon/react';

import Setting from './Profile';

import LOGO from '@/assets/images/logo.png';
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
} from '@/components/ui/navigation-menu';
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useUserProfile } from '@/hooks/useUserProfile';
import { useResponsive } from '@/hooks/useResponsive';
const navigation = [
  {
    title: 'Home',
    href: '/',
  },
];

const Logo = () => (
  <a href="/" rel="noreferrer" className="flex items-center">
    <img src={LOGO} alt="Logo" className="h-[25px] w-[120px]" />
  </a>
);

const MobileNav = ({
  isOpen,
  onOpenChange,
}: {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}) => {
  const { pathname } = useLocation();

  const isActive = (href?: string) => !!href && pathname === href;

  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      <SheetTrigger asChild>
        <Button
          className={cn(
            'relative flex h-10 items-center justify-center rounded-none bg-transparent p-2 lg:hidden',
            isOpen && 'bg-zinc-800/60'
          )}
        >
          <div className="absolute top-0 -left-1 h-3 w-4 bg-zinc-950 [clip-path:polygon(0_0,100%_0,0_100%)]" />
          <Menu className="h-4 w-4 text-white" />
        </Button>
      </SheetTrigger>

      <SheetContent
        showCloseButton={false}
        side="left"
        className="w-full gap-0 border-none bg-zinc-950 p-0"
      >
        <Button
          onClick={() => onOpenChange(false)}
          variant="default"
          className="flex items-center justify-end rounded-none border-zinc-800 bg-transparent p-0"
        >
          <RiCloseLine className="h-6 w-6 bg-zinc-900 text-white" />
        </Button>
        <SheetTitle className="sr-only">Menu</SheetTitle>

        <nav className="mt-2 h-[calc(100svh-1rem)] overflow-y-auto px-3 pb-6">
          <ul className="space-y-1">
            {navigation.map(item => (
              <li key={item.title}>
                <Link
                  to={item.href}
                  onClick={() => onOpenChange(false)}
                  className={cn(
                    'font-acromono block rounded-none px-3 py-3 text-sm text-zinc-400 uppercase',
                    'hover:bg-zinc-900 hover:text-white',
                    isActive(item.href) && 'bg-zinc-900 text-white'
                  )}
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </SheetContent>
    </Sheet>
  );
};

const DesktopNav = () => {
  const location = useLocation();

  const navItemStyle = cva(
    'uppercase text-sm font-acromono  !rounded-none px-4 py-2 transition-colors  hover:text-white  focus:text-white hover:bg-zinc-800 data-[state=open]:hover:bg-zinc-800  data-[state=open]:text-white flex items-start justify-between gap-2 data-[state=open]:focus:bg-transparent data-[state=open]:bg-transparent focus:bg-transparent',
    {
      variants: {
        active: {
          true: 'bg-zinc-800 text-zinc-400 bg-transparent ',
          false: 'text-zinc-400 bg-transparent',
        },
      },
      defaultVariants: {
        active: false,
      },
    }
  );

  return (
    <NavigationMenu viewport={false} className="ml-6 md:hidden lg:block">
      <NavigationMenuList>
        {navigation.map(item => (
          <NavigationMenuItem key={item.title}>
            <Link
              to={item.href!}
              className={cn(
                navItemStyle({
                  active: location.pathname === (item.href ?? ''),
                })
              )}
            >
              {item.title}
            </Link>
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
    </NavigationMenu>
  );
};

export default function Header() {
  useUserProfile();
  const { isMobile } = useResponsive();
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  return (
    <header className="supports-[backdrop-filter]:bg-bg-zinc-950 sticky top-0 z-50 w-full border-b border-zinc-800 bg-zinc-950 p-3 backdrop-blur">
      <div className="flex w-full items-center justify-between">
        <div className="flex items-center gap-3">
          <Logo />
          {!isMobile && <DesktopNav />}
        </div>

        <div className="flex items-center justify-between gap-2">
          <Setting />
          <MobileNav isOpen={isSheetOpen} onOpenChange={setIsSheetOpen} />
        </div>
      </div>
    </header>
  );
}
