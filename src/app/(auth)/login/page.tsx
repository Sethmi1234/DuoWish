'use client';

import { Suspense, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { signIn } from 'next-auth/react';
import { toast } from 'sonner';
import { Loader2, Mail, Lock, ArrowRight, Heart } from 'lucide-react';
import { BrandLogo } from '@/components/shared/BrandLogo';
import { SnowfallOverlay } from '@/components/shared/SnowfallOverlay';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get('callbackUrl') || '/dashboard';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await signIn('credentials', {
        email: email.trim(),
        password,
        redirect: false,
      });

      if (res?.error) {
        setError('Invalid email or password. Please try again.');
        setLoading(false);
        return;
      }

      toast.success('Welcome back to DuoWish');
      router.push(callbackUrl);
      router.refresh();
    } catch {
      setError('Something went wrong while signing in.');
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen grid lg:grid-cols-12 bg-cream">
      {/* Left Form Panel */}
      <div className="lg:col-span-6 flex flex-col justify-between p-6 sm:p-10 lg:p-14 bg-white">
        <BrandLogo href="/" />

        <div className="mx-auto w-full max-w-md space-y-6 py-10">
          <div className="space-y-2">
            <h1 className="font-serif text-4xl font-semibold text-charcoal">
              Welcome back
            </h1>
            <p className="text-sm text-charcoal-muted">
              Sign in to continue designing your shared Christmas keepsakes.
            </p>
          </div>

          {error && (
            <div className="rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-xs font-medium text-destructive">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="email">Email Address</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-charcoal-muted" />
                <Input
                  id="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-charcoal-muted" />
                <Input
                  id="password"
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full h-11 rounded-full"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Signing in...
                </>
              ) : (
                <>
                  Sign In
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </Button>
          </form>

          <p className="text-center text-sm text-charcoal-muted">
            New to DuoWish?{' '}
            <Link
              href={`/signup${
                callbackUrl !== '/dashboard'
                  ? `?callbackUrl=${encodeURIComponent(callbackUrl)}`
                  : ''
              }`}
              className="font-semibold text-burgundy hover:underline"
            >
              Create an account
            </Link>
          </p>
        </div>

        <p className="text-xs text-charcoal-muted">
          Create something beautiful, together.
        </p>
      </div>

      {/* Right Romantic Velvet Crimson Panel */}
      <div className="hidden lg:flex lg:col-span-6 relative overflow-hidden velvet-crimson-bg p-12 text-white flex-col justify-between">
        <SnowfallOverlay density="festive" tone="light" />

        <div className="relative z-10 flex items-center gap-2 text-gold text-xs font-semibold uppercase tracking-[0.2em]">
          <Heart className="h-4 w-4 fill-gold" />
          Romantic Holiday Studio
        </div>

        <div className="relative z-10 max-w-lg space-y-5">
          <div className="mx-auto max-w-[260px] overflow-hidden rounded-2xl ring-1 ring-gold/40 shadow-card">
            <img
              src="/images/couple-sidebar.jpg"
              alt="Couple smiling together in snowy Christmas portrait"
              className="aspect-square w-full object-cover object-top"
            />
          </div>
          <blockquote className="font-serif text-3xl leading-snug text-white text-center">
            “Distance only means so much when you can sit together in the same
            creative room and craft a memory side by side.”
          </blockquote>
          <p className="font-script text-3xl text-gold text-center">
            Together Always ♡
          </p>
        </div>

        <div className="relative z-10 rounded-2xl border border-gold/30 bg-white/10 p-5 backdrop-blur-sm">
          <p className="text-xs font-semibold text-gold">Tip for Couples</p>
          <p className="mt-1 text-xs text-white/85">
            After signing in, open any card and click “Invite Partner” to share
            a private real-time collaboration link.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-cream" />}>
      <LoginContent />
    </Suspense>
  );
}
