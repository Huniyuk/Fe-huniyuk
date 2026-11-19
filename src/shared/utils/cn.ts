import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

// Daftarkan token kustom dari @theme (src/styles/index.css) agar tailwind-merge
// tidak salah mengira `text-2xs` sebagai warna lalu membuangnya.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ['2xs', 'title'],
      tracking: ['label', 'eyebrow', 'button'],
    },
  },
});

/** Gabungkan className + selesaikan konflik utilitas Tailwind (clsx + tailwind-merge). */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
