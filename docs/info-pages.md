# Halaman Informasi (Tentang, Kontak, FAQ)

## 1. Ringkasan & Role Terkait
- **Deskripsi Singkat:** Halaman publik statis: **Tentang Kami** (`/tentang`), **Kontak** (`/kontak`, berisi form pesan), dan **FAQ** (`/faq`). Tamu melihat header landing; pengguna login melihat header portal sesuai role.
- **Role Pengguna:** Tamu & semua role.
- **Folder:** `src/features/info-pages/`.

## 2. Alur Pengguna (User Flow)
**Tentang:** pengguna membaca cerita, visi-misi, dan fitur unggulan HuniYuk.

**Kontak**
1. Pengguna melihat info kontak (WhatsApp, email) atau mengisi form: nama, email, nomor HP, sumber info, dan pesan.
2. Sistem memvalidasi form (Zod).
3. Bila valid, dialog "pesan terkirim" tampil dan form dikosongkan. Pesan belum dikirim ke backend.

**FAQ:** pengguna membuka-tutup pertanyaan, melihat info rekening bersama (escrow), dan tautan bantuan (WhatsApp CS, email).

## 3. Daftar Endpoint API
| Method | Endpoint | Deskripsi | Keterangan Payload / Response |
| :--- | :--- | :--- | :--- |
| – | – | Belum ada endpoint | Konten dari `data/about.data.ts` & `data/faq.data.ts`; form kontak hanya divalidasi di sisi klien |

## 4. Komponen & Catatan Teknis
- **Komponen Utama:** `InfoLayout.tsx`, `SiteFooter.tsx`, `AboutView.tsx` (+ `about/AboutHero.tsx`, `AboutStory.tsx`, `AboutVisionMission.tsx`, `FeatureGrid.tsx`), `ContactView.tsx`, `ContactForm.tsx`, `FaqView.tsx` (+ `faq/FaqHero.tsx`, `FaqList.tsx`, `EscrowCard.tsx`, `FaqSupport.tsx`).
- **Skema:** `contact.schema.ts`. Nama wajib, email valid, nomor HP format Indonesia, pesan min 10 karakter.
- **Penanganan State:**
  - Error validasi tampil di bawah tiap field form kontak.
  - Tidak ada loading/empty karena konten statis.
- **Catatan:** form kontak belum terhubung ke endpoint (backend belum menyediakan). Saat tersedia, buat `api/contact.api.ts` + hook mutasi dan ganti handler `onSubmit` di `ContactForm.tsx`.
