'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { docsNav } from '@/lib/nav';
import { Badge } from './Badge';

export function DocsSidebar() {
  const pathname = usePathname();

  return (
    <nav className="w-64 flex-shrink-0">
      <div className="sticky top-20 max-h-[calc(100vh-5rem)] overflow-y-auto py-8">
        {docsNav.map((section) => (
          <div key={section.title} className="mb-8">
            <h4 className="mb-3 text-sm font-semibold text-fg">{section.title}</h4>
            <ul className="space-y-2">
              {section.items.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`flex items-center justify-between rounded-md px-3 py-1.5 text-sm ${
                        isActive
                          ? 'bg-brand/10 font-medium text-brand'
                          : 'text-muted hover:bg-surface hover:text-fg'
                      }`}
                    >
                      <span>{item.title}</span>
                      {item.badge && (
                        <Badge variant={item.badge}>
                          {item.badge.toUpperCase()}
                        </Badge>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </nav>
  );
}

