'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import { Download, FileImage, FileText, Loader2 } from 'lucide-react';
import { useEditorStore } from './EditorStoreContext';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface ExportModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onExportPng: (page: 'front' | 'inside' | 'both') => Promise<void>;
  onExportPdf: () => Promise<void>;
}

export function ExportModal({
  open,
  onOpenChange,
  onExportPng,
  onExportPdf,
}: ExportModalProps) {
  const { title } = useEditorStore();
  const [busy, setBusy] = useState<string | null>(null);

  async function runExport(
    key: string,
    fn: () => Promise<void>,
    successMsg: string
  ) {
    setBusy(key);
    try {
      await fn();
      toast.success(successMsg);
      onOpenChange(false);
    } catch (err) {
      console.error('Export error:', err);
      toast.error('Export failed. Please try again.');
    } finally {
      setBusy(null);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Download className="h-5 w-5 text-burgundy" />
            Export “{title}”
          </DialogTitle>
          <DialogDescription>
            Download crisp 2x resolution images or a printable multi-page PDF
            preserving both front and inside spreads.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3 pt-2">
          <Button
            variant="outline"
            disabled={busy !== null}
            onClick={() =>
              runExport(
                'png-front',
                () => onExportPng('front'),
                'Front cover PNG downloaded!'
              )
            }
            className="w-full justify-between h-12 px-4 rounded-xl"
          >
            <span className="flex items-center gap-2.5">
              <FileImage className="h-4 w-4 text-burgundy" />
              <span className="text-left">
                <span className="block text-xs font-semibold">
                  Front Cover (PNG)
                </span>
                <span className="block text-[10px] text-charcoal-muted">
                  High-resolution 1600×1600 image
                </span>
              </span>
            </span>
            {busy === 'png-front' && (
              <Loader2 className="h-4 w-4 animate-spin" />
            )}
          </Button>

          <Button
            variant="outline"
            disabled={busy !== null}
            onClick={() =>
              runExport(
                'png-inside',
                () => onExportPng('inside'),
                'Inside card PNG downloaded!'
              )
            }
            className="w-full justify-between h-12 px-4 rounded-xl"
          >
            <span className="flex items-center gap-2.5">
              <FileImage className="h-4 w-4 text-forest" />
              <span className="text-left">
                <span className="block text-xs font-semibold">
                  Inside Card (PNG)
                </span>
                <span className="block text-[10px] text-charcoal-muted">
                  High-resolution 1600×1600 image
                </span>
              </span>
            </span>
            {busy === 'png-inside' && (
              <Loader2 className="h-4 w-4 animate-spin" />
            )}
          </Button>

          <Button
            variant="outline"
            disabled={busy !== null}
            onClick={() =>
              runExport(
                'png-both',
                () => onExportPng('both'),
                'Front & Inside PNGs downloaded!'
              )
            }
            className="w-full justify-between h-12 px-4 rounded-xl"
          >
            <span className="flex items-center gap-2.5">
              <FileImage className="h-4 w-4 text-gold" />
              <span className="text-left">
                <span className="block text-xs font-semibold">
                  Both Pages (2 PNG Files)
                </span>
                <span className="block text-[10px] text-charcoal-muted">
                  Downloads Front Cover and Inside Card
                </span>
              </span>
            </span>
            {busy === 'png-both' && (
              <Loader2 className="h-4 w-4 animate-spin" />
            )}
          </Button>

          <Button
            disabled={busy !== null}
            onClick={() =>
              runExport(
                'pdf',
                () => onExportPdf(),
                'Multi-page PDF downloaded!'
              )
            }
            className="w-full justify-between h-13 px-4 rounded-xl"
          >
            <span className="flex items-center gap-2.5">
              <FileText className="h-4 w-4 text-gold" />
              <span className="text-left">
                <span className="block text-xs font-semibold">
                  Complete Keepsake PDF
                </span>
                <span className="block text-[10px] text-cream/80">
                  Front + Inside + Secret Message & Wishes
                </span>
              </span>
            </span>
            {busy === 'pdf' && <Loader2 className="h-4 w-4 animate-spin" />}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
