import { useState } from 'react';
import { Icon } from '@iconify/react';
import { facilityIcon } from '@/shared/utils/facility-icon';
import { useAuthStore } from '@/shared/stores/auth.store';

const DEFAULT_FACILITIES = ['Wi-Fi Cepat', 'AC Tiap Kamar', 'KM Dalam', 'Kasur Springbed', 'Parkir Motor', 'Parkir Mobil', 'Dapur Bersama', 'CCTV 24 Jam'];

interface CurationDetailRightProps {
  facilities: string[];
  note: string;
  onNoteChange: (value: string) => void;
}

export function CurationDetailRight({ facilities, note, onNoteChange }: CurationDetailRightProps) {
  const [saved, setSaved] = useState(false);
  const user = useAuthStore((s) => s.user);
  const adminName = user?.name || 'Admin';
  const items = facilities.length > 0 ? facilities : DEFAULT_FACILITIES;

  return (
    <aside className="flex flex-col gap-6">
      <section className="flex flex-col gap-3 rounded-2xl bg-white p-5 shadow-xs sm:p-6">
        <div>
          <h2 className="text-base font-bold text-ink">Fasilitas Properti Terdata</h2>
          <p className="text-xs text-muted">Fasilitas yang akan ditampilkan di profil pencarian penyewa.</p>
        </div>
        <ul className="flex flex-wrap gap-2">
          {items.map((fac) => (
            <li key={fac} className="inline-flex items-center gap-1.5 rounded-lg bg-surface-low px-2.5 py-1.5 text-xs font-semibold text-ink">
              <Icon icon={facilityIcon(fac)} className="size-4 shrink-0 text-brand" />
              {fac}
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-3 rounded-2xl bg-white p-5 shadow-xs sm:p-6">
        <h2 className="flex items-center gap-1.5 text-base font-bold text-ink">
          <Icon icon="material-symbols:edit-document-outline" className="size-5 text-brand" />
          Catatan Internal Tim Kurator
        </h2>
        <label htmlFor="catatan-kurasi" className="text-xs font-medium text-muted">
          Catatan Pemeriksaan Berkas:
        </label>
        <textarea
          id="catatan-kurasi"
          rows={4}
          value={note}
          onChange={(e) => {
            onNoteChange(e.target.value);
            setSaved(false);
          }}
          placeholder="Tuliskan hasil pemeriksaan sertifikat, foto kamar, atau alasan revisi..."
          className="w-full rounded-xl border border-line bg-surface-low p-3 text-xs leading-relaxed text-ink outline-none focus:border-brand focus:bg-white"
        />
        <button
          type="button"
          onClick={() => setSaved(true)}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-brand/90"
        >
          <Icon icon="material-symbols:save-outline" className="size-4" />
          Simpan Catatan Kurasi
        </button>
        <p className="text-center text-[11px] text-muted">
          {saved ? `Disimpan oleh ${adminName} (Admin) • Baru saja` : `Terakhir diubah oleh ${adminName} (Admin) • Hari ini`}
        </p>
      </section>

      <div className="flex items-center gap-3.5 rounded-2xl bg-surface-low p-4">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-mint-bright text-brand">
          <Icon icon="material-symbols:headset-mic-outline" className="size-5" />
        </span>
        <div className="text-xs">
          <p className="font-bold text-ink">Kendala Verifikasi Mitra?</p>
          <p className="mt-0.5 text-body">Hubungi Tim Legal Mitra via internal ext. #402.</p>
        </div>
      </div>
    </aside>
  );
}