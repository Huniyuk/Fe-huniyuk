import type { ComponentProps } from 'react';
import { Link } from 'react-router-dom';

/** Link router untuk path internal ("/..."), <a> biasa untuk anchor ("#...") & URL luar. */
export function NavAnchor({ href, ...props }: ComponentProps<'a'> & { href: string }) {
  if (href.startsWith('/')) return <Link to={href} {...props} />;
  return <a href={href} {...props} />;
}
