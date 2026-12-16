import { Icon } from '@iconify/react';
import { Button } from '@/shared/components/ui/Button';
import { getErrorMessage } from '@/shared/utils/error-handler';
import { useGoogleRedirect } from '@/features/auth/hooks/useAuthMutations';

export function GoogleButton({ label = 'Masuk dengan Google' }: { label?: string }) {
  const google = useGoogleRedirect();
  const busy = google.isPending || google.isSuccess;

  return (
    <div className="flex flex-col gap-1.5">
      <Button
        type="button"
        variant="secondary"
        disabled={busy}
        onClick={() => google.mutate()}
        className="border border-slate-200 bg-white py-2.5 text-[13px] font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
      >
        <Icon icon={busy ? 'material-symbols:progress-activity' : 'logos:google-icon'} className={busy ? 'size-4 animate-spin text-slate-500' : 'size-4'} aria-hidden="true" />
        {busy ? 'Mengalihkan ke Google…' : label}
      </Button>
      {google.isError && (
        <p role="alert" className="text-center text-xs text-danger">
          {getErrorMessage(google.error)}
        </p>
      )}
    </div>
  );
}
