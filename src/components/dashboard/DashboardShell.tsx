'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut, useSession } from 'next-auth/react';
import {
  LayoutDashboard,
  Sparkles,
  TreePine,
  User,
  LogOut,
  LogIn,
  Menu,
  X,
  Plus,
} from 'lucide-react';
import { BrandLogo } from '@/components/shared/BrandLogo';
import { SnowfallOverlay } from '@/components/shared/SnowfallOverlay';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn, getInitials } from '@/lib/utils';

interface DashboardShellProps {
  children: React.ReactNode;
  onCreateNew?: () => void;
}

const NAV_ITEMS = [
  { href: '/dashboard', label: 'Home', icon: LayoutDashboard },
  { href: '/templates', label: 'Templates', icon: Sparkles },
  { href: '/tree', label: 'Tree', icon: TreePine },
  { href: '/profile', label: 'Profile', icon: User },
];

export function DashboardShell({ children, onCreateNew }: DashboardShellProps) {
  const pathname = usePathname();
  const { data: session } = useSession();
  const [mobileOpen, setMobileOpen] = useState(false);

  const sidebarContent = (
    <div className="relative flex h-full flex-col justify-between overflow-hidden bg-gradient-to-b from-[#7A101A] via-[#5B0A13] to-[#3B050B] p-4 text-white">
      {/* Softly Overlapping Romantic Couple Photo Background */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <img
          src="/images/couple-cozy-eve.jpg"
          alt=""
          aria-hidden="true"
          className="h-full w-full scale-105 object-cover object-[52%_45%] opacity-[0.62]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(107,13,23,0.92) 0%, rgba(88,10,19,0.68) 32%, rgba(62,6,13,0.12) 56%, rgba(42,4,9,0.28) 76%, rgba(28,3,7,0.94) 100%)',
          }}
        />
      </div>

      <SnowfallOverlay density="subtle" tone="light" />

      <div className="relative z-10 space-y-6">
        <div className="px-2 pt-1">
          <BrandLogo href="/" size="sm" dark />
        </div>

        {onCreateNew ? (
          <Button
            onClick={() => {
              setMobileOpen(false);
              onCreateNew();
            }}
            className="w-full justify-center rounded-full bg-white text-burgundy-deep hover:bg-cream shadow-card"
          >
            <Plus className="h-4 w-4" />
            Create New Card
          </Button>
        ) : (
          <Link href="/dashboard?create=1" onClick={() => setMobileOpen(false)}>
            <Button className="w-full justify-center rounded-full bg-white text-burgundy-deep hover:bg-cream shadow-card">
              <Plus className="h-4 w-4" />
              Create New Card
            </Button>
          </Link>
        )}

        <nav className="space-y-1.5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active =
              pathname === item.href ||
              (item.href !== '/dashboard' && pathname.startsWith(`${item.href}/`));
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  'flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all',
                  active
                    ? 'bg-white/18 text-white shadow-sm ring-1 ring-white/20 backdrop-blur-sm'
                    : 'text-white/75 hover:bg-white/10 hover:text-white'
                )}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Script Tagline + Profile Footer */}
      <div className="relative z-10 space-y-2 pt-2">
        <p className="pointer-events-none pb-0.5 text-center font-script text-2xl text-gold drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
          Together Always ♡
        </p>

        <div className="space-y-1.5 border-t border-white/15 pt-3">
          {session?.user ? (
            <>
              <Link
                href="/profile"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2.5 rounded-xl p-2 hover:bg-white/10 transition-colors"
              >
                <Avatar className="h-9 w-9 border-white/30">
                  {session.user.avatarUrl && (
                    <AvatarImage
                      src={session.user.avatarUrl}
                      alt={session.user.name || ''}
                    />
                  )}
                  <AvatarFallback
                    className="text-xs text-white"
                    style={{
                      backgroundColor: session.user.partnerColor || '#B91C2B',
                    }}
                  >
                    {getInitials(session.user.name)}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-semibold text-white">
                    {session.user.name || 'Creator'}
                  </p>
                  <p className="truncate text-[11px] text-white/65">
                    {session.user.email || ''}
                  </p>
                </div>
              </Link>

              <Button
                variant="outline"
                size="sm"
                onClick={() => signOut({ callbackUrl: '/' })}
                className="w-full justify-center gap-2 rounded-xl border border-gold/35 bg-white/10 text-xs font-medium text-white shadow-sm backdrop-blur-sm transition-all hover:border-gold/60 hover:bg-burgundy/80 hover:text-white"
              >
                <LogOut className="h-3.5 w-3.5 text-gold" />
                Sign Out
              </Button>
            </>
          ) : (
            <div className="space-y-2 pt-1">
              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className="block"
              >
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full justify-center gap-2 rounded-xl border border-gold/35 bg-white/10 text-xs font-medium text-white shadow-sm backdrop-blur-sm transition-all hover:border-gold/60 hover:bg-white/20 hover:text-white"
                >
                  <LogIn className="h-3.5 w-3.5 text-gold" />
                  Sign In
                </Button>
              </Link>
              <Link
                href="/signup"
                onClick={() => setMobileOpen(false)}
                className="block"
              >
                <Button
                  size="sm"
                  className="w-full justify-center rounded-xl bg-gold text-xs font-semibold text-burgundy-deep hover:bg-gold-hover shadow-gold"
                >
                  Create Free Account
                </Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen cozy-velvet-deep text-white flex flex-col lg:flex-row">
      {/* Mobile Header */}
      <header className="lg:hidden sticky top-0 z-30 flex h-14 items-center justify-between border-b border-white/10 bg-[#28060B]/95 px-4 backdrop-blur">
        <BrandLogo href="/" size="sm" dark />
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          className="rounded-lg p-2 text-white hover:bg-white/10"
          aria-label="Open navigation"
        >
          <Menu className="h-5 w-5" />
        </button>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-charcoal/50 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 h-full w-64 shadow-2xl">
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="absolute right-3 top-3 z-20 rounded-lg p-1.5 text-white/80 hover:bg-white/15"
              aria-label="Close navigation"
            >
              <X className="h-4 w-4" />
            </button>
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen shadow-card">
        {sidebarContent}
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 px-3.5 py-5 sm:px-8 sm:py-8">
        <div className="mx-auto max-w-6xl">{children}</div>
      </main>
    </div>
  );
}
