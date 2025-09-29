import { Navigate, Route, Routes } from 'react-router';
import { useAccount } from 'wagmi';
import { useEffect, useState } from 'react';

import SwitchNetworkDialog from './components/Modal/SwitchNetworkDialog';
import SignMessageDialog from './components/Modal/SignMessageDialog';
// import Footer from './components/Footer';
import Home from './pages/Home';
import Login from './pages/Onboarding/Login';

import Header from '@/components/Header/Header';
import { Toaster } from '@/components/ui/sonner';
import { useAuthStore } from '@/store/useAuthStore.ts';
import { useAuth } from '@/hooks/useAuth';
import { useUserProfile } from '@/hooks/useUserProfile';
import { useNetworkSync } from '@/hooks/useNetworkSync';
import { useAccountSync } from '@/hooks/useAccountSync';
import Loading from '@/components/Loading';

function AppRouter() {
  const { address: wagmiAddress, isConnected: wagmiConnected } = useAccount();
  const {
    isConnected,
    isConnecting,
    address,
    reset,
    completeConnection,
    token,
  } = useAuthStore();
  const { expiredAt, refreshNewToken, refreshNewTokenError } = useAuth();
  const [isAppReady, setIsAppReady] = useState(false);
  const { data: userProfile, isLoading: isUserProfileLoading } =
    useUserProfile();

  // Use global account sync hook
  useNetworkSync();
  useAccountSync();

  useEffect(() => {
    if (refreshNewTokenError) {
      console.error('🔄 Refresh token error:', refreshNewTokenError);
      reset();
    }
  }, [refreshNewTokenError, reset]);

  // Handle app initialization and verify persisted auth state
  useEffect(() => {
    const initializeApp = async () => {
      if (expiredAt && expiredAt < Math.floor(Date.now() / 1000)) {
        console.log('🔄 Token expired, performing refresh token');
        await refreshNewToken();
      }
      await new Promise(resolve => setTimeout(resolve, 100));
      if (isConnected && address && !wagmiConnected) {
        console.log(
          '🔄 Persisted auth state found but wagmi not connected, resetting...'
        );
        reset();
      }
      setIsAppReady(true);
    };
    initializeApp().then(r => console.log(r));
  }, [address, expiredAt, isConnected, refreshNewToken, reset, wagmiConnected]);

  useEffect(() => {
    if (!isAppReady) return;
    if (wagmiConnected && wagmiAddress && !isConnecting) {
      if (!isConnected || address !== wagmiAddress) {
        console.log('🔄 Syncing wagmi state to auth store:', wagmiAddress);
        completeConnection(wagmiAddress);
      }
    } else if (!wagmiConnected && isConnected) {
      console.log('🔄 Wagmi disconnected, resetting auth store');
      reset();
    }
  }, [
    wagmiConnected,
    wagmiAddress,
    isConnecting,
    isConnected,
    address,
    completeConnection,
    reset,
    isAppReady,
  ]);

  if (!isConnected || !address || !token) {
    return <Login />;
  }

  if (!isAppReady || isUserProfileLoading || !userProfile) {
    return <Loading />;
  }

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      {/* <Footer /> */}
      <SwitchNetworkDialog />
      <SignMessageDialog />
      <Toaster position="top-right" />
    </>
  );
}

export default AppRouter;
