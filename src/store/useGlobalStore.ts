import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type GlobalState = {
  isFirstTime: boolean;
  skipFirstTime: () => void;
  resetFirstTime: () => void;
  isSwitchNetwork: boolean;
  setIsSwitchNetwork: (isSwitchNetwork: boolean) => void;
  isSignMessage: boolean;
  setIsSignMessage: (isSignMessage: boolean) => void;
};

export const useGlobalStore = create<GlobalState>()(
  persist(
    set => ({
      isFirstTime: true,
      skipFirstTime: () => set({ isFirstTime: false }),
      resetFirstTime: () => set({ isFirstTime: true }),
      isSwitchNetwork: true,
      setIsSwitchNetwork: (isSwitchNetwork: boolean) =>
        set({ isSwitchNetwork }),
      isSignMessage: false,
      setIsSignMessage: (isSignMessage: boolean) => set({ isSignMessage }),
    }),
    {
      name: 'global-store',
    }
  )
);
