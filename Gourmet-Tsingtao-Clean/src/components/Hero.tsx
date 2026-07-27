import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { MapPin, Star } from '@phosphor-icons/react';
import { RESTAURANT_INFO } from '../data/restaurantData';

interface HeroProps {
  lang: 'fr' | 'en';
}

export const Hero: React.FC<HeroProps> = ({ lang }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const hookRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power2.out', duration: 0.6 } });

      tl.fromTo(
        headlineRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5 }
      )
        .fromTo(
          hookRef.current,
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.5 },
          '-=0.3'
        )
        .fromTo(
          ctaRef.current,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.4 },
          '-=0.2'
        );
    }, containerRef);

    return () => ctx.revert();
  }, [lang]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[85vh] flex items-center justify-center pt-12 pb-20 px-4 sm:px-6 overflow-hidden"
    >
      {/* Background Subtle Accent Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-[#FFCC00]/10 rounded-full blur-3xl pointer-events-none" />

      {/* Pinned Corner CTA Button: Leave a Review */}
      <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20">
        <a
          href={RESTAURANT_INFO.googleReviewUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-semibold bg-[#FFCC00] text-[#032185] shadow-md hover:scale-105 active:scale-95 transition-all group"
        >
          <Star size={16} weight="fill" className="text-[#032185] group-hover:rotate-12 transition-transform" />
          <span>{lang === 'fr' ? 'Laisser un avis' : 'Leave a review'}</span>
        </a>
      </div>

      <div className="max-w-3xl mx-auto text-center space-y-6 sm:space-y-8 relative z-10">
        
        {/* Eyebrow badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#032185]/20 dark:border-white/20 text-xs sm:text-sm font-medium tracking-wide">
          <span className="w-2 h-2 rounded-full bg-[#FFCC00] animate-pulse" />
          <span>{lang === 'fr' ? 'Paris 13e · 77 Rue Dunois' : 'Paris 13th · 77 Rue Dunois'}</span>
        </div>

        {/* Main Title */}
        <h1
          ref={headlineRef}
          className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-[#032185] dark:text-white leading-[1.1] font-display"
        >
          {RESTAURANT_INFO.name}
          <span className="block text-2xl sm:text-4xl font-normal text-[#FFCC00] mt-2 font-sans">
            {RESTAURANT_INFO.nameZh}
          </span>
        </h1>

        {/* Sensory Hook Sentence */}
        <p
          ref={hookRef}
          className="text-base sm:text-xl text-[#032185]/80 dark:text-white/90 leading-relaxed max-w-2xl mx-auto font-sans font-light"
        >
          {lang === 'fr'
            ? 'Un petit restaurant familial au cœur du 13e arrondissement, où tout est préparé à la main avec passion : raviolis juteux, pain traditionnel et spécialités authentiques de Qingdao.'
            : 'A cozy family-run restaurant in the heart of Paris 13th, where everything is prepared by hand with care: juicy dumplings, traditional bread, and authentic Qingdao specialties.'}
        </p>

        {/* Primary CTA */}
        <div ref={ctaRef} className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={RESTAURANT_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#FFCC00] text-[#032185] font-semibold text-sm sm:text-base shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all"
          >
            <MapPin size={20} weight="bold" />
            <span>{lang === 'fr' ? 'Nous rendre visite' : 'Visit us'}</span>
          </a>
        </div>
      </div>
    </section>
  );
};
