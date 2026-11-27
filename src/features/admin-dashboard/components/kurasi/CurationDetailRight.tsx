import { Icon } from '@iconify/react';
import { facilityIcon } from '@/shared/utils/facility-icon';
import type { KosDetailViewModel } from '@/features/admin-dashboard/api/curation-detail.mapper';

interface CurationDetailRightProps {
  item: KosDetailViewModel;
  note: string;
  onNoteChange: (value: string) => void;
  onSaveNote: () => void;
  saving: boolean;
  saved: boolean;
}

export function CurationDetailRight({ item, note, onNoteChange, onSaveNote, saving, saved }: CurationDetailRightProps) {
  return (
    <aside className="flex flex-col gap-6">
      <section className="flex flex-col gap-3 rounded-2xl bg-white p-5 shadow-xs sm:p-6">
        <div>
          <h2 className="text-base font-bold text-ink">Fasilitas Properti Terdata</h2>
          <p className="text-xs text-muted">Fasilitas yang akan ditampilkan di profil pencarian penyewa.</p>
        </div>
        {item.facilities.length ? (
          <ul className="flex flex-wrap gap-2">
            {item.facilities.map((fac) => (
              <li key={fac} className="inline-flex items-center gap-1.5 rounded-lg bg-surface-low px-2.5 py-1.5 text-xs font-semibold text-ink">
                <Icon icon={facilityIcon(fac)} className="size-4 shrink-0 text-brand" aria-hidden="true" />
                {fac}
              </li>
            ))}
          </ul>
        ) : (
          <p className="rounded-lg bg-surface-low p-3 text-xs text-muted">Pemilik belum mengisi fasilitas.</p>
        )}
      </section>

      <section className="flex flex-col gap-3 rounded-2xl bg-white p-5 shadow-xs sm:p-6">
        <div>
          <h2 className="text-base font-bold text-ink">Tipe Kamar</h2>
          <p className="text-xs text-muted">Kamar yang sudah dibuat pemilik untuk kos ini.</p>
        </div>
        {item.roomTypes.length ? (
          <ul className="flex flex-col gap-2">
            {item.roomTypes.map((r) => (
              <li key={r.id} className="flex items-center justify-between gap-2 rounded-lg bg-surface-low px-3 py-2 text-xs">
                <span className="font-semibold text-ink">{r.name}</span>
                {r.available && <span className="text-muted">{r.available}</span>}
              </li>
            ))}
          </ul>
        ) : (
          <p className="rounded-lg bg-surface-low p-3 text-xs text-muted">Belum ada tipe kamar.</p>
        )}
      </section>

      <section className="flex flex-col gap-3 rounded-2xl bg-white p-5 shadow-xs sm:p-6">
        <h2 className="flex items-center gap-1.5 text-base font-bold text-ink">
          <Icon icon="material-symbols:edit-document-outline" className="size-5 text-brand" aria-hidden="true" />
          Catatan Kurasi untuk Pemilik
        </h2>
        <label htmlFor="catatan-kurasi" className="text-xs font-medium text-muted">
          Catatan ini tersimpan di data kos dan ikut terkirim saat Anda menyetujui atau meminta revisi.
        </label>
        <textarea
          id="catatan-kurasi"
          rows={4}
          value={note}
          onChange={(e) => onNoteChange(e.target.value)}
          placeholder="Tuliskan hasil pemeriksaan foto, alamat, atau alasan revisi..."
          className="w-full rounded-xl border border-line bg-surface-low p-3 text-xs leading-relaxed text-ink outline-none focus:border-brand focus:bg-white"
        />
        <button
          type="button"
          onClick={onSaveNote}
          disabled={saving || !note.trim()}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-brand/90 disabled:opacity-50"
        >
          <Icon icon="material-symbols:save-outline" className="size-4" aria-hidden="true" />
          {saving ? 'Menyimpan…' : 'Simpan Catatan Kurasi'}
        </button>
        {saved && <p className="text-center text-[11px] text-brand">Catatan tersimpan.</p>}
      </section>
    </aside>
  );
}
