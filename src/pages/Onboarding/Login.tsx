import React, { useEffect, useState } from 'react';
import { useAccount } from 'wagmi';
import { useAppKitWallet, Wallet } from '@reown/appkit-wallet-button/react';

import { Button } from '@/components/ui/button.tsx';
import METAMASK_ICON from '@/assets/images/wallet/metamask.png';
import LOGO from '@/assets/images/logo.png';
import WALLET_CONNECT_ICON from '@/assets/images/wallet/wallet_connect.png';
import { useAuthStore } from '@/store/useAuthStore.ts';
import { useAuth } from '@/hooks/useAuth';
import { useGlobalStore } from '@/store/useGlobalStore';
import SignMessageDialog from '@/components/Modal/SignMessageDialog';

function ConnectWalletButton({
  children,
  onClick,
  right,
  disabled,
  loading,
}: Readonly<{
  children: React.ReactNode;
  onClick?: () => void;
  right?: React.ReactNode;
  disabled?: boolean;
  loading?: boolean;
}>) {
  return (
    <Button
      onClick={onClick}
      disabled={disabled}
      className="relative flex h-11 w-full items-center justify-between rounded-none bg-zinc-800 px-4 text-white transition hover:bg-zinc-900"
    >
      <div className="absolute top-0 left-0 h-3 w-[14px] bg-black [clip-path:polygon(0_0,100%_0,0_100%)]" />
      <span className="font-acromono flex w-full items-center text-left xl:text-sm">
        {loading ? 'CONNECTING…' : children}
      </span>
      {right}
    </Button>
  );
}

export default function Login() {
  const { isLoggingIn, token } = useAuth();
  const [connectingWallet, setConnectingWallet] = useState<string>('');
  const { address: wagmiAddress, isConnected: wagmiConnected } = useAccount();
  const { setIsSignMessage } = useGlobalStore();

  const {
    isConnecting,
    startConnection,
    completeConnection,
    failConnection,
    resetToken,
    setConnecting,
  } = useAuthStore();

  const { connect } = useAppKitWallet({
    onSuccess(parsedCaipAddress) {
      console.log('🎉 AppKit wallet connected:', parsedCaipAddress);
    },
    onError(error) {
      const message = (error as Error)?.message?.toLowerCase?.() || '';
      if (message.includes('modal closed')) {
        console.info('WalletConnect modal closed by user');
        setConnecting(false);
        setConnectingWallet('');
        return;
      }
      console.error('💥 AppKit wallet connection error:', error);
      failConnection();
      setConnectingWallet('');
    },
  });

  useEffect(() => {
    if (
      isConnecting &&
      wagmiConnected &&
      wagmiAddress &&
      !isLoggingIn &&
      !token
    ) {
      completeConnection(wagmiAddress);
      setConnectingWallet('');
      setIsSignMessage(true);
      return;
    }

    // If already logged in but the wallet address changes, require re-sign
    if (wagmiConnected && wagmiAddress && token) {
      resetToken();
      setIsSignMessage(true);
    }
  }, [
    isConnecting,
    wagmiConnected,
    wagmiAddress,
    isLoggingIn,
    token,
    completeConnection,
    resetToken,
    setIsSignMessage,
  ]);

  const handleConnect = async (walletType: string, displayName: string) => {
    if (isConnecting) return;

    try {
      startConnection();
      setConnectingWallet(displayName);
      await connect(walletType as Wallet);
    } catch (e) {
      console.error(e);
      failConnection();
      setConnectingWallet('');
    }
  };

  return (
    <main className="relative flex min-h-svh w-full flex-col bg-zinc-950 xl:grid xl:grid-cols-12">
      <div className="relative h-[424px] w-full md:h-[700px] lg:h-[1056px] xl:col-span-12 xl:h-full">
        <video
          src="/videos/video-bg.mp4"
          className="absolute inset-0 z-0 h-full w-full object-cover"
          autoPlay
          loop
          muted
          playsInline
        />
        {/* <div className="bg-gradient-2 absolute inset-0 bottom-[-1px] z-10 block xl:hidden" /> */}
        {/* <div className="bg-gradient absolute inset-0 z-10 hidden xl:block" /> */}
      </div>

      <div className="absolute inset-0 z-20 flex h-full w-full flex-col justify-between p-4 text-white md:h-full md:p-8 lg:max-w-[560px] xl:col-span-4 xl:h-full xl:p-8">
        <div className="top-8 left-8">
          <img src={LOGO} alt="Metamask" className="h-6 w-auto" />
        </div>
        <div className="w-full">
          <h1 className="mb-8 text-4xl font-light md:text-5xl">
            Connect Wallet
          </h1>

          <div className="space-y-3">
            <ConnectWalletButton
              disabled={isConnecting}
              loading={
                isLoggingIn || (isConnecting && connectingWallet === 'Metamask')
              }
              onClick={async () => {
                await handleConnect('metamask', 'Metamask');
              }}
              right={
                <img src={METAMASK_ICON} alt="Metamask" className="h-6 w-6" />
              }
            >
              METAMASK
            </ConnectWalletButton>

            <ConnectWalletButton
              disabled={isConnecting}
              loading={
                isLoggingIn ||
                (isConnecting && connectingWallet === 'Wallet Connect')
              }
              onClick={async () => {
                await handleConnect('walletConnect', 'Wallet Connect');
              }}
              right={
                <img
                  src={WALLET_CONNECT_ICON}
                  alt="Metamask"
                  className="h-6 w-6"
                />
              }
            >
              WALLET CONNECT
            </ConnectWalletButton>
          </div>

          <p className="mt-8 text-xs leading-5 text-zinc-500">
            Wallets are provided by External Providers and by selecting you
            agree to Terms of those Providers. Your access to the wallet might
            be reliant on the External Provider being operational.
          </p>
        </div>
      </div>
      <SignMessageDialog />
    </main>
  );
}
