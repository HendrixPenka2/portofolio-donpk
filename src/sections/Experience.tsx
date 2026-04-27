// src/sections/Experience.tsx - STEVE ULRICH
"use client";

import { useEffect, useState } from 'react';
import { en } from '@/dictionaries/en';
import { experienceData } from '@/data';

interface SectionProps {
  dictionary: typeof en;
}

const Experience = ({ dictionary }: SectionProps) => {
  const [mounted, setMounted] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <section id="experience" className="py-24 bg-white dark:bg-dark-background transition-colors duration-300">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto mb-16">
          <h2 
            className="text-4xl md:text-5xl font-bold text-light-text dark:text-dark-text mb-4"
            style={{
              animation: 'fadeInUp 0.8s ease-out',
            }}
          >
            {dictionary.sectionTitles.experience}
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-accent to-accent/30 rounded-full"></div>
        </div>

        {/* Timeline */}
        <div className="max-w-4xl mx-auto relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent via-accent/50 to-transparent md:transform md:-translate-x-1/2"></div>

          {/* Timeline items */}
          <div className="space-y-12">
            {experienceData.map((exp, idx) => {
              const expText = dictionary.experience[exp.id as keyof typeof dictionary.experience];
              const isLeft = idx % 2 === 0;

              return (
                <div 
                  key={exp.id} 
                  className="relative"
                  style={{
                    animation: `fadeInUp 0.8s ease-out ${0.1 * (idx + 1)}s both`,
                  }}
                >
                  {/* Desktop layout with alternating sides */}
                  <div className={`md:flex gap-12 items-start ${isLeft ? '' : 'flex-row-reverse'}`}>
                    {/* Timeline dot - desktop only */}
                    <div className="hidden md:flex md:w-1/2 justify-center relative pt-2">
                      <button
                        onClick={() => setActiveIndex(activeIndex === idx ? null : idx)}
                        className="relative z-10 w-8 h-8 rounded-full bg-white dark:bg-dark-secondary border-4 border-accent shadow-lg hover:scale-110 transition-transform"
                      >
                        <div className="absolute inset-0 animate-pulse bg-accent/20 rounded-full"></div>
                      </button>
                    </div>

                    {/* Content */}
                    <div 
                      className={`md:w-1/2 pl-8 md:pl-0 ${isLeft ? 'md:text-right' : ''}`}
                      onClick={() => setActiveIndex(activeIndex === idx ? null : idx)}
                    >
                      <div className={`p-6 rounded-xl border-2 border-accent/20 bg-light-secondary dark:bg-dark-secondary/50 hover:border-accent/50 transition-all duration-300 cursor-pointer group ${
                        activeIndex === idx ? 'border-accent/50 bg-accent/5 shadow-lg' : ''
                      }`}>
                        {/* Date badge */}
                        <div className="inline-block mb-3">
                          <span className="text-xs font-mono font-bold text-accent tracking-wider uppercase bg-accent/10 px-3 py-1 rounded-full">
                            {exp.period}
                          </span>
                        </div>

                        {/* Title */}
                        <h3 className="text-xl font-bold text-light-text dark:text-dark-text mb-2 group-hover:text-accent transition-colors">
                          {expText.title}
                        </h3>

                        {/* Company */}
                        <div className="flex items-center gap-2 mb-4">
                          <div className="w-2 h-2 rounded-full bg-accent"></div>
                          <span className="font-semibold text-accent text-sm">
                            {expText.company}
                          </span>
                        </div>

                        {/* Description */}
                        <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-0">
                          {expText.description}
                        </p>

                        {/* Expand indicator */}
                        <div className="mt-3 flex items-center gap-2 text-xs text-accent font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                          <span>{activeIndex === idx ? 'Less details' : 'More details'}</span>
                          <svg 
                            className={`w-3 h-3 transition-transform ${activeIndex === idx ? 'rotate-180' : ''}`}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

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
      `}</style>
    </section>
  );
};

export default Experience;
