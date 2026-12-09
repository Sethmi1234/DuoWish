import { Suspense } from 'react';
import { DashboardShell } from '@/components/dashboard/DashboardShell';
import { TemplateGalleryView } from '@/components/dashboard/TemplateGalleryView';

export default function TemplatesPage() {
  return (
    <DashboardShell>
      <Suspense
        fallback={
          <div className="py-16 text-center text-sm text-white/75">
            Loading Christmas templates...
          </div>
        }
      >
        <TemplateGalleryView />
      </Suspense>
    </DashboardShell>
  );
}
