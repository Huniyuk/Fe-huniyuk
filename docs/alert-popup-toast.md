# Daftar Alert, Popup & Toast

Inventaris semua umpan balik ke pengguna di web HuniYuk: toast, dialog/modal, overlay, dan alert inline.

## 1. Toast

Toast memakai `sonner` (`toast.success` / `toast.error` / `toast.info`) dan hilang sendiri.

### Global

| Sumber | Jenis | Kapan muncul |
|---|---|---|
| [error-handler.ts](../src/shared/utils/error-handler.ts) `notifyApiError` | error | Setiap query TanStack yang gagal. Dikecualikan: query dengan `meta: { silent: true }` dan error 401 |

### Akun & Auth

| File | Jenis | Pesan |
|---|---|---|
| [OtpStep.tsx](../src/features/account/components/password/OtpStep.tsx) | success | "Kode verifikasi baru telah dikirim." |
| [NewPasswordStep.tsx](../src/features/account/components/password/NewPasswordStep.tsx) | error | "Sesi verifikasi berakhir. Masukkan kode OTP baru." |
| [ForgotOtpStep.tsx](../src/features/auth/components/forgot/ForgotOtpStep.tsx) | success | "Kode verifikasi baru telah dikirim." |
| [ForgotResetStep.tsx](../src/features/auth/components/forgot/ForgotResetStep.tsx) | error | Pesan error OTP dari BE |
| [ProfileHeaderCard.tsx](../src/features/account/components/profile/ProfileHeaderCard.tsx) | error | "File harus berupa gambar (JPG/PNG)." |
| | error | "Ukuran foto maksimal 2 MB." |
| | info | "Foto dipilih. Tekan "Simpan Perubahan" untuk menyimpan." |
| [ProfileView.tsx](../src/features/account/components/ProfileView.tsx) | success | "Foto profil berhasil dihapus." |
| [useProfileSave.ts](../src/features/account/hooks/useProfileSave.ts) | error | Error middleware OTP saat simpan profil |
| [profile-errors.ts](../src/features/account/utils/profile-errors.ts) | error | Pesan error dari BE |

### Penyewa

| File | Jenis | Pesan |
|---|---|---|
| [BookingCard.tsx](../src/features/kos-detail/components/booking/BookingCard.tsx) | info | "Masuk atau daftar akun penyewa dulu untuk mengajukan sewa." |
| | error | "Pengajuan sewa hanya bisa dilakukan dengan akun penyewa." |
| [ActiveBill.tsx](../src/features/tagihan/components/ActiveBill.tsx) | success | "Instruksi pembayaran dibuat. Selesaikan pembayaran sebelum batas waktu." |
| | success | "Pembayaran terverifikasi. Terima kasih!" |
| | info | "Status tagihan: {label}." |
| | success | "Auto-debit diaktifkan." / "Auto-debit dinonaktifkan." |
| [PaymentInstruction.tsx](../src/features/tagihan/components/PaymentInstruction.tsx) | success | "Nomor disalin." |
| | error | "Gagal menyalin. Salin manual: …" |
| [usePrintKuitansi.ts](../src/features/tagihan/hooks/usePrintKuitansi.ts) | error | "Izinkan pop-up di browser untuk membuka kuitansi." + error unduh |
| [ComplaintHistory.tsx](../src/features/tenant-complaint/components/ComplaintHistory.tsx) | success | "Konfirmasi & ulasan untuk Tiket #{id} berhasil dicatat." |
| [NotificationsView.tsx](../src/features/notifications/components/NotificationsView.tsx) | success | "Semua notifikasi ditandai sudah dibaca." |
| | success | "Notifikasi dihapus." |
| [FaqSupport.tsx](../src/features/info-pages/components/faq/FaqSupport.tsx) | success | "Terima kasih atas masukannya!" |
| | success | "Masukan diterima, kami akan memperjelas panduan ini." |

### Pemilik

| File | Jenis | Pesan |
|---|---|---|
| [ApproveReservationDialog.tsx](../src/features/owner-reservations/components/ApproveReservationDialog.tsx) | success | "Reservasi {nama} disetujui. Tagihan terbit untuk penyewa." |
| [ReservationsView.tsx](../src/features/owner-reservations/components/ReservationsView.tsx) | error | "Alasan penolakan wajib diisi." |
| | success | "Reservasi {nama} ditolak." |
| [CheckinView.tsx](../src/features/owner-checkin/components/CheckinView.tsx) | success | "Check-in {penyewa} disetujui." / "Check-in {penyewa} ditolak." |
| [RoomsView.tsx](../src/features/owner-rooms/components/RoomsView.tsx) | success | "{kamar} berhasil ditambahkan." |
| [usePropertyForm.ts](../src/features/owner-property/hooks/usePropertyForm.ts) | success | "Draft pendaftaran disimpan di perangkat ini." |

Setiap aksi pemilik di atas juga menampilkan toast error berisi pesan dari BE kalau request gagal.

## 2. Dialog / Popup

### Konfirmasi (`ConfirmDialog`)

| File | Judul |
|---|---|
| [ProfileView.tsx](../src/features/account/components/ProfileView.tsx) | "Hapus foto profil?" |
| [PartnerPanel.tsx](../src/features/admin-dashboard/components/PartnerPanel.tsx) | "Tolak / cabut verifikasi kos ini?" |
| [ReservationsView.tsx](../src/features/owner-reservations/components/ReservationsView.tsx) | "Tolak pengajuan reservasi?" |
| [RejectMovementDialog.tsx](../src/features/owner-checkin/components/RejectMovementDialog.tsx) | "Tolak permohonan check-in?" |

### Hasil aksi (`ResultDialog`)

| File | Judul |
|---|---|
| [ProfileView.tsx](../src/features/account/components/ProfileView.tsx) | "Profil berhasil disimpan!" |
| | "Kata sandi berhasil diubah!" |
| [PartnerPanel.tsx](../src/features/admin-dashboard/components/PartnerPanel.tsx) | "Kos berhasil diverifikasi!" / "Kos berhasil ditolak!" |
| [KosCurationView.tsx](../src/features/admin-dashboard/components/kurasi/KosCurationView.tsx) | Hasil kurasi, judul dari map `RESULT` |
| [KosCurationDetailView.tsx](../src/features/admin-dashboard/components/kurasi/KosCurationDetailView.tsx) | Hasil kurasi, judul dari map `RESULT` |
| [BookingCard.tsx](../src/features/kos-detail/components/booking/BookingCard.tsx) | "Pengajuan sewa terkirim!" |
| [LaporanFormView.tsx](../src/features/laporan-kerusakan/components/LaporanFormView.tsx) | "Laporan kerusakan terkirim!" / "Draf laporan tersimpan" |
| [PropertyFormView.tsx](../src/features/owner-property/components/PropertyFormView.tsx) | "Pendaftaran Terkirim!" |
| [ReportDialogs.tsx](../src/features/owner-dashboard/components/laporan/ReportDialogs.tsx) | Hasil tindakan laporan kerusakan |
| [ContactForm.tsx](../src/features/info-pages/components/ContactForm.tsx) | "Pesan berhasil dikirim!" |

### Form dalam dialog (`FormDialog`)

| File | Judul |
|---|---|
| [ApproveReservationDialog.tsx](../src/features/owner-reservations/components/ApproveReservationDialog.tsx) | "Setujui Reservasi" (pilih kamar) |
| [RoomUnitDialog.tsx](../src/features/owner-rooms/components/RoomUnitDialog.tsx) | "Tambah Kamar" |
| [AssignReportDialog.tsx](../src/features/owner-dashboard/components/laporan/AssignReportDialog.tsx) | "Tugaskan Teknisi" |
| [CompleteReportDialog.tsx](../src/features/owner-dashboard/components/laporan/CompleteReportDialog.tsx) | "Konfirmasi Penyelesaian & Terima Laporan" |
| [RejectReportDialog.tsx](../src/features/owner-dashboard/components/laporan/RejectReportDialog.tsx) | "Tolak Laporan Kerusakan" |
| [CurationReviewDialog.tsx](../src/features/admin-dashboard/components/kurasi/CurationReviewDialog.tsx) | "Tinjau & Kurasi Properti" |

### Modal lain

| File | Fungsi |
|---|---|
| [PasswordModal.tsx](../src/features/account/components/password/PasswordModal.tsx) | Ubah kata sandi (OTP → sandi baru) |
| [FilterModalShell.tsx](../src/shared/components/ui/FilterModalShell.tsx) | Filter katalog kos |
| [AdminFilterModalShell.tsx](../src/features/admin-dashboard/components/filters/AdminFilterModalShell.tsx) | Kerangka filter admin |
| [KosVerificationFilterModal.tsx](../src/features/admin-dashboard/components/filters/KosVerificationFilterModal.tsx) | Filter verifikasi kos (admin) |
| [UserFilterModal.tsx](../src/features/admin-dashboard/components/filters/UserFilterModal.tsx) | Filter pengguna (admin) |
| [TransactionDetailModal.tsx](../src/features/admin-dashboard/components/transactions/TransactionDetailModal.tsx) | Detail transaksi (admin) |
| [TransactionFilterModal.tsx](../src/features/admin-dashboard/components/transactions/TransactionFilterModal.tsx) | Filter periode dan metode transaksi (admin) |
| [ComplaintDetailModal.tsx](../src/features/tenant-complaint/components/ComplaintDetailModal.tsx) | Detail komplain penyewa |
| [PhotoLightbox.tsx](../src/features/kos-detail/components/PhotoLightbox.tsx) | Galeri foto kos layar penuh |

## 3. Overlay & alert inline

| File | Fungsi |
|---|---|
| [GlobalLoadingOverlay.tsx](../src/shared/components/feedback/GlobalLoadingOverlay.tsx) | Overlay "Memproses…" saat mutation berjalan (dikecualikan dengan `meta: { background: true }`). Overlay "Memuat…" hanya untuk query tanpa data yang diberi `meta: { blocking: true }` |
| [NoActiveKos.tsx](../src/shared/components/feedback/NoActiveKos.tsx) | Kartu kosong "belum punya kos aktif" di halaman penyewa |
| [GoogleCallbackView.tsx](../src/features/auth/components/GoogleCallbackView.tsx) | Halaman error "Gagal masuk dengan Google" |
| Field form (`role="alert"`) | Pesan validasi di bawah input |

## Catatan: toast ganda di `/penyewa/laporan`

Penyewa tanpa kos aktif mendapat 403 dari middleware `active.kost`. Halaman lalu menampilkan dua hal sekaligus:

1. toast error global dari `notifyApiError`, dan
2. kartu `NoActiveKos`.

Pesannya sama, jadi user melihatnya dua kali. Usulan perbaikan: query daftar laporan memakai `meta: { silent: true }`, atau 403 ditangkap di API layer seperti `dashboardSummary` di [laporan.api.ts](../src/features/laporan-kerusakan/api/laporan.api.ts). Dengan begitu yang tampil cukup kartu `NoActiveKos`.
