// src/sections/About.tsx - STEVE ULRICH
"use client";

import { useEffect, useState } from 'react';
import { en } from '@/dictionaries/en';
import Image from 'next/image';

interface SectionProps {
  dictionary: typeof en;
}

const About = ({ dictionary }: SectionProps) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <section id="about" className="py-24 bg-light-secondary dark:bg-dark-secondary/50 transition-colors duration-300">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 lg:gap-20 items-center">
          
          {/* Left: Content with animations */}
          <div className="order-2 md:order-1">
            <div 
              className="mb-6 inline-block"
              style={{
                animation: 'slideInLeft 0.8s ease-out',
              }}
            >
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-8 bg-gradient-to-b from-accent to-accent/30 rounded-full"></div>
                <h2 className="text-4xl md:text-5xl font-bold text-light-text dark:text-dark-text">
                  {dictionary.sectionTitles.about}
                </h2>
              </div>
            </div>

            <div 
              className="space-y-6 text-gray-600 dark:text-gray-300 leading-relaxed"
              style={{
                animation: 'slideInLeft 0.8s ease-out 0.1s both',
              }}
            >
              <p className="text-lg md:text-xl">
                {dictionary.about.paragraph1}
              </p>
              <p className="text-lg md:text-xl">
                {dictionary.about.paragraph2}
              </p>
            </div>

            {/* Stats/Highlights */}
            <div 
              className="mt-12 grid grid-cols-3 gap-6"
              style={{
                animation: 'slideInLeft 0.8s ease-out 0.2s both',
              }}
            >
              <div className="p-4 rounded-lg bg-accent/10 border border-accent/20 hover:border-accent/50 transition-colors">
                <div className="text-2xl font-bold text-accent">2+</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Years Experience</div>
              </div>
              <div className="p-4 rounded-lg bg-accent/10 border border-accent/20 hover:border-accent/50 transition-colors">
                <div className="text-2xl font-bold text-accent">5+</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Projects Done</div>
              </div>
              <div className="p-4 rounded-lg bg-accent/10 border border-accent/20 hover:border-accent/50 transition-colors">
                <div className="text-2xl font-bold text-accent">IA</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Specialist</div>
              </div>
            </div>
          </div>

          {/* Right: Profile Image with animations */}
          <div 
            className="order-1 md:order-2 relative"
            style={{
              animation: 'slideInRight 0.8s ease-out 0.1s both',
            }}
          >
            <div className="relative w-full max-w-md mx-auto">
              {/* Animated background elements */}
              <div className="absolute -inset-6 bg-gradient-to-br from-accent/20 to-accent/5 rounded-3xl blur-2xl opacity-60 animate-pulse"></div>
              <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent rounded-3xl"></div>
              
              {/* Image container */}
              <div className="relative aspect-square overflow-hidden rounded-3xl shadow-2xl border-2 border-accent/20 hover:border-accent/50 transition-colors">
                <Image
                  src="/images/steve-profile.jpg"
                  alt="Steve Ulrich"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover hover:scale-105 transition-transform duration-500"
                  priority
                />
                {/* Overlay gradient on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </section>
  );
};

export default About;
