import Link from 'next/link';
import { Heart } from 'lucide-react';
import { BrandLogo } from '@/components/shared/BrandLogo';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#140306] py-12 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-2">
            <BrandLogo href="/" size="sm" dark />
            <p className="text-xs text-white/70 max-w-xs">
              Create something beautiful, together. Real-time collaborative
              greeting cards for Christmas, anniversaries, birthdays &amp; more.
            </p>
          </div>

          <div className="flex flex-wrap gap-8 text-xs font-medium text-white/75">
            <Link href="/templates" className="hover:text-gold transition-colors">
              Christmas Templates
            </Link>
            <Link href="/dashboard" className="hover:text-gold transition-colors">
              Dashboard
            </Link>
            <Link href="/login" className="hover:text-gold transition-colors">
              Sign In
            </Link>
            <Link href="/signup" className="hover:text-gold transition-colors">
              Get Started
            </Link>
          </div>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/65">
          <p>© {new Date().getFullYear()} DuoWish. All rights reserved.</p>
          <p className="inline-flex items-center gap-1">
            Crafted with <Heart className="h-3.5 w-3.5 fill-burgundy text-burgundy" /> for couples &amp; loved ones.
          </p>
        </div>
      </div>
    </footer>
  );
}
