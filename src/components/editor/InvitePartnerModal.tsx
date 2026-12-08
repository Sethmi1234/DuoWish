'use client';

import { useCallback, useEffect, useState } from 'react';
import { toast } from 'sonner';
import {
  Link2,
  Copy,
  Check,
  Loader2,
  Trash2,
  UserPlus,
  Users,
} from 'lucide-react';
import { useEditorStore } from './EditorStoreContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { getInitials } from '@/lib/utils';

interface InviteItem {
  id: string;
  token: string;
  status: string;
  expiresAt: string;
  useCount: number;
  maxUses: number;
}

interface ParticipantItem {
  userId: string;
  role: 'owner' | 'editor';
  color: string;
  name: string;
  email: string;
  avatarUrl?: string;
}

interface InvitePartnerModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function InvitePartnerModal({
  open,
  onOpenChange,
}: InvitePartnerModalProps) {
  const { cardId, isOwner, others } = useEditorStore();
  const [invitations, setInvitations] = useState<InviteItem[]>([]);
  const [participants, setParticipants] = useState<ParticipantItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [latestUrl, setLatestUrl] = useState('');
  const [copied, setCopied] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/cards/${cardId}/invitations`);
      const data = await res.json();
      if (res.ok) {
        setInvitations(data.invitations || []);
        setParticipants(data.participants || []);
        const active = (data.invitations || []).find(
          (i: InviteItem) => i.status === 'pending' || i.status === 'accepted'
        );
        if (active && typeof window !== 'undefined') {
          setLatestUrl(`${window.location.origin}/invite/${active.token}`);
        }
      }
    } catch {
      toast.error('Failed to load room details');
    } finally {
      setLoading(false);
    }
  }, [cardId]);

  useEffect(() => {
    if (open) {
      loadData();
    }
  }, [open, loadData]);

  async function handleGenerateLink() {
    setGenerating(true);
    try {
      const res = await fetch(`/api/cards/${cardId}/invitations`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ expiresInDays: 7 }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || 'Could not generate invite link');
        return;
      }
      setLatestUrl(data.invitation.inviteUrl);
      toast.success('Private invite link created!');
      loadData();
    } catch {
      toast.error('Failed to generate invite link');
    } finally {
      setGenerating(false);
    }
  }

  async function handleRevoke(invitationId: string) {
    try {
      const res = await fetch(
        `/api/cards/${cardId}/invitations?invitationId=${encodeURIComponent(invitationId)}`,
        { method: 'DELETE' }
      );
      if (!res.ok) {
        toast.error('Could not revoke invitation');
        return;
      }
      toast.success('Invitation link revoked');
      setLatestUrl('');
      loadData();
    } catch {
      toast.error('Failed to revoke invitation');
    }
  }

  async function copyLink() {
    if (!latestUrl) return;
    await navigator.clipboard.writeText(latestUrl);
    setCopied(true);
    toast.success('Invitation link copied!');
    setTimeout(() => setCopied(false), 2000);
  }

  const onlineIds = new Set(others.map((o) => o.id));

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <UserPlus className="h-5 w-5 text-burgundy" />
            Invite Your Partner
          </DialogTitle>
          <DialogDescription>
            Anyone with this private link can sign in and co-edit this card with
            you in real time.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-5">
          {/* Generate / Copy Link */}
          <div className="rounded-2xl border border-border bg-cream/60 p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-charcoal flex items-center gap-1.5">
                <Link2 className="h-4 w-4 text-forest" />
                Private Collaboration Link
              </span>
              <Button
                size="sm"
                variant="forest"
                onClick={handleGenerateLink}
                disabled={generating}
                className="h-8 text-xs rounded-full"
              >
                {generating ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  'Generate New Link'
                )}
              </Button>
            </div>

            {latestUrl ? (
              <div className="flex items-center gap-2">
                <Input
                  readOnly
                  value={latestUrl}
                  className="h-9 text-xs font-mono bg-white"
                />
                <Button
                  size="sm"
                  onClick={copyLink}
                  className="h-9 shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </Button>
              </div>
            ) : (
              <p className="text-xs text-charcoal-muted">
                Click “Generate New Link” to create a shareable private invite.
              </p>
            )}
          </div>

          {/* Room Participants */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-charcoal flex items-center gap-1.5">
                <Users className="h-3.5 w-3.5 text-burgundy" />
                Room Members ({participants.length})
              </span>
            </div>

            {loading ? (
              <div className="py-4 flex justify-center">
                <Loader2 className="h-4 w-4 animate-spin text-burgundy" />
              </div>
            ) : (
              <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                {participants.map((p) => {
                  const isOnline = onlineIds.has(p.userId);
                  return (
                    <div
                      key={p.userId}
                      className="flex items-center justify-between rounded-xl border border-border bg-white px-3 py-2"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <Avatar className="h-8 w-8">
                          {p.avatarUrl && (
                            <AvatarImage src={p.avatarUrl} alt={p.name} />
                          )}
                          <AvatarFallback
                            className="text-[11px]"
                            style={{ backgroundColor: p.color }}
                          >
                            {getInitials(p.name)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="min-w-0">
                          <p className="truncate text-xs font-semibold text-charcoal">
                            {p.name}
                          </p>
                          <p className="truncate text-[11px] text-charcoal-muted">
                            {p.email}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        {isOnline && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-medium text-forest">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                            Online
                          </span>
                        )}
                        <Badge variant="outline" className="capitalize">
                          {p.role}
                        </Badge>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Active Invites List */}
          {invitations.length > 0 && isOwner && (
            <div className="space-y-2 border-t border-border pt-3">
              <p className="text-[11px] font-semibold text-charcoal-muted">
                Active Links
              </p>
              <div className="space-y-1.5 max-h-28 overflow-y-auto">
                {invitations.map((inv) => (
                  <div
                    key={inv.id}
                    className="flex items-center justify-between rounded-lg bg-cream/60 px-3 py-1.5 text-[11px]"
                  >
                    <span className="font-mono text-charcoal-muted truncate max-w-[240px]">
                      ...{inv.token.slice(-14)} ({inv.useCount}/{inv.maxUses}{' '}
                      used)
                    </span>
                    <button
                      type="button"
                      onClick={() => handleRevoke(inv.id)}
                      className="inline-flex items-center gap-1 text-destructive hover:underline"
                    >
                      <Trash2 className="h-3 w-3" />
                      Revoke
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
