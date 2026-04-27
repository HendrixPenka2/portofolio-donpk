// src/sections/Education.tsx - STEVE ULRICH
"use client";

import { useEffect, useState } from 'react';
import { educationData } from "@/data";
import { en } from '@/dictionaries/en';

const Education = ({ dictionary }: { dictionary: typeof en }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  if (!mounted) return null;

  return (
    <section id="education" className="py-24 bg-white dark:bg-dark-background transition-colors duration-300">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto mb-16 text-center">
          <h2 
            className="text-4xl md:text-5xl font-bold text-light-text dark:text-dark-text mb-4"
            style={{
              animation: 'fadeInUp 0.8s ease-out',
            }}
          >
            {dictionary.sectionTitles.education}
          </h2>
          <div className="flex gap-2 justify-center mt-4">
            <div className="h-1 w-12 bg-gradient-to-r from-accent to-transparent rounded-full"></div>
            <div className="h-1 w-12 bg-gradient-to-r from-accent/50 to-transparent rounded-full"></div>
          </div>
        </div>

        {/* Timeline */}
        <div className="relative max-w-3xl mx-auto">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent via-accent/50 to-transparent md:transform md:-translate-x-1/2"></div>

          {/* Education Items */}
          <div className="space-y-12">
            {educationData.map((edu, idx) => {
              const eduText = dictionary.education[edu.id as keyof typeof dictionary.education];

              return (
                <div
                  key={edu.id}
                  className="relative pl-8 md:pl-0"
                  style={{
                    animation: `fadeInUp 0.8s ease-out ${0.1 * (idx + 1)}s both`,
                  }}
                >
                  {/* Desktop layout */}
                  <div className={`md:flex gap-12 items-start ${idx % 2 === 0 ? '' : 'flex-row-reverse'}`}>
                    {/* Timeline dot - desktop only */}
                    <div className="hidden md:flex md:w-1/2 justify-center relative pt-2">
                      <div className="relative z-10 w-6 h-6 rounded-full bg-white dark:bg-dark-background border-4 border-accent shadow-lg">
                        <div className="absolute inset-0 animate-pulse bg-accent/20 rounded-full"></div>
                      </div>
                    </div>

                    {/* Mobile timeline dot */}
                    <div className="md:hidden absolute w-4 h-4 bg-accent rounded-full -left-2 mt-1.5 border-4 border-white dark:border-dark-background"></div>

                    {/* Content */}
                    <div className={`md:w-1/2 ${idx % 2 === 0 ? 'md:text-right' : ''}`}>
                      <div className="p-6 rounded-xl border-2 border-accent/20 bg-light-secondary dark:bg-dark-secondary/50 hover:border-accent/50 hover:shadow-lg transition-all duration-300 group">
                        {/* Status badge */}
                        <div className="inline-block mb-3">
                          <span className="text-xs font-mono font-bold text-accent tracking-wider uppercase bg-accent/10 px-3 py-1 rounded-full">
                            {eduText.status}
                          </span>
                        </div>

                        {/* Degree */}
                        <h3 className="text-xl font-bold text-light-text dark:text-dark-text mb-2 group-hover:text-accent transition-colors">
                          {eduText.degree}
                        </h3>

                        {/* Institution */}
                        <div className="flex items-center gap-2 mb-3">
                          <div className="w-2 h-2 rounded-full bg-accent"></div>
                          <span className="font-semibold text-accent text-sm">
                            {eduText.institution}
                          </span>
                        </div>

                        {/* Details */}
                        {eduText.details && (
                          <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                            {eduText.details}
                          </p>
                        )}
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

export default Education;
