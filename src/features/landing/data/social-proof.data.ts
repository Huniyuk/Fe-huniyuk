import type { FaqItem, Testimonial } from '@/features/landing/types/landing.type';

export const testimonials: Testimonial[] = [
  {
    quote:
      'Sebagai maba asal Surabaya yang kuliah di UI Depok, saya sempat bingung cari kos. Berkat KosPedia, saya dapat kos putri dengan gerbang smart lock 5 menit dari kampus. Fotonya sama persis dengan aslinya!',
    name: 'Nadira Putri S.',
    role: 'Mahasiswi FEB Universitas Indonesia',
    avatar: '/images/landing/avatar-nadira.jpg',
  },
  {
    quote:
      'Kerja di SCBD butuh kosan strategis yang dekat stasiun KRL. Nemu kos di Tebet lewat KosPedia prosesnya cuma 1 jam sampai deal. Fasilitas WiFi 100Mbps sangat menunjang WFH tanpa kendala.',
    name: 'Bagas Wicaksono',
    role: 'Product Designer di Sudirman SCBD',
    avatar: '/images/landing/avatar-bagas.jpg',
  },
  {
    quote:
      'Paling suka sama fitur escrow payment-nya. Dulu pernah tertipu transfer DP langsung ke oknum kos abal-abal di medsos. Di KosPedia uang baru cair ke pemilik setelah saya pegang kunci kamar!',
    name: 'Farah Anindita',
    role: 'Data Analyst BSD Digital Hub',
    avatar: '/images/landing/avatar-farah.jpg',
  },
];

// Pertanyaan dari desain Figma. Jawaban belum ada di desain — draf, silakan disesuaikan tim.
export const faqs: FaqItem[] = [
  {
    question: 'Apakah ada biaya tambahan untuk memesan kos di KosPedia?',
    answer:
      'Tidak. Harga yang tertera adalah tarif resmi dari pemilik kos tanpa markup maupun biaya admin tersembunyi. Kamu hanya membayar sewa sesuai yang tercantum di halaman kos.',
  },
  {
    question: 'Bagaimana cara memastikan kos yang saya pilih aman dan terverifikasi?',
    answer:
      'Pilih kos berlabel "Terverifikasi". Tim inspektor kami sudah mendatangi lokasi, memvalidasi legalitas pemilik, memeriksa kebersihan fasilitas, dan mengambil foto asli tanpa filter berlebihan.',
  },
  {
    question: 'Bisakah saya melakukan survei lokasi langsung sebelum membayar?',
    answer:
      'Bisa. Gunakan fitur chat untuk menjadwalkan survei langsung dengan pemilik kos sesuai waktu senggangmu, atau manfaatkan tur virtual 360° dari halaman detail kos.',
  },
  {
    question: 'Bagaimana kebijakan pengembalian dana jika terjadi ketidaksesuaian?',
    answer:
      'Dana sewa ditahan di escrow resmi KosPedia dan baru diteruskan ke pemilik setelah kamu check-in. Jika kamar berbeda dari deskripsi, kamu berhak atas pengembalian dana 100%.',
  },
  {
    question: 'Saya pemilik kos, bagaimana cara mendaftarkan properti saya di KosPedia?',
    answer:
      'Klik "Pasang Iklan Kos", daftar sebagai Pemilik Kos, lalu lengkapi data properti dan kamar. Tim kami akan menjadwalkan survei verifikasi sebelum iklanmu tayang.',
  },
];
