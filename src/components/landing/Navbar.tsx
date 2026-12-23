'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useSession } from 'next-auth/react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { BrandLogo } from '@/components/shared/BrandLogo';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface NavbarProps {
  transparentOnHero?: boolean;
}

export function Navbar({ transparentOnHero = false }: NavbarProps) {
  const { data: session } = useSession();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className={cn(
        'z-40 w-full transition-colors',
        transparentOnHero
          ? 'absolute top-0 inset-x-0 border-b border-white/10 bg-transparent'
          : 'sticky top-0 border-b border-white/10 bg-[#28060B]/90 backdrop-blur-md'
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <BrandLogo href="/" dark />

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-white/85">
          <Link
            href="/templates"
            className="transition-colors hover:text-gold"
          >
            Templates
          </Link>
          <Link
            href="/tree"
            className="transition-colors hover:text-gold"
          >
            Tree
          </Link>
          <Link
            href="/#how-it-works"
            className="transition-colors hover:text-gold"
          >
            How It Works
          </Link>
          <Link
            href="/#features"
            className="transition-colors hover:text-gold"
          >
            Features
          </Link>
          {session?.user && (
            <Link
              href="/dashboard"
              className="font-semibold text-gold transition-colors hover:text-white"
            >
              Dashboard
            </Link>
          )}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          {session?.user ? (
            <Link href="/dashboard">
              <Button
                size="sm"
                className="rounded-full px-5 bg-white text-burgundy-deep shadow-card hover:bg-cream"
              >
                Open Studio
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
          ) : (
            <>
              <Link href="/login">
                <Button
                  variant="ghost"
                  size="sm"
                  className="rounded-full px-4 border border-white/25 bg-white/10 text-white hover:bg-white/20 hover:text-white"
                >
                  Sign In
                </Button>
              </Link>
              <Link href="/signup">
                <Button
                  size="sm"
                  className="rounded-full px-5 bg-white text-burgundy-deep shadow-card hover:bg-cream"
                >
                  Get Started
                </Button>
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="md:hidden rounded-lg p-2 text-white hover:bg-white/10"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#28060B] px-4 py-4 space-y-3 text-white shadow-lg">
          <div className="flex flex-col space-y-2 text-sm font-medium">
            <Link
              href="/templates"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 hover:bg-white/10"
            >
              Templates
            </Link>
            <Link
              href="/tree"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 hover:bg-white/10"
            >
              Christmas Tree
            </Link>
            <Link
              href="/#how-it-works"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 hover:bg-white/10"
            >
              How It Works
            </Link>
            <Link
              href="/#features"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 hover:bg-white/10"
            >
              Features
            </Link>
          </div>
          <div className="pt-2 border-t border-white/10 flex flex-col gap-2">
            {session?.user ? (
              <Link href="/dashboard" onClick={() => setMobileOpen(false)}>
                <Button className="w-full rounded-full bg-white text-burgundy-deep hover:bg-cream">
                  Go to Dashboard
                </Button>
              </Link>
            ) : (
              <>
                <Link href="/login" onClick={() => setMobileOpen(false)}>
                  <Button
                    variant="outline"
                    className="w-full rounded-full border-white/30 bg-white/10 text-white hover:bg-white/20"
                  >
                    Sign In
                  </Button>
                </Link>
                <Link href="/signup" onClick={() => setMobileOpen(false)}>
                  <Button className="w-full rounded-full bg-white text-burgundy-deep hover:bg-cream">
                    Get Started
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
