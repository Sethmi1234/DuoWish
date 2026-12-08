import Link from 'next/link';
import { Heart } from 'lucide-react';
import { cn } from '@/lib/utils';

interface BrandLogoProps {
  href?: string;
  size?: 'sm' | 'md' | 'lg';
  dark?: boolean;
  className?: string;
}

export function BrandLogo({
  href = '/',
  size = 'md',
  dark = false,
  className,
}: BrandLogoProps) {
  const iconBox =
    size === 'sm'
      ? 'h-8 w-8 rounded-lg'
      : size === 'lg'
        ? 'h-11 w-11 rounded-xl'
        : 'h-9 w-9 rounded-xl';

  const textSize =
    size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-xl';

  const content = (
    <span className={cn('inline-flex items-center gap-2.5 group', className)}>
      <span
        className={cn(
          'relative flex items-center justify-center bg-burgundy text-cream shadow-sm transition-transform duration-200 group-hover:scale-105',
          iconBox
        )}
      >
        <Heart className="h-4 w-4 fill-gold text-gold" />
        <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-cream bg-forest" />
      </span>
      <span
        className={cn(
          'font-serif font-semibold tracking-tight',
          textSize,
          dark ? 'text-cream' : 'text-charcoal'
        )}
      >
        Card<span className="text-burgundy">Together</span>
      </span>
    </span>
  );

  if (!href) return content;

  return <Link href={href}>{content}</Link>;
}
