'use client';

import { useRef } from 'react';
import { useScroll } from 'framer-motion';
import Navbar from '@/components/Navbar';
import ValhallaScrollCanvas from '@/components/ValhallaScrollCanvas';
import ValhallaExperience from '@/components/ValhallaExperience';
import { SpecsGrid, Features, Footer } from '@/components/SecondarySections';

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  return (
    <main className="bg-aston-black min-h-screen">
      <Navbar />

      <section ref={containerRef} className="h-[500vh] relative">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          {/* Layer 0: Canvas Background */}
          <div className="absolute inset-0 z-0">
            <ValhallaScrollCanvas
              scrollYProgress={scrollYProgress}
              totalFrames={181}
              imageFolderPath="/images/valhalla-sequence"
            />
          </div>

          {/* Layer 10: HUD Overlay */}
          <div className="absolute inset-0 z-10 pointer-events-none">
            <ValhallaExperience scrollYProgress={scrollYProgress} />
          </div>
        </div>
      </section>

      <div className="relative z-20 bg-aston-black shadow-[0_-50px_100px_rgba(11,15,20,1)]">
        <SpecsGrid />
        <Features />
        <Footer />
      </div>
    </main>
  );
}
