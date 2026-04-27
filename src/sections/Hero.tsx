// src/sections/Hero.tsx - STEVE ULRICH
"use client";

import { useEffect, useState } from 'react';
import { en } from '@/dictionaries/en';
import Link from 'next/link';

interface HeroProps {
  dictionary: typeof en;
}

const Hero = ({ dictionary }: HeroProps) => {
  const [mounted, setMounted] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!mounted) {
    return <section className="min-h-[100vh] flex items-center container mx-auto px-6" />;
  }

  const parallaxOffset = scrollY * 0.5;

  return (
    <section 
      id="home" 
      className="relative min-h-[100vh] flex flex-col justify-center py-12 md:py-20 overflow-hidden"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Gradient blur circles - subtle animation */}
        <div 
          className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-accent/20 to-transparent rounded-full blur-3xl opacity-30"
          style={{ transform: `translateY(${parallaxOffset}px)` }}
        />
        <div 
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-accent/10 to-transparent rounded-full blur-3xl opacity-20"
          style={{ transform: `translateY(-${parallaxOffset * 0.3}px)` }}
        />
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 relative z-10">
        {/* Badge avec animation */}
        <div 
          className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-accent/10 border border-accent/30 mb-8 transition-all duration-500 hover:bg-accent/15 hover:border-accent/50 cursor-default animate-fade-in"
          style={{
            animation: 'fadeInUp 0.8s ease-out 0.1s both',
          }}
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
          </span>
          <span className="text-sm font-medium text-accent tracking-tight">
            {dictionary.hero.subtitle_1}
          </span>
        </div>

        {/* Titre principal - avec animation word-by-word */}
        <h1 
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-light-text dark:text-dark-text mb-6 tracking-tight leading-[0.9] md:leading-[0.95]"
          style={{
            animation: 'fadeInUp 0.8s ease-out 0.2s both',
          }}
        >
          {dictionary.hero.title}
        </h1>

        {/* Sous-titre / Tagline avec fade-in progressif */}
        <p 
          className="max-w-3xl text-lg md:text-xl lg:text-2xl text-gray-600 dark:text-gray-300 mb-10 leading-relaxed font-normal"
          style={{
            animation: 'fadeInUp 0.8s ease-out 0.3s both',
          }}
        >
          {dictionary.hero.tagline}
        </p>

        {/* CTAs avec animations staggered */}
        <div 
          className="flex flex-col sm:flex-row gap-4 items-start sm:items-center"
          style={{
            animation: 'fadeInUp 0.8s ease-out 0.4s both',
          }}
        >
          {/* Bouton principal - CV */}
          <Link 
            href="/cv/steve-ulrich-cv.pdf"
            download
            className="group relative inline-flex px-8 py-4 rounded-lg font-bold shadow-lg transition-all duration-300 border-2 
              bg-accent border-accent text-white
              hover:shadow-xl hover:shadow-accent/50 hover:scale-105
              dark:hover:shadow-accent/30
              active:scale-95
            "
          >
            <span className="relative z-10">{dictionary.hero.download_cv}</span>
            {/* Animated background shine */}
            <div className="absolute inset-0 bg-white/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </Link>
          
          {/* Bouton secondaire - Projects */}
          <Link 
            href="#projects" 
            className="group relative inline-flex px-8 py-4 rounded-lg font-bold transition-all duration-300 border-2
              bg-transparent border-accent text-accent
              hover:bg-accent hover:text-white
              hover:shadow-lg hover:shadow-accent/30
              hover:scale-105
              dark:border-accent dark:text-accent
              active:scale-95
            "
          >
            <span className="relative z-10">{dictionary.hero.project_link}</span>
          </Link>
        </div>

        {/* Scroll Indicator - subtle animation */}
        <div 
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 opacity-60 hover:opacity-100 transition-opacity"
          style={{
            animation: 'bounce 2s infinite 0.5s',
          }}
        >
          <span className="text-xs font-medium text-gray-600 dark:text-gray-400">Scroll</span>
          <svg 
            className="w-5 h-5 text-accent" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M19 14l-7 7m0 0l-7-7m7 7V3" 
            />
          </svg>
        </div>
      </div>

      {/* Keyframe animations */}
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% {
            transform: translateY(0);
          }
          40% {
            transform: translateY(-10px);
          }
          60% {
            transform: translateY(-5px);
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
