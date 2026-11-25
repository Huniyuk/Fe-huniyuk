export const waLink = (phone: string, text?: string) => {
  const base = `https://wa.me/${phone.replace(/\D/g, '').replace(/^0/, '62')}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
};
