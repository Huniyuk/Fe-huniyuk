import { useMemo, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { cn } from '@/shared/utils/cn';
import { FormDialog } from '@/shared/components/feedback/FormDialog';
import { dialogButton } from '@/shared/components/feedback/dialog-button';
import { fieldControl, fieldError, fieldLabel } from '@/shared/components/form/form-styles';
import { roomKeys } from '@/features/owner-rooms/api/rooms.keys';
import { useOwnerKosOptions } from '@/features/owner-rooms/hooks/useRooms';
import type { NewRoomPayload, OwnerKosOption, Room, RoomStatus } from '@/features/owner-rooms/types/room.type';

interface RoomUnitDialogProps {
  loading: boolean;
  onClose: () => void;
  onSubmit: (payload: NewRoomPayload) => void;
}

const digits = (v: string) => v.replace(/\D/g, '');

export function RoomUnitDialog({ loading, onClose, onSubmit }: RoomUnitDialogProps) {
  const queryClient = useQueryClient();
  const kos = useOwnerKosOptions(true);
  const [kostId, setKostId] = useState('');
  const [name, setName] = useState('');
  const [number, setNumber] = useState('');
  const [type, setType] = useState('');
  const [floor, setFloor] = useState('');
  const [size, setSize] = useState('');
  const [price, setPrice] = useState('');
  const [capacity, setCapacity] = useState('1');
  const [units, setUnits] = useState('1');
  const [status, setStatus] = useState<RoomStatus>('tersedia');
  const [facilities, setFacilities] = useState('');
  const [tried, setTried] = useState(false);

  const options = useMemo(() => {
    const map = new Map<string, OwnerKosOption>();
    for (const o of kos.data ?? []) map.set(o.id, o);
    for (const r of queryClient.getQueryData<Room[]>(roomKeys.list()) ?? []) {
      if (r.kosId && !map.has(r.kosId)) map.set(r.kosId, { id: r.kosId, name: r.kosName });
    }
    return [...map.values()];
  }, [kos.data, queryClient]);
  const selectedKos = kostId || (options.length === 1 ? options[0].id : '');

  const errors = {
    kos: selectedKos ? '' : 'Pilih kos tempat kamar ini berada.',
    name: name.trim().length >= 2 ? '' : 'Nama kamar wajib diisi.',
    price: Number(price) > 0 ? '' : 'Tarif sewa wajib diisi.',
    capacity: Number(capacity) >= 1 && Number(capacity) <= 10 ? '' : 'Kapasitas 1–10 orang.',
    units: Number(units) >= 1 ? '' : 'Jumlah unit minimal 1.',
  };

  const submit = () => {
    setTried(true);
    if (Object.values(errors).some(Boolean)) return;
    onSubmit({
      kostId: selectedKos,
      nama_kamar: name.trim(),
      nomor_kamar: number.trim() || undefined,
      tipe_kamar: type.trim() || undefined,
      lantai: floor.trim() || undefined,
      ukuran_kamar: size.trim() || undefined,
      harga_sewa_per_bulan: Number(price),
      kapasitas_maks: Number(capacity),
      jumlah_unit: Number(units),
      status_kamar: status,
      fasilitas: facilities.split(',').map((f) => f.trim()).filter(Boolean),
    });
  };

  const err = (k: keyof typeof errors) => (tried && errors[k] ? <p className={fieldError}>{errors[k]}</p> : null);
  const field = (id: string, label: string, value: string, set: (v: string) => void, extra?: { placeholder?: string; numeric?: boolean; required?: boolean }) => (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className={fieldLabel}>
        {label} {extra?.required && <span className="text-danger">*</span>}
      </label>
      <input
        id={id}
        value={value}
        inputMode={extra?.numeric ? 'numeric' : undefined}
        onChange={(e) => set(extra?.numeric ? digits(e.target.value) : e.target.value)}
        placeholder={extra?.placeholder}
        className={fieldControl}
      />
    </div>
  );

  return (
    <FormDialog
      open
      icon="material-symbols:add-home-outline"
      title="Tambah Kamar"
      subtitle="Kamar baru langsung tampil di katalog kos Anda."
      onClose={onClose}
      onSubmit={submit}
      footer={
        <>
          <button type="button" onClick={onClose} className={cn(dialogButton.outline, 'flex-none px-6')}>
            Batal
          </button>
          <button type="submit" disabled={loading} className={cn(dialogButton.primary, 'flex-none px-6')}>
            {loading ? 'Menyimpan…' : 'Simpan Kamar'}
          </button>
        </>
      }
    >
      <div className="flex flex-col gap-2">
        <label htmlFor="unit-kos" className={fieldLabel}>
          Kos <span className="text-danger">*</span>
        </label>
        <select id="unit-kos" value={selectedKos} onChange={(e) => setKostId(e.target.value)} disabled={kos.isPending && options.length === 0} className={fieldControl}>
          <option value="">{kos.isPending && options.length === 0 ? 'Memuat kos…' : options.length ? '-- Pilih Kos --' : 'Belum ada kos terdaftar'}</option>
          {options.map((k) => (
            <option key={k.id} value={k.id}>
              {k.name}
            </option>
          ))}
        </select>
        {kos.isError && (
          <p className="flex items-center gap-2 text-2xs text-danger">
            <span>Gagal memuat daftar kos terbaru.</span>
            <button type="button" onClick={() => void kos.refetch()} className="font-semibold underline">
              Coba lagi
            </button>
          </p>
        )}
        {err('kos')}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          {field('unit-name', 'Nama Kamar', name, setName, { placeholder: 'Contoh: Kamar Deluxe', required: true })}
          {err('name')}
        </div>
        {field('unit-number', 'Nomor Kamar', number, setNumber, { placeholder: 'Contoh: 204' })}
        {field('unit-type', 'Tipe Kamar', type, setType, { placeholder: 'Contoh: Deluxe' })}
        {field('unit-floor', 'Lantai', floor, setFloor, { placeholder: 'Contoh: 2' })}
        {field('unit-size', 'Ukuran Kamar', size, setSize, { placeholder: 'Contoh: 3x4 m' })}
        <div>
          {field('unit-price', 'Tarif Sewa / Bulan', price, setPrice, { placeholder: '1500000', numeric: true, required: true })}
          {err('price')}
        </div>
        <div>
          {field('unit-capacity', 'Kapasitas (orang)', capacity, setCapacity, { numeric: true, required: true })}
          {err('capacity')}
        </div>
        <div>
          {field('unit-units', 'Jumlah Unit', units, setUnits, { numeric: true, required: true })}
          {err('units')}
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="unit-status" className={fieldLabel}>
          Status Kamar <span className="text-danger">*</span>
        </label>
        <select id="unit-status" value={status} onChange={(e) => setStatus(e.target.value as RoomStatus)} className={fieldControl}>
          <option value="tersedia">Tersedia</option>
          <option value="terisi">Terisi</option>
          <option value="maintenance">Dalam Perbaikan</option>
        </select>
      </div>
      {field('unit-facilities', 'Fasilitas Kamar (pisahkan dengan koma)', facilities, setFacilities, { placeholder: 'AC, Kamar Mandi Dalam, WiFi' })}
    </FormDialog>
  );
}
