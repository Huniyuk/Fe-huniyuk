import type { ComponentProps } from 'react';
import { Link } from 'react-router-dom';

export function NavAnchor({ href, ...props }: ComponentProps<'a'> & { href: string }) {
  if (href.startsWith('/')) return <Link to={href} {...props} />;
  return <a href={href} {...props} />;
}
