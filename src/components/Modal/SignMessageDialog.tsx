import { Button } from '@/components/ui/button.tsx';
import CustomModal from '@/components/Modal/CustomModal.tsx';
import SignMessageSvg from '@/components/Icons/SignMessageSvg.tsx';
import { useGlobalStore } from '@/store/useGlobalStore';
import { useAuth } from '@/hooks/useAuth';

export default function SignMessageDialog() {
  const { setIsSignMessage, isSignMessage } = useGlobalStore();
  const { login, isLoggingIn } = useAuth();

  const handleSignMessage = async () => {
    try {
      await login();
    } catch (e) {
      console.error(e);
    } finally {
      setIsSignMessage(false);
    }
  };
  return (
    <CustomModal
      bgOverlay="bg-black/30 blur-md"
      open={isSignMessage}
      onClose={() => setIsSignMessage(false)}
      icon={<SignMessageSvg />}
    >
      {/* {signError && (
        <div className="rounded border border-red-500/30 bg-red-500/10 p-2 text-xs text-red-200">
          {signError}
        </div>
      )} */}
      <div className="flex w-full flex-col items-center justify-center">
        <div>
          <p className="mb-2 text-center text-2xl font-semibold">
            Signature required
          </p>
          <p className="mb-4 text-center text-base text-zinc-400">
            By signing signature, you’ve accepted the Insightly Terms of Service
            and Privacy Policy.
          </p>
        </div>

        <Button
          type="button"
          variant="default"
          onClick={handleSignMessage}
          disabled={isLoggingIn}
          className="font-acromono relative h-10 w-full rounded-none bg-orange-500 px-4 py-3 text-xs text-black uppercase hover:bg-orange-600 focus:ring-0 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <div className="absolute top-0 left-0 h-2 w-3 bg-zinc-900 [clip-path:polygon(0_0,100%_0,0_100%)]" />
          {isLoggingIn ? 'Loading...' : 'sign message'}
        </Button>
      </div>
    </CustomModal>
  );
}
