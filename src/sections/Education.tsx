// src/sections/Education.tsx
"use client";

import { useEffect, useState } from 'react';
import { educationData } from "@/data";
import { en } from '@/dictionaries/en';

const Education = ({ dictionary }: { dictionary: typeof en }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  if (!mounted) return null;

  return (
    <section id="education" className="py-20 md:py-32 relative">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-accent/5 via-transparent to-transparent -z-10" />

      <div className="container mx-auto px-6">
        <div className="mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center text-light-text dark:text-dark-text">
            {dictionary.sectionTitles.education}
          </h2>
          <p className="text-center text-light-text/60 dark:text-dark-text/60">
            Academic journey and qualifications
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="max-w-3xl mx-auto">
          {/* Timeline line (visible on md+) */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-accent to-accent/20" style={{ top: '200px' }} />

          <div className="space-y-8">
            {educationData.map((edu, index) => {
              const eduText = dictionary.education[edu.id as keyof typeof dictionary.education];
              const isEven = index % 2 === 0;

              return (
                <div
                  key={edu.id}
                  className={`
                    group flex flex-col md:flex-row items-start md:items-center gap-8
                    ${isEven ? 'md:flex-row-reverse' : ''}
                    animate-slide-up
                  `}
                  style={{ animationDelay: `${index * 0.15}s` }}
                >
                  {/* Content */}
                  <div className="w-full md:w-1/2">
                    <div
                      className="
                        p-6 rounded-xl
                        bg-light-secondary dark:bg-dark-secondary
                        border border-light-border dark:border-dark-border
                        transition-all duration-300
                        hover:border-accent hover:shadow-lg hover:-translate-y-1
                      "
                    >
                      {/* Status Badge */}
                      <div className="inline-flex items-center gap-2 mb-3">
                        <span className="inline-block w-2 h-2 bg-accent rounded-full" />
                        <p className="text-xs font-semibold text-accent uppercase tracking-widest">
                          {eduText.status}
                        </p>
                      </div>

                      {/* Degree */}
                      <h3 className="text-lg font-bold text-light-text dark:text-dark-text mb-2 group-hover:text-accent transition-colors">
                        {eduText.degree}
                      </h3>

                      {/* Institution */}
                      <h4 className="font-semibold text-light-text/70 dark:text-dark-text/70 mb-3">
                        {eduText.institution}
                      </h4>

                      {/* Details */}
                      {eduText.details && (
                        <p className="text-sm text-light-text/60 dark:text-dark-text/60 italic">
                          {eduText.details}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Timeline dot */}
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

export default Education;
