import { jsPDF } from 'jspdf';
import type { CoupleFeaturesData } from '@/types/card';

export function triggerDataUrlDownload(dataUrl: string, filename: string) {
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function sanitizeFilename(name: string): string {
  return (
    name
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9-_]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'cardtogether-card'
  );
}

export function buildCardPdfBlob(options: {
  title: string;
  frontDataUrl: string;
  insideDataUrl: string;
  coupleFeatures?: CoupleFeaturesData;
}): Blob {
  const { title, frontDataUrl, insideDataUrl, coupleFeatures } = options;

  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: [600, 600],
  });

  // Page 1: Front Cover
  pdf.addImage(frontDataUrl, 'PNG', 0, 0, 600, 600);

  // Page 2: Inside Spread
  pdf.addPage([600, 600], 'portrait');
  pdf.addImage(insideDataUrl, 'PNG', 0, 0, 600, 600);

  // Optional Page 3: Couple Secret Message & Wishes Keepsake
  const hasSecret =
    coupleFeatures?.secretMessage.enabled &&
    coupleFeatures.secretMessage.message.trim().length > 0;
  const hasWishes = (coupleFeatures?.wishes.length ?? 0) > 0;

  if (hasSecret || hasWishes) {
    pdf.addPage([600, 600], 'portrait');
    pdf.setFillColor(255, 249, 240);
    pdf.rect(0, 0, 600, 600, 'F');

    pdf.setDrawColor(214, 173, 101);
    pdf.setLineWidth(2);
    pdf.rect(24, 24, 552, 552);

    pdf.setTextColor(123, 38, 56);
    pdf.setFont('times', 'bold');
    pdf.setFontSize(22);
    pdf.text(title, 300, 74, { align: 'center' });

    let cursorY = 120;

    if (hasSecret && coupleFeatures) {
      pdf.setTextColor(23, 76, 59);
      pdf.setFontSize(14);
      pdf.text(coupleFeatures.secretMessage.title, 300, cursorY, {
        align: 'center',
      });
      cursorY += 26;

      pdf.setTextColor(37, 37, 37);
      pdf.setFont('times', 'italic');
      pdf.setFontSize(13);
      const lines = pdf.splitTextToSize(
        coupleFeatures.secretMessage.message,
        460
      );
      pdf.text(lines, 300, cursorY, { align: 'center' });
      cursorY += lines.length * 18 + 24;

      pdf.setFont('times', 'normal');
      pdf.setFontSize(11);
      pdf.setTextColor(123, 38, 56);
      pdf.text(`— ${coupleFeatures.secretMessage.senderName}`, 300, cursorY, {
        align: 'center',
      });
      cursorY += 44;
    }

    if (hasWishes && coupleFeatures) {
      pdf.setTextColor(23, 76, 59);
      pdf.setFont('times', 'bold');
      pdf.setFontSize(14);
      pdf.text('Personal Wishes', 300, cursorY, { align: 'center' });
      cursorY += 24;

      pdf.setFont('times', 'normal');
      pdf.setFontSize(11);
      pdf.setTextColor(37, 37, 37);

      for (const wish of coupleFeatures.wishes.slice(0, 5)) {
        if (cursorY > 520) break;
        const wLines = pdf.splitTextToSize(
          `"${wish.text}" — ${wish.authorName}`,
          460
        );
        pdf.text(wLines, 300, cursorY, { align: 'center' });
        cursorY += wLines.length * 15 + 12;
      }
    }
  }

  return pdf.output('blob');
}
