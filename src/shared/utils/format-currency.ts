const rupiah = new Intl.NumberFormat('id-ID');

export const formatRupiah = (value: number): string => `Rp ${rupiah.format(value)}`;
