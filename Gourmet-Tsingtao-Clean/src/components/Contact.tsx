import React from 'react';
import { Phone, MapPin, EnvelopeSimple, InstagramLogo } from '@phosphor-icons/react';
import { RESTAURANT_INFO } from '../data/restaurantData';

interface ContactProps {
  lang: 'fr' | 'en';
}

export const Contact: React.FC<ContactProps> = ({ lang }) => {
  return (
    <section id="contact" className="py-16 sm:py-24 px-4 sm:px-6 bg-[#032185]/5 dark:bg-white/5 transition-colors duration-300">
      <div className="max-w-4xl mx-auto space-y-10 text-center">
        
        {/* Title */}
        <div className="space-y-3">
          <span className="text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full bg-[#FFCC00] text-[#032185]">
            Contact
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold font-display tracking-tight">
            {lang === 'fr' ? 'Contactez-nous & Réservation' : 'Contact Us & Reservations'}
          </h2>
          <p className="text-sm sm:text-base opacity-80 max-w-lg mx-auto">
            {lang === 'fr'
              ? 'Appelez-nous directement pour vos commandes à emporter ou réservations.'
              : 'Call us directly for takeaway orders or table reservations.'}
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
          
          {/* Phone Card */}
          <a
            href={`tel:${RESTAURANT_INFO.phone}`}
            className="bg-white dark:bg-[#032185]/50 border border-[#032185]/15 dark:border-white/15 rounded-3xl p-6 shadow-md hover:scale-105 transition-all text-center space-y-3 group"
          >
            <div className="w-12 h-12 rounded-full bg-[#FFCC00] text-[#032185] flex items-center justify-center mx-auto group-hover:rotate-12 transition-transform">
              <Phone size={24} weight="fill" />
            </div>
            <h3 className="font-semibold text-lg">{lang === 'fr' ? 'Téléphone' : 'Phone'}</h3>
            <p className="text-xl font-bold text-[#032185] dark:text-[#FFCC00] font-mono">
              {RESTAURANT_INFO.phoneFormatted}
            </p>
            <p className="text-xs opacity-70">
              {lang === 'fr' ? 'Appel direct restaurant' : 'Direct restaurant line'}
            </p>
          </a>

          {/* Address Card */}
          <a
            href={RESTAURANT_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white dark:bg-[#032185]/50 border border-[#032185]/15 dark:border-white/15 rounded-3xl p-6 shadow-md hover:scale-105 transition-all text-center space-y-3 group"
          >
            <div className="w-12 h-12 rounded-full bg-[#FFCC00] text-[#032185] flex items-center justify-center mx-auto group-hover:rotate-12 transition-transform">
              <MapPin size={24} weight="fill" />
            </div>
            <h3 className="font-semibold text-lg">{lang === 'fr' ? 'Adresse' : 'Address'}</h3>
            <p className="text-sm font-semibold">{RESTAURANT_INFO.address}</p>
            <p className="text-xs opacity-70">{RESTAURANT_INFO.metro}</p>
          </a>

        </div>

        {/* 
          TODO: confirm email and social handles with owner
          Placeholders for email & social media handles as specified by brand rules
        */}
        <div className="pt-8 border-t border-[#032185]/10 dark:border-white/10 text-xs opacity-60 flex flex-wrap items-center justify-center gap-6">
          <div className="flex items-center gap-1.5">
            <EnvelopeSimple size={16} />
            <span>{/* TODO: confirm email with owner */} Email: [À confirmer avec le propriétaire]</span>
          </div>
          <div className="flex items-center gap-1.5">
            <InstagramLogo size={16} />
            <span>{/* TODO: confirm Instagram handle with owner */} Socials: [À confirmer]</span>
          </div>
        </div>

      </div>
    </section>
  );
};
