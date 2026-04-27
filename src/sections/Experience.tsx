// src/sections/Experience.tsx
"use client";

import { useEffect, useState } from 'react';
import { en } from '@/dictionaries/en';
import { experienceData } from '@/data';

interface SectionProps {
  dictionary: typeof en;
}

const Experience = ({ dictionary }: SectionProps) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Correction du bug d'hydratation
  if (!mounted) return null;

  return (
    <section id="experience" className="py-20 md:py-32 relative">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center text-light-text dark:text-dark-text animate-fade-in">
          {dictionary.sectionTitles.experience}
        </h2>
        
        {/* Timeline */}
        <div className="max-w-4xl mx-auto">
          {/* Vertical line (hidden on mobile, visible on md+) */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-accent to-accent/20" style={{ top: '150px' }} />
          
          <div className="space-y-8">
            {experienceData.map((exp, index) => {
              const expText = dictionary.experience[exp.id as keyof typeof dictionary.experience];
              const isEven = index % 2 === 0;

              return (
                <div
                  key={exp.id}
                  className={`
                    group flex flex-col md:flex-row items-start md:items-center gap-8
                    ${isEven ? 'md:flex-row-reverse' : ''}
                    animate-slide-up
                  `}
                  style={{ animationDelay: `${index * 0.15}s` }}
                >
                  {/* Content - takes full width on mobile, half on desktop */}
                  <div className="w-full md:w-1/2">
                    <div
                      className="
                        p-6 rounded-lg
                        bg-light-secondary dark:bg-dark-secondary
                        border border-light-border dark:border-dark-border
                        transition-all duration-300
                        hover:border-accent hover:shadow-lg
                        hover:-translate-y-1
                      "
                    >
                      {/* Period Badge */}
                      <div className="inline-flex items-center gap-2 mb-3">
                        <span className="inline-block w-2 h-2 bg-accent rounded-full" />
                        <p className="text-sm font-mono text-accent font-semibold">
                          {exp.period}
                        </p>
                      </div>

                      {/* Title */}
                      <h3 className="text-xl font-bold text-light-text dark:text-dark-text mb-2 group-hover:text-accent transition-colors">
                        {expText.title}
                      </h3>

                      {/* Company */}
                      <h4 className="font-semibold text-light-text/70 dark:text-dark-text/70 mb-3">
                        {expText.company}
                      </h4>

                      {/* Description */}
                      <p className="text-light-text/60 dark:text-dark-text/60 leading-relaxed text-sm">
                        {expText.description}
                      </p>
                    </div>
                  </div>

                  {/* Timeline dot (hidden on mobile) */}
                  <div className="hidden md:flex items-center justify-center">
                    <div className="w-5 h-5 bg-accent rounded-full border-4 border-light-background dark:border-dark-background ring-2 ring-accent/20 relative z-10 group-hover:scale-125 transition-transform" />
                  </div>

                  {/* Spacer */}
                  <div className="hidden md:block md:w-1/2" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
