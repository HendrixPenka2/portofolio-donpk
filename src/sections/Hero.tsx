// src/sections/Hero.tsx
"use client";

import { useEffect, useState } from 'react';
import { en } from '@/dictionaries/en';
import Link from 'next/link';

interface HeroProps {
  dictionary: typeof en;
}

const Hero = ({ dictionary }: HeroProps) => {
  const [mounted, setMounted] = useState(false);
  const [displayedText, setDisplayedText] = useState("");
  const [cursorVisible, setCursorVisible] = useState(true);

  const titleText = dictionary.hero.title;

  // Correction du bug d'hydratation
  useEffect(() => {
    setMounted(true);
  }, []);

  // Typewriter effect
  useEffect(() => {
    if (!mounted) return;

    let index = 0;
    const interval = setInterval(() => {
      if (index <= titleText.length) {
        setDisplayedText(titleText.slice(0, index));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 40);

    return () => clearInterval(interval);
  }, [mounted, titleText]);

  // Cursor blinking
  useEffect(() => {
    const interval = setInterval(() => {
      setCursorVisible((prev) => !prev);
    }, 500);
    return () => clearInterval(interval);
  }, []);

  if (!mounted) {
    return <section className="min-h-[80vh] flex items-center container mx-auto px-6" />;
  }

  return (
    <section id="home" className="relative min-h-[90vh] flex flex-col justify-center py-12 md:py-20 overflow-hidden">
      {/* Animated background gradient */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-blob" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-blob" style={{ animationDelay: '2s' }} />
      </div>

      <div className="container mx-auto px-6">
        
        {/* Badge de spécialité avec animation */}
        <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-accent/10 dark:bg-accent/15 border border-accent/30 mb-8 transition-all hover:border-accent/60 animate-fade-in">
          {/* Indicateur d'état (Dot) */}
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent"></span>
          </span>
          
          {/* Texte du badge */}
          <span className="text-sm font-semibold text-accent dark:text-accent tracking-tight">
            {dictionary.hero.subtitle_1}
          </span>
        </div>

        {/* Titre avec typewriter effect */}
        <div className="mb-6 animate-fade-in">
          <h1 className="text-5xl md:text-8xl font-bold text-light-text dark:text-dark-text tracking-tight leading-[1.1] min-h-[1.1em]">
            {displayedText}
            <span className={`ml-2 inline-block w-1 h-20 md:h-32 bg-accent transition-opacity duration-300 ${cursorVisible ? 'opacity-100' : 'opacity-0'}`} />
          </h1>
        </div>

        {/* Tagline avec animation */}
        <p className="max-w-3xl text-lg md:text-xl text-light-text/70 dark:text-dark-text/70 mb-10 leading-relaxed font-medium animate-slide-up" style={{ animationDelay: '0.3s' }}>
          {dictionary.hero.tagline}
        </p>

        {/* CTAs avec animations */}
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center animate-slide-up" style={{ animationDelay: '0.6s' }}>
           
          {/* Bouton 1 : Télécharger le CV (Primaire) */}
          <Link 
            href="/cv.pdf" 
            download
            className="
              group inline-flex items-center justify-center px-8 py-4 rounded-lg font-bold 
              transition-all duration-300 border-2 
              bg-accent border-accent text-white hover:scale-105
              dark:hover:shadow-lg dark:hover:shadow-accent/50
              text-center w-full sm:w-auto
              relative overflow-hidden
            "
          >
            <span className="relative z-10">{dictionary.hero.download_cv}</span>
            <div className="absolute inset-0 bg-accent-dark opacity-0 group-hover:opacity-100 transition-opacity" />
          </Link>
          
          {/* Bouton 2 : Découvrir mes projets (Secondaire) */}
          <Link 
            href="#projects" 
            className="
              group inline-flex items-center justify-center px-8 py-4 rounded-lg font-bold 
              transition-all duration-300 border-2 
              bg-transparent border-accent/40 text-light-text hover:border-accent hover:bg-accent/10
              dark:text-dark-text dark:hover:bg-accent/10 dark:hover:shadow-lg dark:hover:shadow-accent/30
              text-center w-full sm:w-auto
              relative overflow-hidden
            "
          >
            <span className="relative z-10">{dictionary.hero.project_link}</span>
          </Link>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-accent/40 rounded-full flex items-center justify-center">
            <div className="w-1 h-2 bg-accent rounded-full animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
