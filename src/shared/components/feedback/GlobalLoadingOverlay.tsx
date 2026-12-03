import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useIsFetching, useIsMutating } from '@tanstack/react-query';
import { Icon } from '@iconify/react';

/** Spinner baru muncul setelah jeda ini; interaksi tetap diblokir dari awal agar tidak ada celah klik ganda. */
const SPINNER_DELAY_MS = 250;

/**
 * Overlay global yang memblokir seluruh interaksi selama ada proses berjalan:
 * - mutation (simpan, hapus, login, kirim, dll.)
 * - query yang belum punya data (buka halaman/fitur baru, ganti halaman/filter)
 *
 * Refetch di latar belakang yang datanya sudah ada TIDAK memblokir.
 * Untuk mengecualikan suatu query/mutation, beri `meta: { background: true }`.
 */
export function GlobalLoadingOverlay() {
  const mutating = useIsMutating({ predicate: (m) => m.meta?.background !== true }) > 0;
  const fetching = useIsFetching({ predicate: (q) => q.state.data === undefined && q.meta?.background !== true }) > 0;
  const busy = mutating || fetching;
  const [spinnerVisible, setSpinnerVisible] = useState(false);

  useEffect(() => {
    if (!busy) return undefined;
    const t = setTimeout(() => setSpinnerVisible(true), SPINNER_DELAY_MS);
    return () => {
      clearTimeout(t);
      setSpinnerVisible(false);
    };
  }, [busy]);

  // Saat mutation berjalan, blokir juga keyboard/fokus (mencegah submit ganda lewat Enter).
  useEffect(() => {
    if (!mutating) return undefined;
    const root = document.getElementById('root');
    root?.setAttribute('inert', '');
    return () => root?.removeAttribute('inert');
  }, [mutating]);

  if (!busy) return null;

  return createPortal(
    <div
      className={
        spinnerVisible
          ? 'fixed inset-0 z-[100] flex cursor-progress items-center justify-center bg-white/55 backdrop-blur-[1.5px]'
          : 'fixed inset-0 z-[100] cursor-progress'
      }
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      {spinnerVisible && (
        <div className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white px-5 py-3.5 shadow-[0_20px_40px_-12px_rgba(0,104,95,0.3)]">
          <Icon icon="material-symbols:progress-activity" className="size-6 animate-spin text-brand" aria-hidden="true" />
          <span className="text-sm font-semibold text-ink">{mutating ? 'Memproses…' : 'Memuat…'}</span>
        </div>
      )}
      <span className="sr-only">{mutating ? 'Memproses, mohon tunggu' : 'Memuat, mohon tunggu'}</span>
    </div>,
    document.body,
  );
}
