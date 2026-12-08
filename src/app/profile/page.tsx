'use client';

import { useEffect, useState } from 'react';
import { signOut, useSession } from 'next-auth/react';
import { toast } from 'sonner';
import { Loader2, Save, LogOut, Check } from 'lucide-react';
import { DashboardShell } from '@/components/dashboard/DashboardShell';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { getInitials } from '@/lib/utils';

const CURSOR_COLORS = [
  '#7B2638',
  '#174C3B',
  '#B8860B',
  '#9C4456',
  '#2E6F5E',
  '#6B3E26',
];

export default function ProfilePage() {
  const { data: session, update } = useSession();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [bio, setBio] = useState('');
  const [partnerColor, setPartnerColor] = useState('#7B2638');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch('/api/profile');
        const data = await res.json();
        if (res.ok && data.user) {
          setName(data.user.name || '');
          setEmail(data.user.email || '');
          setBio(data.user.bio || '');
          setPartnerColor(data.user.partnerColor || '#7B2638');
          setAvatarUrl(data.user.avatarUrl || '');
        }
      } catch {
        toast.error('Failed to load profile');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch('/api/profile', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          bio: bio.trim(),
          partnerColor,
          avatarUrl: avatarUrl.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || 'Could not save profile');
        setSaving(false);
        return;
      }

      await update({
        name: data.user.name,
        partnerColor: data.user.partnerColor,
        avatarUrl: data.user.avatarUrl,
      });

      toast.success('Profile updated');
    } catch {
      toast.error('Failed to save profile');
    } finally {
      setSaving(false);
    }
  }

  return (
    <DashboardShell>
      <div className="max-w-2xl space-y-6">
        <div>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-white">
            Your Profile
          </h1>
          <p className="text-sm text-white/75 mt-1">
            Customize how your name, avatar, and live cursor appear to your
            partner inside collaboration rooms.
          </p>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-4">
              <Avatar className="h-16 w-16 border-2 border-gold/40">
                {avatarUrl && <AvatarImage src={avatarUrl} alt={name} />}
                <AvatarFallback
                  className="text-lg"
                  style={{ backgroundColor: partnerColor }}
                >
                  {getInitials(name || session?.user?.name)}
                </AvatarFallback>
              </Avatar>
              <div>
                <CardTitle>{name || session?.user?.name || 'Creator'}</CardTitle>
                <CardDescription>{email || session?.user?.email}</CardDescription>
              </div>
            </div>
          </CardHeader>

          <CardContent>
            {loading ? (
              <div className="py-8 flex items-center justify-center text-sm text-charcoal-muted">
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
                Loading profile...
              </div>
            ) : (
              <form onSubmit={handleSave} className="space-y-5">
                <div className="space-y-1.5">
                  <Label htmlFor="prof-name">Display Name</Label>
                  <Input
                    id="prof-name"
                    required
                    minLength={2}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="prof-bio">Short Bio / Signature</Label>
                  <Textarea
                    id="prof-bio"
                    rows={3}
                    maxLength={240}
                    placeholder="Lover of warm cocoa & handwritten cards..."
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Collaborator Cursor Color</Label>
                  <div className="flex flex-wrap gap-2.5">
                    {CURSOR_COLORS.map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setPartnerColor(c)}
                        className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white shadow transition-transform hover:scale-105"
                        style={{
                          backgroundColor: c,
                          outline:
                            partnerColor === c ? `2px solid ${c}` : 'none',
                          outlineOffset: '2px',
                        }}
                        aria-label={`Select color ${c}`}
                      >
                        {partnerColor === c && (
                          <Check className="h-4 w-4 text-white" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-border">
                  <Button type="submit" disabled={saving}>
                    {saving ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Saving...
                      </>
                    ) : (
                      <>
                        <Save className="h-4 w-4" />
                        Save Changes
                      </>
                    )}
                  </Button>

                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => signOut({ callbackUrl: '/' })}
                    className="text-destructive border-destructive/30 hover:bg-destructive/5"
                  >
                    <LogOut className="h-4 w-4" />
                    Sign Out
                  </Button>
                </div>
              </form>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  );
}
