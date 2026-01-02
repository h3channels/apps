'use client';

import Link from 'next/link';
import { useState } from 'react';
import { SearchModal } from './SearchModal';

export function Header() {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-border bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <div className="flex items-center">
              <Link href="/" className="text-xl font-bold text-fg hover:text-brand">
                H3Channels
              </Link>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <Link
                href="/docs/introduction"
                className="text-sm font-medium text-fg hover:text-brand"
              >
                Docs
              </Link>
              <Link href="/pricing" className="text-sm font-medium text-fg hover:text-brand">
                Pricing
              </Link>
              <Link href="/security" className="text-sm font-medium text-fg hover:text-brand">
                Security
              </Link>
              <Link href="/changelog" className="text-sm font-medium text-fg hover:text-brand">
                Changelog
              </Link>
              <a
                href="https://github.com/h3channels/h3channels"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-fg hover:text-brand"
              >
                GitHub
              </a>
            </nav>

            {/* Search & CTA */}
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setSearchOpen(true)}
                className="hidden sm:flex items-center space-x-2 rounded-md border border-border bg-surface px-3 py-1.5 text-sm text-muted hover:border-brand/50"
              >
                <span>Search</span>
                <kbd className="rounded border border-border bg-white px-1.5 py-0.5 text-xs">
                  ⌘K
                </kbd>
              </button>

              <button
                onClick={() => setSearchOpen(true)}
                className="sm:hidden rounded-md border border-border bg-surface p-2 text-muted hover:border-brand/50"
                aria-label="Search"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </button>

              <Link
                href="/docs/getting-started"
                className="rounded-md bg-brand px-4 py-2 text-sm font-medium text-white hover:bg-brand-dark"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </header>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}

