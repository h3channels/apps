import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t border-border bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div>
            <h3 className="text-sm font-semibold text-fg">Documentation</h3>
            <ul className="mt-4 space-y-3">
              <li>
                <Link href="/docs/introduction" className="text-sm text-muted hover:text-brand">
                  Introduction
                </Link>
              </li>
              <li>
                <Link href="/docs/getting-started" className="text-sm text-muted hover:text-brand">
                  Getting Started
                </Link>
              </li>
              <li>
                <Link href="/docs/protocol" className="text-sm text-muted hover:text-brand">
                  Protocol
                </Link>
              </li>
              <li>
                <Link href="/docs/sdk-js" className="text-sm text-muted hover:text-brand">
                  SDK Reference
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-fg">Resources</h3>
            <ul className="mt-4 space-y-3">
              <li>
                <Link href="/pricing" className="text-sm text-muted hover:text-brand">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/security" className="text-sm text-muted hover:text-brand">
                  Security
                </Link>
              </li>
              <li>
                <Link href="/changelog" className="text-sm text-muted hover:text-brand">
                  Changelog
                </Link>
              </li>
              <li>
                <a
                  href="/status"
                  className="text-sm text-muted hover:text-brand"
                >
                  Status
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-fg">Community</h3>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href="https://github.com/h3channels/h3channels"
                  className="text-sm text-muted hover:text-brand"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/h3channels/h3channels/discussions"
                  className="text-sm text-muted hover:text-brand"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Discussions
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/h3channels/h3channels/issues"
                  className="text-sm text-muted hover:text-brand"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Issues
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-fg">Legal</h3>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href="https://github.com/h3channels/h3channels/blob/main/LICENSE"
                  className="text-sm text-muted hover:text-brand"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  License (MIT)
                </a>
              </li>
              <li>
                <a
                  href="/privacy"
                  className="text-sm text-muted hover:text-brand"
                >
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-8">
          <p className="text-sm text-muted">
            © {new Date().getFullYear()} H3Channels. Open source under MIT License.
          </p>
        </div>
      </div>
    </footer>
  );
}

