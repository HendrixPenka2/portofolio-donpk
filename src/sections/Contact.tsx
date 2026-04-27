// src/sections/Contact.tsx
"use client";

import { useEffect, useState } from 'react';
import { en } from '@/dictionaries/en';

const Contact = ({ dictionary }: { dictionary: typeof en }) => {
  const [mounted, setMounted] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <section id="contact" className="py-24 md:py-32 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 max-w-2xl">
        <div className="text-center animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-light-text dark:text-dark-text">
            {dictionary.sectionTitles.contact}
          </h2>
          
          <p className="text-lg text-light-text/70 dark:text-dark-text/70 leading-relaxed mb-12">
            {dictionary.contact.invitation}
          </p>

          {/* Email button with enhanced styling */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <a 
              href={`mailto:${dictionary.contact.email}`}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="
                relative inline-flex px-10 py-4 
                bg-accent text-white font-bold text-lg 
                rounded-lg shadow-lg shadow-accent/30
                transition-all duration-300 
                hover:shadow-accent/50 hover:scale-105
                active:scale-95
                group
              "
            >
              <span className="relative z-10">{dictionary.contact.button}</span>
              <div className="absolute inset-0 rounded-lg bg-accent-light opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>

            {/* Email display */}
            <div className="flex items-center gap-2 px-6 py-4 rounded-lg bg-light-secondary dark:bg-dark-secondary border border-light-border dark:border-dark-border">
              <span className="text-2xl">✉️</span>
              <a 
                href={`mailto:${dictionary.contact.email}`}
                className="text-accent font-semibold hover:underline"
              >
                {dictionary.contact.email}
              </a>
            </div>
          </div>

          {/* Social/Links placeholder */}
          <div className="mt-12 pt-12 border-t border-light-border dark:border-dark-border animate-slide-up" style={{ animationDelay: '0.4s' }}>
            <p className="text-sm text-light-text/60 dark:text-dark-text/60 mb-4">
              Always open to discussing AI, backend systems, and new opportunities
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
