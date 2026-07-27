import React, { useState } from 'react';
import { Sun, Moon, Globe, List, X } from '@phosphor-icons/react';
import { RESTAURANT_INFO } from '../data/restaurantData';

interface HeaderProps {
  lang: 'fr' | 'en';
  setLang: (lang: 'fr' | 'en') => void;
  isDark: boolean;
  toggleTheme: () => void;
}

export const Header: React.FC<HeaderProps> = ({ lang, setLang, isDark, toggleTheme }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: '#about', labelFr: 'À propos', labelEn: 'About Us' },
    { href: '#reviews', labelFr: 'Avis', labelEn: 'Reviews' },
    { href: '#menu', labelFr: 'Carte & Menu', labelEn: 'Menu' },
    { href: '#hours', labelFr: 'Horaires & Plan', labelEn: 'Hours & Map' },
    { href: '#contact', labelFr: 'Contact', labelEn: 'Contact' },
  ];

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-white/90 dark:bg-[#032185]/90 border-b border-[#032185]/10 dark:border-white/10 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between">
        
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="font-bold text-lg sm:text-xl tracking-tight text-[#032185] dark:text-white">
                {RESTAURANT_INFO.name}
              </span>
              <span className="text-xs sm:text-sm font-medium px-2 py-0.5 rounded bg-[#FFCC00] text-[#032185] font-sans">
                {RESTAURANT_INFO.nameZh}
              </span>
            </div>
            <span className="text-[10px] sm:text-xs text-[#032185]/70 dark:text-white/70 tracking-widest uppercase font-sans">
              Shandong & Qingdao Cuisine
            </span>
          </div>
        </a>

        {/* Desktop Navigation with Glow Effect */}
        <nav className="hidden md:flex items-center space-x-2 text-sm font-medium">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[#032185] dark:text-white transition-all duration-300 relative py-1.5 px-3.5 rounded-full hover:text-[#032185] dark:hover:text-[#FFCC00] hover:drop-shadow-[0_0_12px_rgba(3,33,133,0.85)] dark:hover:drop-shadow-[0_0_14px_rgba(255,204,0,0.95)] hover:bg-[#032185]/10 dark:hover:bg-[#FFCC00]/15"
            >
              {lang === 'fr' ? link.labelFr : link.labelEn}
            </a>
          ))}
        </nav>

        {/* Action Controls: Theme & Language */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          
          {/* Language Toggle */}
          <button
            onClick={() => setLang(lang === 'fr' ? 'en' : 'fr')}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-full border border-[#032185]/20 dark:border-white/20 text-xs sm:text-sm font-semibold hover:bg-[#FFCC00] hover:text-[#032185] dark:hover:bg-[#FFCC00] dark:hover:text-[#032185] transition-all"
            aria-label="Toggle language"
          >
            <Globe size={16} />
            <span className="uppercase">{lang}</span>
          </button>

          {/* Theme Toggle Button with Top-to-Bottom transition */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full border border-[#032185]/20 dark:border-white/20 hover:bg-[#FFCC00] hover:text-[#032185] dark:hover:bg-[#FFCC00] dark:hover:text-[#032185] transition-all"
            aria-label="Toggle dark mode"
          >
            {isDark ? <Sun size={18} weight="fill" /> : <Moon size={18} weight="fill" />}
          </button>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-[#032185] dark:text-white hover:bg-[#032185]/10 dark:hover:bg-white/10"
            aria-label="Open menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <List size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-[#032185]/10 dark:border-white/10 bg-white dark:bg-[#032185] px-4 py-4 space-y-3">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-medium text-[#032185] dark:text-white hover:text-[#FFCC00] hover:drop-shadow-[0_0_10px_rgba(255,204,0,0.8)]"
            >
              {lang === 'fr' ? link.labelFr : link.labelEn}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};
