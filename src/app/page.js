'use client';

import { ThemeProvider } from '@/components/ThemeProvider';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import JalurMasuk from '@/components/JalurMasuk';
import Tokoh from '@/components/Tokoh';
import Gerakan from '@/components/Gerakan';
import Peninggalan from '@/components/Peninggalan';
import Sources from '@/components/Sources';

export default function Home() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
        <Navigation />

        <main>
          <Hero />
          <JalurMasuk />
          <Tokoh />
          <Gerakan />
          <Peninggalan />
          <Sources />
        </main>
      </div>
    </ThemeProvider>
  );
}

