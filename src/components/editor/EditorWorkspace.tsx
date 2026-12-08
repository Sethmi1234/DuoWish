'use client';

import { useCallback, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import type Konva from 'konva';
import { AlertTriangle, X, Loader2 } from 'lucide-react';
import { useEditorStore } from './EditorStoreContext';
import { TopToolbar } from './TopToolbar';
import { LeftSidebar } from './LeftSidebar';
import { RightPropertiesPanel } from './RightPropertiesPanel';
import { InvitePartnerModal } from './InvitePartnerModal';
import { CardPreviewModal } from './CardPreviewModal';
import { ExportModal } from './ExportModal';
import {
  buildCardPdfBlob,
  sanitizeFilename,
  triggerDataUrlDownload,
} from '@/lib/export/cardExporter';
import type { CardPage } from '@/types/card';

const CanvasStage = dynamic(
  () => import('./CanvasStage').then((m) => m.CanvasStage),
  {
    ssr: false,
    loading: () => (
      <div className="flex-1 flex items-center justify-center editor-workspace-grid">
        <div className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-medium text-charcoal shadow-soft">
          <Loader2 className="h-4 w-4 animate-spin text-burgundy" />
          Preparing card canvas...
        </div>
      </div>
    ),
  }
);

function waitForPaint(ms = 160): Promise<void> {
  return new Promise((resolve) => {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setTimeout(resolve, ms);
      });
    });
  });
}

export function EditorWorkspace() {
  const {
    title,
    canvasWidth,
    activePage,
    setActivePage,
    selectedElementId,
    setSelectedElementId,
    coupleFeatures,
    liveblocksConfigured,
    saveNow,
  } = useEditorStore();

  const stageRef = useRef<Konva.Stage | null>(null);
  const [hideTransformer, setHideTransformer] = useState(false);

  const [inviteOpen, setInviteOpen] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const [dismissNotice, setDismissNotice] = useState(false);

  const [mobileLeftOpen, setMobileLeftOpen] = useState(false);
  const [mobileRightOpen, setMobileRightOpen] = useState(false);

  const handleStageReady = useCallback((stage: Konva.Stage | null) => {
    stageRef.current = stage;
  }, []);

  const capturePageDataUrl = useCallback(
    async (page: CardPage): Promise<string> => {
      const prevPage = activePage;
      const prevSelected = selectedElementId;

      setSelectedElementId(null);
      setHideTransformer(true);
      if (prevPage !== page) {
        setActivePage(page);
      }

      await waitForPaint(200);

      const stage = stageRef.current;
      if (!stage) {
        setHideTransformer(false);
        throw new Error('Canvas stage is not ready');
      }

      const targetResolutionRatio = (canvasWidth * 2) / Math.max(1, stage.width());
      const dataUrl = stage.toDataURL({
        mimeType: 'image/png',
        pixelRatio: targetResolutionRatio,
      });

      if (prevPage !== page) {
        setActivePage(prevPage);
        await waitForPaint(80);
      }
      setHideTransformer(false);
      if (prevSelected && prevPage === page) {
        setSelectedElementId(prevSelected);
      }

      return dataUrl;
    },
    [
      activePage,
      canvasWidth,
      selectedElementId,
      setActivePage,
      setSelectedElementId,
    ]
  );

  const handleExportPng = useCallback(
    async (target: 'front' | 'inside' | 'both') => {
      await saveNow();
      const base = sanitizeFilename(title);

      if (target === 'front' || target === 'both') {
        const frontUrl = await capturePageDataUrl('front');
        triggerDataUrlDownload(frontUrl, `${base}-front.png`);
      }
      if (target === 'inside' || target === 'both') {
        const insideUrl = await capturePageDataUrl('inside');
        triggerDataUrlDownload(insideUrl, `${base}-inside.png`);
      }
    },
    [capturePageDataUrl, saveNow, title]
  );

  const handleExportPdf = useCallback(async () => {
    await saveNow();
    const base = sanitizeFilename(title);
    const frontDataUrl = await capturePageDataUrl('front');
    const insideDataUrl = await capturePageDataUrl('inside');

    const pdfBlob = buildCardPdfBlob({
      title,
      frontDataUrl,
      insideDataUrl,
      coupleFeatures,
    });

    const blobUrl = URL.createObjectURL(pdfBlob);
    triggerDataUrlDownload(blobUrl, `${base}.pdf`);
    setTimeout(() => URL.revokeObjectURL(blobUrl), 3000);
  }, [capturePageDataUrl, coupleFeatures, saveNow, title]);

  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden bg-cream">
      <TopToolbar
        onOpenInvite={() => setInviteOpen(true)}
        onOpenPreview={() => setPreviewOpen(true)}
        onOpenExport={() => setExportOpen(true)}
        onToggleLeftMobile={() => setMobileLeftOpen((v) => !v)}
        onToggleRightMobile={() => setMobileRightOpen((v) => !v)}
      />

      {!liveblocksConfigured && !dismissNotice && (
        <div className="z-20 flex items-center justify-between gap-3 border-b border-gold/40 bg-gold-light px-4 py-2 text-xs text-charcoal">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-burgundy shrink-0" />
            <span>
              <strong>Real-time Liveblocks key not set:</strong> Your edits
              still auto-save to MongoDB and share via invite links, but live
              multi-cursor sync requires adding{' '}
              <code className="rounded bg-white/80 px-1 py-0.5 font-mono text-[11px]">
                LIVEBLOCKS_SECRET_KEY
              </code>{' '}
              to <code className="font-mono text-[11px]">.env.local</code>.
            </span>
          </div>
          <button
            type="button"
            onClick={() => setDismissNotice(true)}
            className="rounded p-1 hover:bg-black/5"
            aria-label="Dismiss notice"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Three-Panel Creative Studio */}
      <div className="relative flex-1 flex min-h-0 overflow-hidden">
        {/* Left Sidebar (Desktop) */}
        <div className="hidden lg:flex h-full shrink-0">
          <LeftSidebar />
        </div>

        {/* Left Sidebar (Mobile Drawer) */}
        {mobileLeftOpen && (
          <div className="fixed inset-0 z-40 lg:hidden flex">
            <div className="relative z-10 h-full bg-white shadow-xl flex">
              <LeftSidebar />
            </div>
            <div
              className="flex-1 bg-charcoal/40 backdrop-blur-sm"
              onClick={() => setMobileLeftOpen(false)}
            />
          </div>
        )}

        {/* Center Canvas Stage */}
        <CanvasStage
          onStageReady={handleStageReady}
          hideTransformerForExport={hideTransformer}
        />

        {/* Right Properties Panel (Desktop) */}
        <div className="hidden xl:flex h-full shrink-0">
          <RightPropertiesPanel />
        </div>

        {/* Right Properties Panel (Tablet/Mobile Drawer) */}
        {mobileRightOpen && (
          <div className="fixed inset-0 z-40 xl:hidden flex justify-end">
            <div
              className="flex-1 bg-charcoal/40 backdrop-blur-sm"
              onClick={() => setMobileRightOpen(false)}
            />
            <div className="relative z-10 h-full bg-white shadow-xl flex">
              <RightPropertiesPanel />
            </div>
          </div>
        )}
      </div>

      {/* Modals */}
      <InvitePartnerModal open={inviteOpen} onOpenChange={setInviteOpen} />
      <CardPreviewModal open={previewOpen} onOpenChange={setPreviewOpen} />
      <ExportModal
        open={exportOpen}
        onOpenChange={setExportOpen}
        onExportPng={handleExportPng}
        onExportPdf={handleExportPdf}
      />
    </div>
  );
}
