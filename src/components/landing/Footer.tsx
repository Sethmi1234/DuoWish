import Link from 'next/link';
import { Heart } from 'lucide-react';
import { BrandLogo } from '@/components/shared/BrandLogo';

export function Footer() {
  return (
    <footer className="border-t border-border bg-white py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-2">
            <BrandLogo href="/" size="sm" />
            <p className="text-xs text-charcoal-muted max-w-xs">
              Create something beautiful, together. Real-time collaborative
              greeting cards for Christmas, anniversaries, birthdays & more.
            </p>
          </div>

          <div className="flex flex-wrap gap-8 text-xs font-medium text-charcoal-muted">
            <Link href="/templates" className="hover:text-burgundy">
              Christmas Templates
            </Link>
            <Link href="/dashboard" className="hover:text-burgundy">
              Dashboard
            </Link>
            <Link href="/login" className="hover:text-burgundy">
              Log in
            </Link>
            <Link href="/signup" className="hover:text-burgundy">
              Create Account
            </Link>
          </div>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-border pt-6 text-xs text-charcoal-muted">
          <p>© {new Date().getFullYear()} CardTogether. All rights reserved.</p>
          <p className="inline-flex items-center gap-1">
            Crafted with <Heart className="h-3.5 w-3.5 fill-burgundy text-burgundy" /> for people separated by distance.
          </p>
        </div>
      </div>
    </footer>
  );
}
