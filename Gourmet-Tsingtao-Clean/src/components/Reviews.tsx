import React, { useState, useEffect, useRef } from 'react';
import { Quotes, CaretLeft, CaretRight, Star } from '@phosphor-icons/react';
import { REAL_REVIEWS } from '../data/restaurantData';

interface ReviewsProps {
  lang: 'fr' | 'en';
}

export const Reviews: React.FC<ReviewsProps> = ({ lang }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const autoPlayRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const reviews = REAL_REVIEWS;

  useEffect(() => {
    if (isPaused) return;

    autoPlayRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % reviews.length);
    }, 5000);

    return () => {
      if (autoPlayRef.current) clearInterval(autoPlayRef.current);
    };
  }, [isPaused, reviews.length]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const currentReview = reviews[currentIndex];

  return (
    <section id="reviews" className="py-16 sm:py-24 px-4 sm:px-6 relative overflow-hidden">
      <div className="max-w-4xl mx-auto space-y-10">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-1 text-[#FFCC00]">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={20} weight="fill" />
            ))}
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-display tracking-tight">
            {lang === 'fr' ? 'Avis Vérifiés des Clients' : 'Real Customer Reviews'}
          </h2>
          <p className="text-sm sm:text-base opacity-80 max-w-lg mx-auto">
            {lang === 'fr'
              ? 'Témoignages authentiques issus de nos clients sur Google & TripAdvisor'
              : 'Unfiltered reviews sourced directly from our Google & TripAdvisor visitors'}
          </p>
        </div>

        {/* Carousel Card */}
        <div
          className="relative bg-white dark:bg-[#032185]/40 border border-[#032185]/15 dark:border-white/15 rounded-3xl p-6 sm:p-10 shadow-xl transition-all duration-300 min-h-[220px] flex flex-col justify-between"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
        >
          <Quotes size={40} weight="fill" className="text-[#FFCC00] mb-4 opacity-80" />

          {/* Quote Text */}
          <blockquote className="text-base sm:text-xl font-normal leading-relaxed italic text-[#032185] dark:text-white my-auto">
            "{currentReview.text}"
          </blockquote>

          {/* Footer Metadata & Controls */}
          <div className="flex items-center justify-between pt-6 border-t border-[#032185]/10 dark:border-white/10 mt-6">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#FFCC00] text-[#032185]">
                {currentReview.lang.toUpperCase()}
              </span>
              <span className="text-xs opacity-60">
                Avis Google ({currentIndex + 1} / {reviews.length})
              </span>
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center space-x-2">
              <button
                onClick={handlePrev}
                className="p-2 rounded-full border border-[#032185]/20 dark:border-white/20 hover:bg-[#FFCC00] hover:text-[#032185] transition-colors"
                aria-label="Previous review"
              >
                <CaretLeft size={18} weight="bold" />
              </button>
              <button
                onClick={handleNext}
                className="p-2 rounded-full border border-[#032185]/20 dark:border-white/20 hover:bg-[#FFCC00] hover:text-[#032185] transition-colors"
                aria-label="Next review"
              >
                <CaretRight size={18} weight="bold" />
              </button>
            </div>
          </div>
        </div>

        {/* Indicator dots */}
        <div className="flex justify-center space-x-2">
          {reviews.slice(0, 10).map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`h-2 rounded-full transition-all ${
                i === currentIndex % 10
                  ? 'w-6 bg-[#FFCC00]'
                  : 'w-2 bg-[#032185]/20 dark:bg-white/20 hover:bg-[#FFCC00]/50'
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
};
