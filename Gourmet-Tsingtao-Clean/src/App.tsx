import React, { useState, useEffect } from 'react';
import { CustomCursor } from './components/CustomCursor';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Reviews } from './components/Reviews';
import { MenuSection } from './components/MenuSection';
import { HoursLocation } from './components/HoursLocation';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ScrollLineAnimation } from './components/ScrollLineAnimation';

export const App: React.FC = () => {
  // Persisted Dark Mode State
  const [isDark, setIsDark] = useState<boolean>(() => {
    const saved = localStorage.getItem('gourmet_tsingtao_theme');
    if (saved) return saved === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  // Language state (FR default)
  const [lang, setLang] = useState<'fr' | 'en'>('fr');

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('gourmet_tsingtao_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('gourmet_tsingtao_theme', 'light');
    }
  }, [isDark]);

  // Top-to-Bottom theme transition animation (skiper26)
  const toggleTheme = () => {
    const switchTheme = () => {
      setIsDark((prev) => !prev);
    };

    if (typeof document !== 'undefined' && 'startViewTransition' in document) {
      (document as any).startViewTransition(switchTheme);
    } else {
      switchTheme();
    }
  };

  return (
    <div className="min-h-screen relative font-sans transition-colors duration-300 selection:bg-[#FFCC00] selection:text-[#032185] overflow-x-hidden">
      {/* Custom Blend-mode Cursor */}
      <CustomCursor />

      {/* Interactive Scroll Progress Line (skiper19): Light mode blue, Dark mode gold */}
      <ScrollLineAnimation isDark={isDark} />

      {/* Header & Sticky Nav with top-to-bottom theme transition */}
      <Header
        lang={lang}
        setLang={setLang}
        isDark={isDark}
        toggleTheme={toggleTheme}
      />

      {/* Main Single-Page Content: 7 Sections in exact required order */}
      <main className="relative z-10">
        {/* 1. Hero */}
        <Hero lang={lang} />

        {/* 2. About Us */}
        <About lang={lang} />

        {/* 3. Reviews */}
        <Reviews lang={lang} />

        {/* 4. Menu */}
        <MenuSection lang={lang} />

        {/* 5. Hours & Location */}
        <HoursLocation lang={lang} />

        {/* 6. Contact */}
        <Contact lang={lang} />
      </main>

      {/* 7. Footer */}
      <Footer lang={lang} />
    </div>
  );
};

export default App;
