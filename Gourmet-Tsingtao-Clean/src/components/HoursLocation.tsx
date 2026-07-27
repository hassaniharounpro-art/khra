import React from 'react';
import { Clock, MapPin, NavigationArrow, Train } from '@phosphor-icons/react';
import { RESTAURANT_INFO } from '../data/restaurantData';

interface HoursLocationProps {
  lang: 'fr' | 'en';
}

export const HoursLocation: React.FC<HoursLocationProps> = ({ lang }) => {
  const hoursList = RESTAURANT_INFO.hours[lang];

  return (
    <section id="hours" className="py-16 sm:py-24 px-4 sm:px-6 relative">
      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* Section Title */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#032185]/20 dark:border-white/20 text-xs font-semibold uppercase tracking-wider">
            <Clock size={16} />
            <span>{lang === 'fr' ? 'Informations Pratiques' : 'Practical Info'}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold font-display tracking-tight">
            {lang === 'fr' ? 'Horaires & Localisation' : 'Hours & Location'}
          </h2>
          <p className="text-sm sm:text-base opacity-80 max-w-md mx-auto">
            {lang === 'fr'
              ? 'Retrouvez-nous au cœur du 13e arrondissement de Paris'
              : 'Find us in the heart of Paris 13th district'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          
          {/* Info Card: Hours, Metro, Address */}
          <div className="bg-white dark:bg-[#032185]/40 border border-[#032185]/15 dark:border-white/15 rounded-3xl p-6 sm:p-8 shadow-lg flex flex-col justify-between space-y-6">
            
            {/* Hours Block */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-[#FFCC00]">
                <Clock size={24} weight="fill" />
                <h3 className="font-bold text-xl text-[#032185] dark:text-white">
                  {lang === 'fr' ? 'Horaires d\'ouverture' : 'Opening Hours'}
                </h3>
              </div>
              
              <div className="divide-y divide-[#032185]/10 dark:divide-white/10 text-sm sm:text-base">
                {hoursList.map((item, idx) => (
                  <div key={idx} className="py-3 flex justify-between items-center">
                    <span className="font-medium">{item.days}</span>
                    <span className="font-bold text-[#032185] dark:text-[#FFCC00]">{item.time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Address & Metro Block */}
            <div className="space-y-4 pt-4 border-t border-[#032185]/10 dark:border-white/10">
              <div className="flex items-start gap-3">
                <MapPin size={22} weight="fill" className="text-[#FFCC00] shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-sm">{lang === 'fr' ? 'Adresse' : 'Address'}</h4>
                  <p className="text-sm opacity-90">{RESTAURANT_INFO.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Train size={22} weight="fill" className="text-[#FFCC00] shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-sm">{lang === 'fr' ? 'Accès Transports' : 'Public Transport'}</h4>
                  <p className="text-sm opacity-90">{RESTAURANT_INFO.metro}</p>
                </div>
              </div>
            </div>

            {/* Google Maps Button */}
            <div className="pt-2">
              <a
                href={RESTAURANT_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#FFCC00] text-[#032185] font-semibold text-sm hover:scale-105 active:scale-95 transition-all shadow-md"
              >
                <NavigationArrow size={18} weight="bold" />
                <span>{lang === 'fr' ? 'Ouvrir dans Google Maps' : 'Open in Google Maps'}</span>
              </a>
            </div>

          </div>

          {/* Embedded Real Google Map */}
          <div className="rounded-3xl overflow-hidden shadow-lg border border-[#032185]/15 dark:border-white/15 min-h-[350px] lg:min-h-[100%]">
            <iframe
              title="Google Maps Location Gourmet Tsingtao"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2626.544521404112!2d2.3645233156733276!3d48.83296097928499!2m3!1f0!1f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e671888f351fd1%3A0xc0c5f69bd0ba55e3!2sGourmet%20Tsingtao!5e0!3m2!1sfr!2sfr!4v1700000000000!5m2!1sfr!2sfr"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '350px' }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

        </div>
      </div>
    </section>
  );
};
