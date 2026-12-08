'use client';

import { useCallback, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { useSession } from 'next-auth/react';
import type Konva from 'konva';
import {
  AlertTriangle,
  X,
  Loader2,
  PanelLeft,
  SlidersHorizontal,
  Undo2,
  Redo2,
  CheckCircle2,
} from 'lucide-react';
import { useEditorStore } from './EditorStoreContext';
import { TopToolbar } from './TopToolbar';
import { LeftSidebar } from './LeftSidebar';
import { RightPropertiesPanel } from './RightPropertiesPanel';
import { InvitePartnerModal } from './InvitePartnerModal';
import { CardPreviewModal } from './CardPreviewModal';
import { ExportModal } from './ExportModal';
import { VideoCallPanel } from './call/VideoCallPanel';
import { RoomChatPanel } from './call/RoomChatPanel';
import { IncomingCallBanner } from './call/IncomingCallOrWaitingState';
import { useVideoCall } from '@/hooks/useVideoCall';
import { useRoomChat } from '@/hooks/useRoomChat';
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
  const { data: session } = useSession();
  const {
    cardId,
    title,
    canvasWidth,
    activePage,
    setActivePage,
    selectedElementId,
    setSelectedElementId,
    coupleFeatures,
    others,
    liveblocksConfigured,
    broadcastRoomEvent,
    subscribeRoomEvent,
    undo,
    redo,
    canUndo,
    canRedo,
    saveStatus,
    saveNow,
  } = useEditorStore();

  const stageRef = useRef<Konva.Stage | null>(null);
  const [hideTransformer, setHideTransformer] = useState(false);

  const [inviteOpen, setInviteOpen] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const [dismissNotice, setDismissNotice] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  const [mobileLeftOpen, setMobileLeftOpen] = useState(false);
  const [mobileRightOpen, setMobileRightOpen] = useState(false);

  const call = useVideoCall({
    cardId,
    currentUser: {
      id: session?.user?.id || 'local-user',
      name: session?.user?.name || 'You',
      avatar: session?.user?.avatarUrl || undefined,
      color: session?.user?.partnerColor || '#B91C2B',
    },
    broadcastRoomEvent,
    subscribeRoomEvent,
  });

  const chat = useRoomChat({
    cardId,
    isOpen: chatOpen,
    liveblocksConfigured,
    currentUserId: session?.user?.id || '',
    broadcastRoomEvent,
    subscribeRoomEvent,
  });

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
    <div className="h-[100dvh] w-full flex flex-col overflow-hidden bg-cream">
      <TopToolbar
        onOpenInvite={() => setInviteOpen(true)}
        onOpenPreview={() => setPreviewOpen(true)}
        onOpenExport={() => setExportOpen(true)}
        onToggleLeftMobile={() => setMobileLeftOpen((v) => !v)}
        onToggleRightMobile={() => setMobileRightOpen((v) => !v)}
        callStatus={call.status}
        callDurationSec={call.callDurationSec}
        partnerCallAlert={call.partnerCallAlert}
        onStartCall={(mode) => {
          void call.startCall(mode);
        }}
        onToggleCallPanel={() => call.setIsMinimized((v) => !v)}
        chatOpen={chatOpen}
        unreadChatCount={chat.unreadCount}
        onToggleChat={() => setChatOpen((v) => !v)}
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
              <LeftSidebar onClose={() => setMobileLeftOpen(false)} />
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
              <RightPropertiesPanel onClose={() => setMobileRightOpen(false)} />
            </div>
          </div>
        )}
      </div>

      {/* Mobile Bottom Editor Bar */}
      <div className="z-20 flex sm:hidden shrink-0 items-center justify-between gap-1 border-t border-border bg-white px-2.5 py-1.5 text-xs">
        <button
          type="button"
          onClick={() => setMobileLeftOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-full bg-burgundy/10 px-3 py-1.5 font-semibold text-burgundy"
        >
          <PanelLeft className="h-3.5 w-3.5" />
          Tools
        </button>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={undo}
            disabled={!canUndo}
            aria-label="Undo"
            className="rounded-full p-1.5 text-charcoal disabled:opacity-35 hover:bg-cream-dark"
          >
            <Undo2 className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={redo}
            disabled={!canRedo}
            aria-label="Redo"
            className="rounded-full p-1.5 text-charcoal disabled:opacity-35 hover:bg-cream-dark"
          >
            <Redo2 className="h-4 w-4" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => void saveNow()}
          className="inline-flex items-center gap-1 rounded-full bg-cream-dark/80 px-2.5 py-1 text-[11px] font-medium text-charcoal-muted"
        >
          {saveStatus === 'saving' ? (
            <Loader2 className="h-3 w-3 animate-spin text-burgundy" />
          ) : saveStatus === 'saved' ? (
            <CheckCircle2 className="h-3 w-3 text-emerald-600" />
          ) : (
            <span className="h-2 w-2 rounded-full bg-gold" />
          )}
          <span>{saveStatus === 'saving' ? 'Saving' : 'Save'}</span>
        </button>

        <button
          type="button"
          onClick={() => setMobileRightOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-full bg-cream-dark px-3 py-1.5 font-semibold text-charcoal"
        >
          <SlidersHorizontal className="h-3.5 w-3.5" />
          Style
        </button>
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

      {/* Incoming Call Notification Banner */}
      {call.partnerCallAlert?.active && !call.isActive && (
        <IncomingCallBanner
          alert={call.partnerCallAlert}
          onJoin={(mode) => {
            void call.startCall(mode);
          }}
          onDismiss={call.dismissPartnerCallAlert}
        />
      )}

      {/* Floating Audio/Video Call Studio Panel */}
      {call.isActive && (
        <VideoCallPanel
          status={call.status}
          isMicMuted={call.isMicMuted}
          isCameraOff={call.isCameraOff}
          isAudioOnly={call.isAudioOnly}
          isMinimized={call.isMinimized}
          callDurationSec={call.callDurationSec}
          errorMessage={call.errorMessage}
          permissionIssue={call.permissionIssue}
          participants={call.participants}
          canSwitchCamera={call.canSwitchCamera}
          unreadChatCount={chat.unreadCount}
          chatOpen={chatOpen}
          onToggleMic={() => {
            void call.toggleMic();
          }}
          onToggleCamera={() => {
            void call.toggleCamera();
          }}
          onSwitchCamera={() => {
            void call.switchCamera();
          }}
          onToggleAudioOnly={() => {
            void call.switchToAudioOnly();
          }}
          onToggleChat={() => setChatOpen((v) => !v)}
          onToggleMinimize={() => call.setIsMinimized((v) => !v)}
          onLeaveCall={() => {
            void call.leaveCall();
          }}
          onReconnect={call.reconnectCall}
          onSwitchToAudioOnly={() => {
            void call.switchToAudioOnly();
          }}
          onInvitePartner={() => setInviteOpen(true)}
          onSendNudge={() => {
            void chat.sendMessage(
              '❤️ Join me on the DuoWish live call!',
              'system'
            );
            setChatOpen(true);
          }}
        />
      )}

      {/* Live Room Chat Drawer */}
      {chatOpen && (
        <RoomChatPanel
          messages={chat.messages}
          loading={chat.loading}
          sending={chat.sending}
          currentUserId={session?.user?.id || ''}
          partnerOnline={others.length > 0}
          isCallActive={call.isActive}
          onSendMessage={(text) => chat.sendMessage(text, 'text')}
          onStartCall={(mode) => {
            void call.startCall(mode);
          }}
          onClose={() => setChatOpen(false)}
        />
      )}
    </div>
  );
}
