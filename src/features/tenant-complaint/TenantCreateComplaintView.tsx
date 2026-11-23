import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Icon } from '@iconify/react';

import { Header } from '@/shared/components/layout/Header';
import { Footer } from '@/shared/components/layout/Footer';
import type { HeaderUser } from '@/shared/components/layout/layout.type';
import { PATHS } from '@/shared/config/paths';
import { useAuthStore } from '@/shared/stores/auth.store';
import { useLogout } from '@/features/auth';

import {
  demoTenant,
  footerLinks,
  navItems,
  notificationCount,
} from '@/features/tenant-dashboard/data/tenant-dashboard.mock';

import {
  facilityCategories,
  initialAttachedFiles,
  tenantRoomInfo,
  type AttachedMediaItem,
} from './data/create-complaint.mock';

export function TenantCreateComplaintView() {
  const user = useAuthStore((s) => s.user);
  const logout = useLogout();
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [selectedCategory, setSelectedCategory] = useState<string>('ac');
  const [otherIssue, setOtherIssue] = useState<string>(
    'AC meneteskan air & tidak dingin',
  );
  const [description, setDescription] = useState<string>(
    'Unit AC kamar 204 mulai meneteskan air di sisi kanan sejak kemarin malam sekitar pukul 22.00 WIB. Tetesan air mengenai lantai tepat di bawah meja belajar. Selain itu hembusan angin terasa seperti angin biasa dan suhu kamar tidak turun meski diset ke 20 derajat Celcius. Remote AC masih berfungsi normal.',
  );
  const [attachments, setAttachments] = useState<AttachedMediaItem[]>(
    initialAttachedFiles,
  );

  const profile: HeaderUser = user
    ? {
        fullName: user.name,
        firstName: user.name.split(/\s+/)[0] ?? user.name,
        avatarUrl: user.avatarUrl,
      }
    : demoTenant;

  const activeNavItems = navItems.map((item) => ({
    ...item,
    active: item.href === PATHS.tenantComplaints,
  }));

  const handleRemoveFile = (id: string) => {
    setAttachments((prev) => prev.filter((item) => item.id !== id));
  };

  const handleFileUpload = (files: FileList | null) => {
    if (!files || files.length === 0) return;

    const remainingSlots = Math.max(0, 4 - attachments.length);
    const selectedFiles = Array.from(files).slice(0, remainingSlots);

    const newItems: AttachedMediaItem[] = selectedFiles.map((file, idx) => {
      const ext = file.name.split('.').pop()?.toUpperCase();
      const fileType: 'JPG' | 'PNG' | 'MP4' =
        ext === 'PNG' ? 'PNG' : ext === 'MP4' ? 'MP4' : 'JPG';

      return {
        id: `upload-${Date.now()}-${idx}`,
        fileName: file.name,
        fileSize: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
        uploadedAt: 'Baru saja',
        fileType,
        previewUrl: URL.createObjectURL(file),
      };
    });

    setAttachments((prev) => [...prev, ...newItems]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(PATHS.tenantComplaints);
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header
        user={profile}
        navItems={activeNavItems}
        notificationCount={notificationCount}
        onLogout={() => logout.mutate()}
      />

      <main className="flex-1 pt-16 xl:pt-20">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-6 px-4 py-6 sm:px-6 lg:gap-7 lg:px-12 lg:py-8">
          {/* Breadcrumb, Judul Halaman & Tombol Kembali */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <nav className="mb-2.5 flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
                <Link
                  to={PATHS.tenant}
                  className="transition hover:text-[#1E293B]"
                >
                  Dashboard
                </Link>
                <span>›</span>
                <Link
                  to={PATHS.tenantComplaints}
                  className="transition hover:text-[#1E293B]"
                >
                  Laporan & Keluhan
                </Link>
                <span>›</span>
                <span className="font-semibold text-brand">
                  Buat Laporan Baru
                </span>
              </nav>

              <h1 className="text-2xl font-bold tracking-tight text-[#1E293B] sm:text-[30px]">
                Formulir Laporan Kendala & Kerusakan Kamar
              </h1>

              <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-slate-500 sm:text-sm">
                Sampaikan kendala fasilitas kamar Anda dengan detail agar tim
                teknisi KosPedia dapat segera menindaklanjuti dan menjadwalkan
                perbaikan secara terstruktur.
              </p>
            </div>

            <Link
              to={PATHS.tenantComplaints}
              className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-[#1E293B] shadow-2xs transition hover:bg-slate-50 sm:self-center"
            >
              <Icon
                icon="material-symbols:arrow-back-rounded"
                className="size-4"
                aria-hidden="true"
              />
              <span>Kembali ke Daftar Laporan</span>
            </Link>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Section 1: Data Kamar & Penghuni */}
            <section className="rounded-2xl bg-white p-5 shadow-[0_2px_10px_rgba(15,23,42,0.03)] sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <div className="flex size-10 items-center justify-center rounded-xl bg-[#99F6E4]/80 text-brand">
                    <Icon
                      icon="material-symbols:badge-outline"
                      className="size-5"
                      aria-hidden="true"
                    />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-[#1E293B] sm:text-[17px]">
                      Data Kamar & Penghuni
                    </h2>
                    <p className="text-xs text-slate-500">
                      Terverifikasi otomatis dari profil sewa aktif Anda
                    </p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#6EE7B7] px-3 py-1 text-[11px] font-semibold text-[#064E3B]">
                  <Icon
                    icon="material-symbols:check-circle-outline-rounded"
                    className="size-3.5 text-[#065F46]"
                    aria-hidden="true"
                  />
                  <span>Terverifikasi</span>
                </span>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl bg-[#F4F6FB] px-5 py-4">
                  <p className="text-[10px] font-bold tracking-wider text-slate-500 uppercase">
                    Nama Penghuni
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#1E293B]">
                    {tenantRoomInfo.tenantName}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {tenantRoomInfo.roomDetail}
                  </p>
                </div>

                <div className="rounded-xl bg-[#F4F6FB] px-5 py-4">
                  <p className="text-[10px] font-bold tracking-wider text-slate-500 uppercase">
                    Kontak WhatsApp Aktif
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#1E293B]">
                    {tenantRoomInfo.whatsappNumber}
                  </p>
                  <p className="mt-0.5 inline-flex items-center gap-1.5 text-[11px] font-semibold text-brand">
                    <Icon
                      icon="material-symbols:chat-outline-rounded"
                      className="size-3.5"
                      aria-hidden="true"
                    />
                    <span>{tenantRoomInfo.whatsappNote}</span>
                  </p>
                </div>
              </div>
            </section>

            {/* Section 2: Rincian Kendala & Kerusakan */}
            <section className="rounded-2xl bg-white p-5 shadow-[0_2px_10px_rgba(15,23,42,0.03)] sm:p-6">
              <div className="flex items-center gap-3">
                <div className="flex size-9 items-center justify-center rounded-xl bg-brand text-white">
                  <Icon
                    icon="material-symbols:home-repair-service-outline-rounded"
                    className="size-5"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-[#1E293B] sm:text-base">
                    Rincian Kendala & Kerusakan
                  </h2>
                  <p className="text-[11px] text-slate-500">
                    Pilih kategori dan jelaskan pokok permasalahan
                  </p>
                </div>
              </div>

              {/* Grid 4x2 Kategori Fasilitas */}
              <div className="mt-5">
                <label className="block text-xs font-bold text-[#1E293B]">
                  Kategori Fasilitas <span className="text-red-500">*</span>
                </label>

                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {facilityCategories.map((cat) => {
                    const isSelected = selectedCategory === cat.id;

                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setSelectedCategory(cat.id)}
                        className={`flex cursor-pointer flex-col items-center justify-center rounded-xl px-4 py-5 text-center transition-all ${
                          isSelected
                            ? 'border-2 border-brand bg-[#E6F4F1]/45 shadow-2xs'
                            : 'border border-transparent bg-[#F4F6FB] hover:bg-[#EEF2F6]'
                        }`}
                      >
                        <div
                          className={`flex size-10 items-center justify-center rounded-full ${
                            isSelected
                              ? 'bg-[#CCFBF1] text-brand'
                              : 'bg-white text-brand shadow-2xs'
                          }`}
                        >
                          <Icon
                            icon={cat.icon}
                            className="size-5"
                            aria-hidden="true"
                          />
                        </div>

                        <span className="mt-3 text-xs font-bold text-[#1E293B]">
                          {cat.title}
                        </span>
                        <span className="mt-0.5 text-[11px] text-slate-500">
                          {cat.subtitle}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Input Atau masalah lainnya */}
              <div className="mt-5">
                <label
                  htmlFor="other-issue"
                  className="block text-xs font-bold text-[#1E293B]"
                >
                  Atau masalah lain nya<span className="text-red-500">*</span>
                </label>
                <input
                  id="other-issue"
                  type="text"
                  value={otherIssue}
                  onChange={(e) => setOtherIssue(e.target.value)}
                  placeholder="Contoh: AC meneteskan air & tidak dingin"
                  className="mt-2 w-full rounded-xl border border-transparent bg-[#F4F6FB] px-4 py-3 text-xs font-medium text-[#1E293B] outline-none transition placeholder:text-slate-400 focus:border-brand/40 focus:bg-white sm:text-[13px]"
                />
              </div>

              {/* Textarea Deskripsi Detail */}
              <div className="mt-5">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="issue-description"
                    className="text-xs font-bold text-[#1E293B]"
                  >
                    Deskripsi Detail & Gejala Kerusakan{' '}
                    <span className="text-red-500">*</span>
                  </label>
                  <span className="text-[11px] text-slate-400">
                    Min. 20 karakter
                  </span>
                </div>

                <textarea
                  id="issue-description"
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Jelaskan gejala kerusakan secara lengkap..."
                  className="mt-2 w-full resize-none rounded-xl border border-transparent bg-[#F4F6FB] p-4 text-xs leading-relaxed text-[#1E293B] outline-none transition placeholder:text-slate-400 focus:border-brand/40 focus:bg-white sm:text-[13px]"
                />
              </div>
            </section>

            {/* Section 3: Unggah Bukti Foto / Video */}
            <section className="rounded-2xl bg-white p-5 shadow-[0_2px_10px_rgba(15,23,42,0.03)] sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-xl bg-[#6EE7B7] text-brand">
                    <Icon
                      icon="material-symbols:photo-camera-outline-rounded"
                      className="size-5"
                      aria-hidden="true"
                    />
                  </div>
                  <div>
                    <h2 className="text-[15px] font-bold text-[#1E293B] sm:text-base">
                      Unggah Bukti Foto / Video
                    </h2>
                    <p className="text-[11px] text-slate-500">
                      Bantu teknisi menyiapkan sparepart yang tepat sebelum datang
                    </p>
                  </div>
                </div>

                <span className="text-[11px] font-medium text-slate-500">
                  Maks. 3 Foto & 1 Video
                </span>
              </div>

              {/* Dropzone Area */}
              <div
                onClick={() => fileInputRef.current?.click()}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  handleFileUpload(e.dataTransfer.files);
                }}
                className="mt-5 flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-slate-500/80 bg-[#F4F6FB] px-4 py-9 text-center transition hover:border-brand hover:bg-[#EEF2F6]"
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  accept="image/jpeg,image/png,video/mp4"
                  className="hidden"
                  onChange={(e) => handleFileUpload(e.target.files)}
                />

                <div className="flex size-12 items-center justify-center rounded-full bg-[#6EE7B7] text-brand">
                  <Icon
                    icon="material-symbols:cloud-upload-outline-rounded"
                    className="size-5"
                    aria-hidden="true"
                  />
                </div>

                <p className="mt-3.5 text-xs font-bold text-[#1E293B] sm:text-[13px]">
                  Seret & lepas foto atau video kerusakan di sini
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  atau{' '}
                  <span className="font-semibold text-brand underline">
                    Klik untuk telusuri dari perangkat
                  </span>
                </p>
                <p className="mt-2.5 text-[11px] text-slate-400">
                  Format: JPG, PNG, atau MP4 (Ukuran maksimal 15MB per file)
                </p>
              </div>

              {/* File Terlampir */}
              <div className="mt-5">
                <p className="text-xs font-bold text-[#1E293B]">
                  File Terlampir ({attachments.length} / 4)
                </p>

                <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {attachments.map((file) => (
                    <div
                      key={file.id}
                      className="flex items-center justify-between gap-3 rounded-xl bg-[#F4F6FB] p-3"
                    >
                      <div className="flex min-w-0 items-center gap-3.5">
                        <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-xl bg-slate-200">
                          <img
                            src={file.previewUrl}
                            alt={file.fileName}
                            referrerPolicy="no-referrer"
                            className="size-full object-cover"
                          />
                          <span className="absolute right-1 bottom-1 rounded bg-white/95 px-1.5 py-0.5 text-[9px] font-bold text-[#1E293B] shadow-2xs">
                            {file.fileType}
                          </span>
                        </div>

                        <div className="min-w-0">
                          <p className="truncate text-xs font-bold text-[#1E293B]">
                            {file.fileName}
                          </p>
                          <p className="mt-0.5 text-[11px] text-slate-500">
                            {file.fileSize} • {file.uploadedAt}
                          </p>
                          <p className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-brand">
                            <Icon
                              icon="material-symbols:check-circle-outline-rounded"
                              className="size-3.5"
                              aria-hidden="true"
                            />
                            <span>Terunggah</span>
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleRemoveFile(file.id)}
                        aria-label={`Hapus ${file.fileName}`}
                        className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-slate-600 transition hover:bg-white hover:text-red-500"
                      >
                        <Icon
                          icon="material-symbols:delete-outline-rounded"
                          className="size-4.5"
                        />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Footer Tombol Aksi Bawah */}
            <div className="flex flex-wrap items-center justify-end gap-4 pt-2">
              <button
                type="button"
                onClick={() => navigate(PATHS.tenantComplaints)}
                className="cursor-pointer rounded-xl bg-[#EEF2FF] px-6 py-3 text-xs font-semibold text-[#1E293B] transition hover:bg-[#E0E7FF] sm:text-[13px]"
              >
                Simpan Draf Laporan
              </button>

              <button
                type="submit"
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-brand px-7 py-3 text-xs font-semibold text-white shadow-sm transition hover:opacity-90 sm:text-[13px]"
              >
                <Icon
                  icon="material-symbols:send-outline-rounded"
                  className="size-4"
                  aria-hidden="true"
                />
                <span>Kirim Laporan Kerusakan Sekarang</span>
              </button>
            </div>
          </form>
        </div>
      </main>

      <Footer links={footerLinks} />
    </div>
  );
}