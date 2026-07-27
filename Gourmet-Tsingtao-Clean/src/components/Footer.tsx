import React from 'react';
import { RESTAURANT_INFO } from '../data/restaurantData';

interface FooterProps {
  lang: 'fr' | 'en';
}

export const Footer: React.FC<FooterProps> = ({ lang }) => {
  return (
    <footer className="pt-16 pb-12 px-4 sm:px-6 border-t border-[#032185]/10 dark:border-white/10 transition-colors duration-300">
      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* Full-width Restaurant Name in Display Font */}
        <div className="text-center overflow-hidden py-4">
          <h2 className="text-4xl sm:text-7xl md:text-8xl font-bold tracking-tight text-[#032185] dark:text-white font-display select-none opacity-95">
            {RESTAURANT_INFO.name}
            <span className="inline-block ml-4 text-3xl sm:text-6xl text-[#FFCC00] font-sans">
              {RESTAURANT_INFO.nameZh}
            </span>
          </h2>
        </div>

        {/* Legal Notice Block & Copyright */}
        <div className="pt-8 border-t border-[#032185]/10 dark:border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs opacity-75 text-center md:text-left">
          
          {/* Legal Entity */}
          <div className="space-y-1">
            <p className="font-semibold text-xs text-[#032185] dark:text-[#FFCC00]">
              Mentions Légales / Legal Information
            </p>
            <p>
              {RESTAURANT_INFO.legalName} — {RESTAURANT_INFO.rcs}
            </p>
            <p>
              {lang === 'fr' ? 'Siège social :' : 'Registered address:'} {RESTAURANT_INFO.address}
            </p>
          </div>

          {/* Copyright */}
          <div>
            <p className="font-medium">
              {lang === 'fr'
                ? '© 2026 Gourmet Tsingtao. Tous droits réservés.'
                : '© 2026 Gourmet Tsingtao. All rights reserved.'}
            </p>
          </div>
        </div>

      </div>
    </footer>
  );
};
