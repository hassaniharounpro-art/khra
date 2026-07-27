import React, { useState } from 'react';
import { MENU_CATEGORIES } from '../data/restaurantData';
import { Image, MagnifyingGlassPlus, Download, X } from '@phosphor-icons/react';

interface MenuProps {
  lang: 'fr' | 'en';
}

export const MenuSection: React.FC<MenuProps> = ({ lang }) => {
  const [activeCategory, setActiveCategory] = useState(MENU_CATEGORIES[0].id);
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section id="menu" className="py-16 sm:py-24 px-4 sm:px-6 bg-[#032185]/5 dark:bg-white/5 transition-colors duration-300">
      <div className="max-w-5xl mx-auto space-y-10">
        
        {/* Section Header */}
        <div className="text-center space-y-4">
          <span className="text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full bg-[#FFCC00] text-[#032185]">
            {lang === 'fr' ? 'La Carte Artisanale' : 'Handcrafted Menu'}
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold font-display tracking-tight">
            {lang === 'fr' ? 'Nos Spécialités du Shandong & Qingdao' : 'Shandong & Qingdao Specialties'}
          </h2>
          <p className="text-sm sm:text-base opacity-80 max-w-xl mx-auto">
            {lang === 'fr'
              ? 'Tous nos raviolis, nouilles et pains sont façonnés à la main dans notre cuisine.'
              : 'All our dumplings, noodles, and breads are handcrafted daily in our kitchen.'}
          </p>

          {/* Modal Trigger for Original Menu Photo */}
          <div className="pt-2">
            <button
              onClick={() => setModalOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#032185]/30 dark:border-white/30 text-xs sm:text-sm font-medium hover:bg-[#FFCC00] hover:text-[#032185] transition-all"
            >
              <Image size={18} />
              <span>{lang === 'fr' ? 'Voir le menu original (Photo)' : 'View original menu photo'}</span>
              <MagnifyingGlassPlus size={16} />
            </button>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center justify-center gap-2 flex-wrap border-b border-[#032185]/10 dark:border-white/10 pb-4">
          {MENU_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                activeCategory === cat.id
                  ? 'bg-[#FFCC00] text-[#032185] shadow-md scale-105'
                  : 'hover:bg-[#032185]/10 dark:hover:bg-white/10'
              }`}
            >
              {lang === 'fr' ? cat.titleFr : cat.titleEn}
            </button>
          ))}
        </div>

        {/* Menu Items List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
          {MENU_CATEGORIES.find((cat) => cat.id === activeCategory)?.items.map((item) => (
            <div
              key={item.id}
              className="bg-white dark:bg-[#032185]/50 border border-[#032185]/10 dark:border-white/10 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-1">
                  <div className="flex items-center gap-2">
                    {item.number && (
                      <span className="text-xs font-mono font-bold text-[#FFCC00] bg-[#032185] dark:bg-[#032185] dark:text-[#FFCC00] px-1.5 py-0.5 rounded">
                        {item.number}
                      </span>
                    )}
                    <h3 className="font-semibold text-base sm:text-lg text-[#032185] dark:text-white">
                      {lang === 'fr' ? item.nameFr : item.nameEn}
                    </h3>
                  </div>
                  <span className="font-bold text-base sm:text-lg text-[#032185] dark:text-[#FFCC00] whitespace-nowrap">
                    {item.price}
                  </span>
                </div>

                {item.nameZh && (
                  <p className="text-xs font-medium text-[#FFCC00] dark:text-white/60 mb-2">
                    {item.nameZh}
                  </p>
                )}
              </div>

              {item.badge && (
                <div className="pt-2">
                  <span className="inline-block text-[11px] font-bold px-2 py-0.5 rounded bg-[#FFCC00] text-[#032185]">
                    {item.badge}
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal for Original Menu Photo */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
          <div className="relative max-w-3xl w-full bg-white dark:bg-[#032185] rounded-2xl p-4 sm:p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold">
                {lang === 'fr' ? 'Photo du Menu Authentique' : 'Original Menu Photo'}
              </h3>
              <button
                onClick={() => setModalOpen(false)}
                className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-white/20"
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>

            <img
              src="/assets/menu.jpg"
              alt="Photo de la carte originale du restaurant Gourmet Tsingtao"
              className="w-full h-auto rounded-lg object-contain"
            />

            <div className="flex justify-end pt-2">
              <a
                href="/assets/menu.jpg"
                download="Gourmet-Tsingtao-Menu.jpg"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFCC00] text-[#032185] font-semibold text-sm hover:scale-105 transition-all"
              >
                <Download size={18} />
                <span>{lang === 'fr' ? 'Télécharger la carte' : 'Download menu'}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
