import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useAuthStore } from '@/shared/stores/auth.store';
import { getValidationErrors, handleFormError } from '@/shared/utils/error-handler';
import { useTagihanAktif } from '@/features/tagihan';
import { tenantDashboardApi, tenantDashboardKeys } from '@/features/tenant-dashboard/api/tenant-dashboard.api';
import { useCreateLaporan, useKosOptions } from '@/features/laporan-kerusakan/hooks/useLaporan';
import { laporanSchema, type LaporanFormValues } from '@/features/laporan-kerusakan/schemas/laporan.schema';

const SERVER_FIELDS = ['kost_id', 'kamar_nomor', 'kategori', 'judul', 'deskripsi'] as const;

export type SubmitKind = 'sent' | 'draft';
export type LaporanResult = { kind: SubmitKind; ticket: string | null } | null;

export function useLaporanForm() {
  const user = useAuthStore((s) => s.user);
  const kosOptions = useKosOptions();
  const dashboard = useQuery({
    queryKey: tenantDashboardKeys.summary(),
    queryFn: tenantDashboardApi.summary,
    meta: { silent: true },
  });
  const tagihan = useTagihanAktif({ silent: true });
  const create = useCreateLaporan();
  const [files, setFiles] = useState<File[]>([]);
  const [evidenceError, setEvidenceError] = useState<string>();
  const [result, setResult] = useState<LaporanResult>(null);
  const [submitting, setSubmitting] = useState<SubmitKind | null>(null);

  const form = useForm<LaporanFormValues>({
    resolver: zodResolver(laporanSchema),
    defaultValues: { kost_id: '', kamar_nomor: '', judul: '', deskripsi: '' },
  });
  const { handleSubmit, setValue, setError, getValues, control } = form;
  const kostId = useWatch({ control, name: 'kost_id' });

  const statusKamar = dashboard.data?.status_kamar;

  useEffect(() => {
    if (getValues('kost_id')) return;
    const activeKosId = statusKamar?.aktif ? statusKamar.kost_id : null;
    const fromBill = tagihan.data?.kosId;
    const options = kosOptions.data ?? [];
    const preferred = activeKosId ?? fromBill;
    const preset = preferred && options.some((k) => k.id === preferred) ? preferred : options.length === 1 ? options[0].id : null;
    if (preset) setValue('kost_id', preset);
    const roomNumber = (statusKamar?.aktif ? statusKamar.nomor_kamar : null) ?? tagihan.data?.roomNumber;
    if (roomNumber && !getValues('kamar_nomor')) setValue('kamar_nomor', roomNumber);
  }, [statusKamar, tagihan.data, kosOptions.data, getValues, setValue]);

  const selectedKos = kosOptions.data?.find((k) => k.id === kostId);
  const roomLine = [
    (statusKamar?.aktif ? statusKamar.nama_kamar : null) ?? tagihan.data?.roomName,
    selectedKos?.name ?? (statusKamar?.aktif ? statusKamar.nama_kost : null) ?? tagihan.data?.kosName,
  ]
    .filter(Boolean)
    .join(' • ');

  const submit = (kind: SubmitKind) =>
    handleSubmit((values) => {
      setEvidenceError(undefined);
      setSubmitting(kind);
      create.mutate(
        {
          payload: {
            kost_id: values.kost_id,
            kamar_nomor: values.kamar_nomor || undefined,
            kategori: values.kategori,
            judul: values.judul,
            deskripsi: values.deskripsi,
            kontak_pelapor: user?.phone ?? undefined,
            is_draft: kind === 'draft',
          },
          files,
        },
        {
          onSuccess: (res) => {
            setResult({ kind, ticket: res.data?.nomor_tiket ?? null });
            setFiles([]);
          },
          onError: (error) => {
            const fileError = Object.entries(getValidationErrors(error) ?? {}).find(([key]) => key.startsWith('bukti_files'));
            if (fileError) setEvidenceError(fileError[1][0]);
            handleFormError(error, setError, SERVER_FIELDS);
          },
          onSettled: () => setSubmitting(null),
        },
      );
    });

  return {
    form,
    user,
    kosOptions,
    roomLine,
    files,
    setFiles,
    evidenceError,
    result,
    closeResult: () => setResult(null),
    submit,
    submitting,
    pending: create.isPending,
  };
}
