import { useState } from 'react';
import { cn } from '@/shared/utils/cn';
import { FormDialog } from '@/shared/components/feedback/FormDialog';
import { dialogButton } from '@/shared/components/feedback/dialog-button';
import { fieldControl, fieldError, fieldLabel } from '@/shared/components/form/form-styles';
import type { NewRoomPayload, RoomStatus } from '@/features/owner-rooms/types/room.type';

const FLOORS = [
  { value: '1|Gedung A', label: 'Lantai 1 • Gedung A' },
  { value: '2|Gedung B', label: 'Lantai 2 • Gedung B' },
  { value: '3|Gedung B', label: 'Lantai 3 • Gedung B' },
];
const TYPES = ['Deluxe Queen (KM Dalam, AC, Water Heater)', 'Superior (KM Dalam, AC)', 'Standard (Kipas Angin, KM Luar)'];
const FACILITIES = ['AC', 'Kamar Mandi Dalam', 'WiFi Cepat', 'Listrik Token Mandiri', 'Water Heater'];

interface RoomUnitDialogProps {
  loading: boolean;
  onClose: () => void;
  onSubmit: (payload: NewRoomPayload) => void;
}

export function RoomUnitDialog({ loading, onClose, onSubmit }: RoomUnitDialogProps) {
  const [name, setName] = useState('');
  const [floor, setFloor] = useState('');
  const [type, setType] = useState(TYPES[0]);
  const [status, setStatus] = useState<RoomStatus>('kosong');
  const [price, setPrice] = useState('');
  const [facilities, setFacilities] = useState<string[]>(['WiFi Cepat']);
  const [tried, setTried] = useState(false);

  const errors = {
    name: name.trim().length < 2 ? 'Nomor / nama kamar wajib diisi.' : '',
    floor: floor ? '' : 'Pilih lantai & gedung.',
    price: /^\d+$/.test(price) && Number(price) >= 100000 ? '' : 'Tarif minimal Rp 100.000.',
  };

  const submit = () => {
    setTried(true);
    if (Object.values(errors).some(Boolean)) return;
    const [f, building] = floor.split('|');
    onSubmit({ name: name.trim(), floor: Number(f), building, type, status, price: Number(price), facilities });
  };

  const toggle = (f: string) => setFacilities((list) => (list.includes(f) ? list.filter((x) => x !== f) : [...list, f]));
  const err = (k: keyof typeof errors) => (tried && errors[k] ? <p className={fieldError}>{errors[k]}</p> : null);

  return (
    <FormDialog
      open
      icon="material-symbols:add-home-outline"
      title="Tambah Unit Kamar"
      subtitle="Data unit langsung disinkronkan ke kalender hunian."
      onClose={onClose}
      onSubmit={submit}
      footer={
        <>
          <button type="button" onClick={onClose} className={cn(dialogButton.outline, 'flex-none px-6')}>
            Batal
          </button>
          <button type="submit" disabled={loading} className={cn(dialogButton.primary, 'flex-none px-6')}>
            {loading ? 'Menyimpan…' : 'Simpan & Terapkan'}
          </button>
        </>
      }
    >
      <div className="flex flex-col gap-2">
        <label htmlFor="unit-name" className={fieldLabel}>
          Nomor / Nama Kamar <span className="text-danger">*</span>
        </label>
        <input id="unit-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Contoh: Kamar 108 - Deluxe Garden atau A-12" className={fieldControl} />
        {err('name')}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="unit-floor" className={fieldLabel}>
            Lantai & Gedung <span className="text-danger">*</span>
          </label>
          <select id="unit-floor" value={floor} onChange={(e) => setFloor(e.target.value)} className={fieldControl}>
            <option value="">-- Pilih Lantai & Gedung --</option>
            {FLOORS.map((f) => (
              <option key={f.value} value={f.value}>
                {f.label}
              </option>
            ))}
          </select>
          {err('floor')}
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="unit-status" className={fieldLabel}>
            Status Unit Kos <span className="text-danger">*</span>
          </label>
          <select id="unit-status" value={status} onChange={(e) => setStatus(e.target.value as RoomStatus)} className={fieldControl}>
            <option value="kosong">🟢 Siap Huni (Kosong)</option>
            <option value="perbaikan">🟠 Dalam Perbaikan</option>
          </select>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="unit-type" className={fieldLabel}>
          Tipe Kamar & Paket <span className="text-danger">*</span>
        </label>
        <select id="unit-type" value={type} onChange={(e) => setType(e.target.value)} className={fieldControl}>
          {TYPES.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="unit-price" className={fieldLabel}>
          Tarif Sewa (Per Bulan) <span className="text-danger">*</span>
        </label>
        <input id="unit-price" inputMode="numeric" value={price} onChange={(e) => setPrice(e.target.value.replace(/\D/g, ''))} placeholder="1750000" className={fieldControl} />
        {err('price')}
      </div>
      <fieldset className="flex flex-col gap-2">
        <legend className="mb-2 text-2xs font-bold tracking-label text-body">FASILITAS TERMASUK DALAM KAMAR:</legend>
        <div className="flex flex-wrap gap-2">
          {FACILITIES.map((f) => (
            <button key={f} type="button" aria-pressed={facilities.includes(f)} onClick={() => toggle(f)} className={cn('rounded-full px-3 py-1.5 text-xs font-semibold transition', facilities.includes(f) ? 'bg-aqua text-brand' : 'border border-line text-body')}>
              {facilities.includes(f) ? '✓ ' : ''}
              {f}
            </button>
          ))}
        </div>
      </fieldset>
    </FormDialog>
  );
}
