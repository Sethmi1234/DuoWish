'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useSession } from 'next-auth/react';
import { Menu, X, Sparkles, ArrowRight } from 'lucide-react';
import { BrandLogo } from '@/components/shared/BrandLogo';
import { Button } from '@/components/ui/button';

export function Navbar() {
  const { data: session } = useSession();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/70 bg-cream/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <BrandLogo href="/" />

        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-charcoal-muted">
          <Link
            href="/templates"
            className="transition-colors hover:text-burgundy"
          >
            Templates
          </Link>
          <Link
            href="/#how-it-works"
            className="transition-colors hover:text-burgundy"
          >
            How It Works
          </Link>
          <Link
            href="/#features"
            className="transition-colors hover:text-burgundy"
          >
            Features
          </Link>
          {session?.user && (
            <Link
              href="/dashboard"
              className="text-forest font-semibold transition-colors hover:text-burgundy"
            >
              My Dashboard
            </Link>
          )}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          {session?.user ? (
            <Link href="/dashboard">
              <Button size="sm" className="rounded-full px-5">
                Open Dashboard
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
          ) : (
            <>
              <Link href="/login">
                <Button variant="ghost" size="sm" className="rounded-full px-4">
                  Log in
                </Button>
              </Link>
              <Link href="/signup">
                <Button size="sm" className="rounded-full px-5 shadow-sm">
                  <Sparkles className="h-3.5 w-3.5 text-gold" />
                  Start Creating
                </Button>
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="md:hidden rounded-lg p-2 text-charcoal hover:bg-cream-dark"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-cream px-4 py-4 space-y-3">
          <div className="flex flex-col space-y-2 text-sm font-medium">
            <Link
              href="/templates"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 hover:bg-cream-dark"
            >
              Templates
            </Link>
            <Link
              href="/#how-it-works"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 hover:bg-cream-dark"
            >
              How It Works
            </Link>
            <Link
              href="/#features"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 hover:bg-cream-dark"
            >
              Features
            </Link>
          </div>
          <div className="pt-2 border-t border-border flex flex-col gap-2">
            {session?.user ? (
              <Link href="/dashboard" onClick={() => setMobileOpen(false)}>
                <Button className="w-full rounded-full">Go to Dashboard</Button>
              </Link>
            ) : (
              <>
                <Link href="/login" onClick={() => setMobileOpen(false)}>
                  <Button variant="outline" className="w-full rounded-full">
                    Log in
                  </Button>
                </Link>
                <Link href="/signup" onClick={() => setMobileOpen(false)}>
                  <Button className="w-full rounded-full">Start Creating</Button>
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
