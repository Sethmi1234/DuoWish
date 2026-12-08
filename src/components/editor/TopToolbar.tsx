'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Undo2,
  Redo2,
  UserPlus,
  Eye,
  Download,
  CheckCircle2,
  Loader2,
  AlertCircle,
  Wifi,
  WifiOff,
  SlidersHorizontal,
  PanelLeft,
  MessageCircle,
} from 'lucide-react';
import { useEditorStore } from './EditorStoreContext';
import { VideoCallButton } from './call/VideoCallButton';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { cn, getInitials } from '@/lib/utils';
import type { CallMode, CallStatus, PartnerCallAlert } from '@/types/call';

interface TopToolbarProps {
  onOpenInvite: () => void;
  onOpenPreview: () => void;
  onOpenExport: () => void;
  onToggleLeftMobile?: () => void;
  onToggleRightMobile?: () => void;
  callStatus: CallStatus;
  callDurationSec: number;
  partnerCallAlert: PartnerCallAlert | null;
  onStartCall: (mode: CallMode) => void;
  onToggleCallPanel: () => void;
  chatOpen: boolean;
  unreadChatCount: number;
  onToggleChat: () => void;
}

export function TopToolbar({
  onOpenInvite,
  onOpenPreview,
  onOpenExport,
  onToggleLeftMobile,
  onToggleRightMobile,
  callStatus,
  callDurationSec,
  partnerCallAlert,
  onStartCall,
  onToggleCallPanel,
  chatOpen,
  unreadChatCount,
  onToggleChat,
}: TopToolbarProps) {
  const {
    title,
    updateTitle,
    undo,
    redo,
    canUndo,
    canRedo,
    saveStatus,
    saveNow,
    connectionStatus,
    others,
  } = useEditorStore();

  const [editingTitle, setEditingTitle] = useState(false);

  return (
    <header className="relative z-30 flex h-14 shrink-0 items-center justify-between gap-1 sm:gap-2 border-b border-gold/35 bg-gradient-to-r from-[#FFFDF9] via-[#FBF7F0] to-[#FFF9F2] px-2 sm:px-4 shadow-[0_2px_14px_rgba(91,10,19,0.06)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-burgundy via-gold to-burgundy"
      />
      {/* Left: Back + Title + Undo/Redo */}
      <div className="flex items-center gap-1 sm:gap-2 min-w-0">
        {onToggleLeftMobile && (
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={onToggleLeftMobile}
            className="lg:hidden"
            title="Toggle tools"
          >
            <PanelLeft className="h-4 w-4" />
          </Button>
        )}

        <Link
          href="/dashboard"
          className="inline-flex items-center gap-1.5 rounded-lg px-1.5 sm:px-2 py-1.5 text-xs font-medium text-charcoal-muted hover:bg-cream-dark hover:text-charcoal"
          title="Back to Dashboard"
        >
          <ArrowLeft className="h-4 w-4" />
          <span className="hidden sm:inline">Dashboard</span>
        </Link>

        <span className="h-5 w-px bg-border hidden sm:inline-block" />

        {editingTitle ? (
          <input
            autoFocus
            value={title}
            onChange={(e) => updateTitle(e.target.value)}
            onBlur={() => setEditingTitle(false)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === 'Escape') {
                setEditingTitle(false);
              }
            }}
            className="w-32 sm:w-56 rounded-md border border-burgundy/40 bg-cream px-2 py-1 text-sm font-serif font-semibold text-charcoal focus:outline-none"
          />
        ) : (
          <button
            type="button"
            onClick={() => setEditingTitle(true)}
            className="max-w-[100px] sm:max-w-[230px] truncate rounded-md px-1.5 sm:px-2 py-1 font-serif text-sm sm:text-base font-semibold text-charcoal hover:bg-cream-dark text-left"
            title="Click to rename card"
          >
            {title}
          </button>
        )}

        <div className="hidden sm:flex items-center gap-1 ml-1">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={undo}
                disabled={!canUndo}
                aria-label="Undo"
              >
                <Undo2 className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Undo (Ctrl+Z)</TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={redo}
                disabled={!canRedo}
                aria-label="Redo"
              >
                <Redo2 className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Redo (Ctrl+Y)</TooltipContent>
          </Tooltip>
        </div>
      </div>

      {/* Center: Save & Connection Status */}
      <div className="hidden md:flex items-center gap-3 text-xs">
        <button
          type="button"
          onClick={() => saveNow()}
          className="inline-flex items-center gap-1.5 rounded-full bg-cream-dark/70 px-3 py-1 text-charcoal-muted hover:bg-cream-dark transition-colors"
          title="Click to save now (Ctrl+S)"
        >
          {saveStatus === 'saving' && (
            <>
              <Loader2 className="h-3.5 w-3.5 animate-spin text-burgundy" />
              <span>Saving...</span>
            </>
          )}
          {saveStatus === 'saved' && (
            <>
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
              <span className="text-emerald-700 font-medium">Saved</span>
            </>
          )}
          {saveStatus === 'unsaved' && (
            <>
              <span className="h-2 w-2 rounded-full bg-gold" />
              <span>Unsaved edits</span>
            </>
          )}
          {saveStatus === 'error' && (
            <>
              <AlertCircle className="h-3.5 w-3.5 text-destructive" />
              <span className="text-destructive">Save failed — Retry</span>
            </>
          )}
        </button>

        <span className="inline-flex items-center gap-1.5 text-[11px] font-medium">
          {connectionStatus === 'connected' ? (
            <>
              <Wifi className="h-3.5 w-3.5 text-emerald-600" />
              <span className="text-emerald-700">Live Sync Active</span>
            </>
          ) : connectionStatus === 'reconnecting' ||
            connectionStatus === 'connecting' ? (
            <>
              <Loader2 className="h-3.5 w-3.5 animate-spin text-gold" />
              <span className="text-charcoal-muted">Syncing...</span>
            </>
          ) : (
            <>
              <WifiOff className="h-3.5 w-3.5 text-charcoal-muted" />
              <span className="text-charcoal-muted">Saved to Cloud DB</span>
            </>
          )}
        </span>
      </div>

      {/* Right: Collaborators + Invite + Preview + Download */}
      <div className="flex items-center gap-1 sm:gap-2 shrink-0">
        {others.length > 0 && (
          <div className="hidden sm:flex items-center -space-x-1.5 mr-1">
            {others.slice(0, 3).map((partner) => (
              <Tooltip key={partner.connectionId}>
                <TooltipTrigger asChild>
                  <div className="relative">
                    <Avatar className="h-7 w-7 border-2 border-white">
                      {partner.avatar && (
                        <AvatarImage src={partner.avatar} alt={partner.name} />
                      )}
                      <AvatarFallback
                        className="text-[10px]"
                        style={{ backgroundColor: partner.color }}
                      >
                        {getInitials(partner.name)}
                      </AvatarFallback>
                    </Avatar>
                    <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-500" />
                  </div>
                </TooltipTrigger>
                <TooltipContent>
                  {partner.name} • Editing {partner.presence.activePage}
                </TooltipContent>
              </Tooltip>
            ))}
          </div>
        )}

        <VideoCallButton
          status={callStatus}
          durationSec={callDurationSec}
          partnerCallAlert={partnerCallAlert}
          onStartCall={onStartCall}
          onToggleCallPanel={onToggleCallPanel}
        />

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onToggleChat}
          className={cn(
            'relative rounded-full h-8 w-8 px-0 sm:w-auto sm:px-3 text-xs transition-colors',
            chatOpen
              ? 'border-burgundy bg-burgundy/10 text-burgundy'
              : 'border-burgundy/30 text-charcoal hover:bg-cream-dark'
          )}
          title="Toggle studio chat"
        >
          <MessageCircle className="h-3.5 w-3.5 text-burgundy" />
          <span className="hidden md:inline">Chat</span>
          {unreadChatCount > 0 && (
            <span className="ml-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-burgundy px-1 text-[10px] font-bold text-white">
              {unreadChatCount > 9 ? '9+' : unreadChatCount}
            </span>
          )}
        </Button>

        <Button
          variant="outline"
          size="sm"
          onClick={onOpenInvite}
          className="rounded-full h-8 w-8 px-0 sm:w-auto sm:px-3 text-xs border-forest/30 text-forest hover:bg-forest/5"
          title="Invite Partner"
        >
          <UserPlus className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Invite Partner</span>
        </Button>

        <Button
          variant="secondary"
          size="sm"
          onClick={onOpenPreview}
          className="rounded-full h-8 w-8 px-0 sm:w-auto sm:px-3 text-xs"
          title="Preview Card"
        >
          <Eye className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Preview</span>
        </Button>

        <Button
          size="sm"
          onClick={onOpenExport}
          className="rounded-full h-8 w-8 px-0 sm:w-auto sm:px-3.5 text-xs"
          title="Download Card"
        >
          <Download className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Download</span>
        </Button>

        {onToggleRightMobile && (
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={onToggleRightMobile}
            className="xl:hidden"
            title="Properties"
          >
            <SlidersHorizontal className="h-4 w-4" />
          </Button>
        )}
      </div>
    </header>
  );
}
