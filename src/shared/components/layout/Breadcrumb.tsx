import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';

export interface Crumb {
  label: string;
  to?: string;
}

export function Breadcrumb({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs text-body">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <Fragment key={item.label}>
              {i > 0 && (
                <li aria-hidden="true" className="text-subtle">
                  /
                </li>
              )}
              <li className="flex items-center gap-1">
                {i === 0 && <Icon icon="material-symbols:home-outline" className="size-3.5" aria-hidden="true" />}
                {last || !item.to ? (
                  <span aria-current={last ? 'page' : undefined} className={last ? 'font-semibold text-brand' : undefined}>
                    {item.label}
                  </span>
                ) : (
                  <Link to={item.to} className="hover:text-brand">
                    {item.label}
                  </Link>
                )}
              </li>
            </Fragment>
          );
        })}
      </ol>
    </nav>
  );
}
