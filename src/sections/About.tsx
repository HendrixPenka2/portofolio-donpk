// src/sections/About.tsx
"use client";

import { useEffect, useState } from 'react';
import { en } from '@/dictionaries/en';

interface SectionProps {
  dictionary: typeof en;
}

const specializations = [
  { icon: "⚙️", title: "Backend Architecture", desc: "Robust APIs with Python, Spring Boot, Django" },
  { icon: "🤖", title: "AI & ML", desc: "NLP, CNN, Multi-Agent Systems, Language Models" },
  { icon: "🛡️", title: "Security & Systems", desc: "Cybersecurity, System Administration, Network" },
  { icon: "💾", title: "Databases", desc: "PostgreSQL, MySQL, Data Design & Optimization" },
];

const About = ({ dictionary }: SectionProps) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Correction du bug d'hydratation
  if (!mounted) return null;

  return (
    <section id="about" className="py-20 md:py-32 relative">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-r from-accent/5 to-transparent dark:from-accent/10 -z-10 rounded-3xl" />
      
      <div className="container mx-auto px-6">
        
        {/* Section Title & Description */}
        <div className="mb-16 max-w-3xl animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-light-text dark:text-dark-text">
            {dictionary.sectionTitles.about}
          </h2>
          <div className="space-y-4 text-light-text/70 dark:text-dark-text/70 leading-relaxed text-lg">
            <p>
              {dictionary.about.paragraph1}
            </p>
            <p>
              {dictionary.about.paragraph2}
            </p>
          </div>
        </div>

        {/* Specializations Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {specializations.map((spec, index) => (
            <div
              key={index}
              className="
                group relative p-6 rounded-xl 
                bg-light-secondary dark:bg-dark-secondary
                border border-light-border dark:border-dark-border
                transition-all duration-300 hover:border-accent hover:shadow-lg
                animate-slide-up
              "
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {spec.icon}
              </div>
              
              {/* Title */}
              <h3 className="text-lg font-bold text-light-text dark:text-dark-text mb-2">
                {spec.title}
              </h3>
              
              {/* Description */}
              <p className="text-sm text-light-text/60 dark:text-dark-text/60">
                {spec.desc}
              </p>

              {/* Gradient overlay on hover */}
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-accent/0 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
