'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, Loader2, ShieldAlert } from 'lucide-react';
import { TreeRoomProvider } from '@/components/tree/TreeRoomProvider';
import { TreeStudioWorkspace } from '@/components/tree/TreeStudioWorkspace';
import { Button } from '@/components/ui/button';
import type { TreeRoomDTO } from '@/types/tree';

export default function TreeRoomPage() {
  const params = useParams<{ id: string }>();
  const treeId = params?.id || '';

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [tree, setTree] = useState<TreeRoomDTO | null>(null);
  const [isOwner, setIsOwner] = useState(false);
  const [liveblocksConfigured, setLiveblocksConfigured] = useState(false);

  useEffect(() => {
    async function load() {
      if (!treeId) return;
      setLoading(true);
      setError('');
      try {
        const res = await fetch(`/api/trees/${treeId}`);
        const data = await res.json();
        if (!res.ok || !data?.tree) {
          setError(data?.error || 'Could not load this Christmas tree room.');
          setLoading(false);
          return;
        }
        setTree(data.tree);
        setIsOwner(Boolean(data.isOwner));
        setLiveblocksConfigured(Boolean(data.liveblocksConfigured));
      } catch {
        setError('Unable to reach DuoWish server.');
      } finally {
        setLoading(false);
      }
    }
    void load();
  }, [treeId]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center cozy-velvet-deep text-white gap-3">
        <Loader2 className="h-8 w-8 animate-spin text-gold" />
        <p className="font-serif text-lg">Opening your Christmas tree room...</p>
      </div>
    );
  }

  if (error || !tree) {
    return (
      <div className="min-h-screen flex items-center justify-center cozy-velvet-deep px-4 text-white">
        <div className="max-w-md w-full rounded-3xl border border-gold/30 bg-white/10 p-8 text-center shadow-card backdrop-blur-md space-y-4">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-burgundy text-gold">
            <ShieldAlert className="h-6 w-6" />
          </div>
          <h1 className="font-serif text-2xl font-semibold">
            Tree Room Unavailable
          </h1>
          <p className="text-sm text-white/75">
            {error || 'You do not have permission to view this Christmas tree.'}
          </p>
          <Link href="/tree">
            <Button variant="gold" className="rounded-full mt-2 font-semibold">
              <ArrowLeft className="h-4 w-4" />
              Back to Tree Studio
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <TreeRoomProvider
      initialTree={tree}
      isOwner={isOwner}
      liveblocksConfigured={liveblocksConfigured}
    >
      <TreeStudioWorkspace />
    </TreeRoomProvider>
  );
}
