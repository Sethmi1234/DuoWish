'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut, useSession } from 'next-auth/react';
import {
  LayoutDashboard,
  Sparkles,
  User,
  LogOut,
  Menu,
  X,
  Plus,
} from 'lucide-react';
import { BrandLogo } from '@/components/shared/BrandLogo';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn, getInitials } from '@/lib/utils';

interface DashboardShellProps {
  children: React.ReactNode;
  onCreateNew?: () => void;
}

const NAV_ITEMS = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/templates', label: 'Templates', icon: Sparkles },
  { href: '/profile', label: 'Profile', icon: User },
];

export function DashboardShell({ children, onCreateNew }: DashboardShellProps) {
  const pathname = usePathname();
  const { data: session } = useSession();
  const [mobileOpen, setMobileOpen] = useState(false);

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between p-4">
      <div className="space-y-6">
        <div className="px-2 pt-1">
          <BrandLogo href="/" size="sm" />
        </div>

        {onCreateNew ? (
          <Button
            onClick={() => {
              setMobileOpen(false);
              onCreateNew();
            }}
            className="w-full justify-center rounded-xl shadow-sm"
          >
            <Plus className="h-4 w-4" />
            Create New Card
          </Button>
        ) : (
          <Link href="/dashboard?create=1" onClick={() => setMobileOpen(false)}>
            <Button className="w-full justify-center rounded-xl shadow-sm">
              <Plus className="h-4 w-4" />
              Create New Card
            </Button>
          </Link>
        )}

        <nav className="space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors',
                  active
                    ? 'bg-burgundy text-cream shadow-sm'
                    : 'text-charcoal-muted hover:bg-cream-dark hover:text-charcoal'
                )}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom user profile card */}
      <div className="space-y-2 border-t border-border pt-4">
        <Link
          href="/profile"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-2.5 rounded-xl p-2 hover:bg-cream-dark transition-colors"
        >
          <Avatar className="h-9 w-9">
            {session?.user?.avatarUrl && (
              <AvatarImage src={session.user.avatarUrl} alt={session.user.name || ''} />
            )}
            <AvatarFallback
              style={{
                backgroundColor: session?.user?.partnerColor || '#7B2638',
              }}
            >
              {getInitials(session?.user?.name)}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-semibold text-charcoal">
              {session?.user?.name || 'Creator'}
            </p>
            <p className="truncate text-[11px] text-charcoal-muted">
              {session?.user?.email || ''}
            </p>
          </div>
        </Link>

        <Button
          variant="ghost"
          size="sm"
          onClick={() => signOut({ callbackUrl: '/' })}
          className="w-full justify-start text-xs text-charcoal-muted hover:text-destructive"
        >
          <LogOut className="h-3.5 w-3.5" />
          Sign Out
        </Button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-cream flex flex-col lg:flex-row">
      {/* Mobile Header */}
      <header className="lg:hidden sticky top-0 z-30 flex h-14 items-center justify-between border-b border-border bg-white/90 px-4 backdrop-blur">
        <BrandLogo href="/" size="sm" />
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          className="rounded-lg p-2 text-charcoal hover:bg-cream-dark"
          aria-label="Open navigation"
        >
          <Menu className="h-5 w-5" />
        </button>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-charcoal/40 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 h-full w-64 bg-white shadow-xl">
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="absolute right-3 top-3 rounded-lg p-1.5 text-charcoal-muted hover:bg-cream-dark"
              aria-label="Close navigation"
            >
              <X className="h-4 w-4" />
            </button>
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 border-r border-border bg-white/85 sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 px-4 py-6 sm:px-8 sm:py-8">
        <div className="mx-auto max-w-6xl">{children}</div>
      </main>
    </div>
  );
}
