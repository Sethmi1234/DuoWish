import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function FinalCTA() {
  return (
    <section className="bg-cream py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-forest px-6 py-14 text-center text-cream shadow-card sm:px-12 sm:py-16">
          <div className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-gold/15 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-12 -left-12 h-56 w-56 rounded-full bg-burgundy/40 blur-2xl" />

          <div className="relative mx-auto max-w-2xl space-y-5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-white/10 px-3.5 py-1 text-xs font-medium text-gold">
              <Sparkles className="h-3.5 w-3.5" />
              Ready in under 60 seconds
            </span>
            <h2 className="font-serif text-3xl font-semibold sm:text-4xl">
              Start Your First Shared Christmas Card Tonight
            </h2>
            <p className="text-sm sm:text-base text-cream/85">
              Create your private design studio, send an invite link to someone
              special, and watch your holiday card come alive together.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <Link href="/signup">
                <Button
                  variant="gold"
                  size="lg"
                  className="rounded-full px-8 font-semibold"
                >
                  Create Free Account
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/templates">
                <Button
                  variant="outline"
                  size="lg"
                  className="rounded-full border-cream/35 bg-transparent px-7 text-cream hover:bg-white/10"
                >
                  Browse Templates
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
