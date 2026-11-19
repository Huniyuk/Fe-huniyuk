const rupiah = new Intl.NumberFormat('id-ID');

/** 1850000 -> "Rp 1.850.000" (format yang dipakai di desain). */
export const formatRupiah = (value: number): string => `Rp ${rupiah.format(value)}`;
