import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Heart, Sparkle } from '@phosphor-icons/react';

gsap.registerPlugin(ScrollTrigger);

interface AboutProps {
  lang: 'fr' | 'en';
}

export const About: React.FC<AboutProps> = ({ lang }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        [imageRef.current, contentRef.current],
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-16 sm:py-24 px-4 sm:px-6 bg-[#032185]/5 dark:bg-white/5 transition-colors duration-300"
    >
      {/* TODO: confirm owner names with restaurant */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Real Storefront Photo Anchor Visual */}
        <div ref={imageRef} className="relative rounded-2xl overflow-hidden shadow-2xl group">
          <img
            src="/assets/storefront.jpg"
            alt="Devanture du restaurant Gourmet Tsingtao au 77 Rue Dunois Paris 13"
            className="w-full h-[320px] sm:h-[450px] object-cover group-hover:scale-105 transition-transform duration-700"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#032185]/80 via-transparent to-transparent pointer-events-none" />
          <div className="absolute bottom-4 left-4 right-4 text-white p-4 backdrop-blur-sm bg-black/30 rounded-xl border border-white/10">
            <p className="text-xs uppercase tracking-widest text-[#FFCC00] font-semibold">Devanture authentique</p>
            <p className="text-sm font-medium">77 Rue Dunois, 75013 Paris</p>
          </div>
        </div>

        {/* Real Story Text Content */}
        <div ref={contentRef} className="space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFCC00]/20 text-[#032185] dark:text-[#FFCC00] text-xs font-semibold uppercase tracking-wider">
            <Heart size={14} weight="fill" />
            <span>{lang === 'fr' ? 'Notre Histoire' : 'Our Story'}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display tracking-tight">
            {lang === 'fr'
              ? 'Une cuisine familiale faite maison avec passion'
              : 'A warm family kitchen where everything is handmade'}
          </h2>

          <div className="space-y-4 text-sm sm:text-base leading-relaxed opacity-90">
            <p>
              {lang === 'fr'
                ? 'Implanté au 77 Rue Dunois dans une ruelle calme du 13e arrondissement de Paris, Gourmet Tsingtao (巷子深) est un petit restaurant chaleureux tenu par un couple passionné.'
                : 'Located at 77 Rue Dunois in a quiet street of Paris 13th arrondissement, Gourmet Tsingtao (巷子深) is a cozy restaurant run by a dedicated couple.'}
            </p>
            <p>
              {lang === 'fr'
                ? 'Ici, la fraîcheur et l’artisanat sont au cœur de chaque plat : à travers la vitre, les clients ont parfois la chance d’apercevoir la préparation à la main des raviolis et du pain chinois traditionnel.'
                : 'Here, freshness and craft come first: through the dining room window, guests can often watch dumplings and traditional Chinese bread being folded by hand.'}
            </p>
            <p>
              {lang === 'fr'
                ? 'Inspirée des recettes authentiques du Shandong et de la ville côtière de Qingdao (青岛), notre carte met à l’honneur le goût du fait maison généreux et réconfortant.'
                : 'Rooted in authentic regional recipes from Shandong and the coastal city of Qingdao (青岛), our menu focuses on generous, comforting homemade cooking.'}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#032185]/10 dark:border-white/10">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-[#FFCC00] text-[#032185] shrink-0 mt-0.5">
                <Sparkle size={18} weight="fill" />
              </div>
              <div>
                <h4 className="font-semibold text-sm">{lang === 'fr' ? '100% Fait Maison' : '100% Homemade'}</h4>
                <p className="text-xs opacity-75">{lang === 'fr' ? 'Raviolis, pain & nouilles' : 'Dumplings, bread & noodles'}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-[#FFCC00] text-[#032185] shrink-0 mt-0.5">
                <Sparkle size={18} weight="fill" />
              </div>
              <div>
                <h4 className="font-semibold text-sm">{lang === 'fr' ? 'Spécialités Qingdao' : 'Qingdao Flavors'}</h4>
                <p className="text-xs opacity-75">{lang === 'fr' ? 'Cuisine authentique du Nord' : 'Northern Chinese cooking'}</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
