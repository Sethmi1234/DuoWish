'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Loader2, ShieldAlert, ArrowLeft } from 'lucide-react';
import { EditorRoomWrapper } from '@/components/editor/EditorRoomWrapper';
import { EditorWorkspace } from '@/components/editor/EditorWorkspace';
import { Button } from '@/components/ui/button';
import type { CardDocumentDTO } from '@/types/card';

export default function CardEditorPage() {
  const params = useParams<{ id: string }>();
  const cardId = params?.id || '';

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [card, setCard] = useState<CardDocumentDTO | null>(null);
  const [isOwner, setIsOwner] = useState(false);
  const [liveblocksConfigured, setLiveblocksConfigured] = useState(false);

  useEffect(() => {
    async function loadCard() {
      if (!cardId) return;
      setLoading(true);
      setError('');
      try {
        const res = await fetch(`/api/cards/${cardId}`);
        const data = await res.json();
        if (!res.ok) {
          setError(data.error || 'Could not load this card.');
          setLoading(false);
          return;
        }
        setCard(data.card);
        setIsOwner(Boolean(data.isOwner));
        setLiveblocksConfigured(Boolean(data.liveblocksConfigured));
      } catch {
        setError('Unable to connect to CardTogether server.');
      } finally {
        setLoading(false);
      }
    }
    loadCard();
  }, [cardId]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-cream gap-3">
        <Loader2 className="h-8 w-8 animate-spin text-burgundy" />
        <p className="font-serif text-lg text-charcoal">
          Opening your collaborative studio...
        </p>
      </div>
    );
  }

  if (error || !card) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream px-4">
        <div className="max-w-md w-full rounded-3xl border border-border bg-white p-8 text-center shadow-card space-y-4">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-destructive/10 text-destructive">
            <ShieldAlert className="h-6 w-6" />
          </div>
          <h1 className="font-serif text-2xl font-semibold text-charcoal">
            Studio Access Unavailable
          </h1>
          <p className="text-sm text-charcoal-muted">
            {error || 'You do not have permission to view this card.'}
          </p>
          <Link href="/dashboard">
            <Button className="rounded-full mt-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Dashboard
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <EditorRoomWrapper
      initialCard={card}
      isOwner={isOwner}
      liveblocksConfigured={liveblocksConfigured}
    >
      <EditorWorkspace />
    </EditorRoomWrapper>
  );
}
