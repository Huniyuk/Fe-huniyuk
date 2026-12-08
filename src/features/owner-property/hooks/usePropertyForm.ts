import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useAuthStore } from '@/shared/stores/auth.store';
import { handleFormError } from '@/shared/utils/error-handler';
import { propertyApi, toAddKostPayload } from '@/features/owner-property/api/property.api';
import { PROPERTY_DEFAULTS, propertySchema, type PropertyFormValues } from '@/features/owner-property/schemas/property.schema';

const DRAFT_KEY = 'huniyuk-property-draft';

const SERVER_FIELDS = ['nama_kost', 'jumlah_kamar', 'alamat', 'harga', 'kapasitas_per_kamar', 'biaya_listrik_air', 'deskripsi', 'nama_fasilitas', 'foto_kost'] as const;

function readDraft(): PropertyFormValues {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    return raw ? { ...PROPERTY_DEFAULTS, ...(JSON.parse(raw) as Partial<PropertyFormValues>), setuju: false } : PROPERTY_DEFAULTS;
  } catch {
    return PROPERTY_DEFAULTS;
  }
}

function writeDraft(v: PropertyFormValues | null) {
  try {
    if (v) {
      const { foto_file: _f, dokumen_sertifikat: _s, dokumen_pbb: _p, dokumen_ktp: _k, ...serializable } = v;
      void _f;
      void _s;
      void _p;
      void _k;
      localStorage.setItem(DRAFT_KEY, JSON.stringify(serializable));
    } else localStorage.removeItem(DRAFT_KEY);
  } catch {
    return;
  }
}

export function usePropertyForm() {
  const user = useAuthStore((s) => s.user);
  const [submitted, setSubmitted] = useState<string | null>(null);
  const form = useForm<PropertyFormValues>({ resolver: zodResolver(propertySchema), defaultValues: readDraft() });

  const create = useMutation({ mutationFn: propertyApi.create });

  const submit = form.handleSubmit((values) =>
    create.mutate(toAddKostPayload(values), {
      onSuccess: () => {
        writeDraft(null);
        setSubmitted(values.nama_kost);
        form.reset(PROPERTY_DEFAULTS);
      },
      onError: (error) => handleFormError(error, form.setError, SERVER_FIELDS),
    }),
  );

  const saveDraft = () => {
    writeDraft(form.getValues());
    toast.success('Draft pendaftaran disimpan di perangkat ini.');
  };

  return { form, user, submit, saveDraft, pending: create.isPending, submitted, closeResult: () => setSubmitted(null) };
}
