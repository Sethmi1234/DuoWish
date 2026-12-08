import { Suspense } from 'react';
import { Navbar } from '@/components/landing/Navbar';
import { Footer } from '@/components/landing/Footer';
import { TemplateGalleryView } from '@/components/dashboard/TemplateGalleryView';

export default function TemplatesPage() {
  return (
    <div className="min-h-screen flex flex-col cozy-velvet-deep text-white">
      <Navbar />
      <main className="flex-1 mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <Suspense
          fallback={
            <div className="py-16 text-center text-sm text-white/75">
              Loading Christmas templates...
            </div>
          }
        >
          <TemplateGalleryView />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
