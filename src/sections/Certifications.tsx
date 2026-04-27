// src/sections/Certifications.tsx - STEVE ULRICH
"use client";

import { en } from '@/dictionaries/en';
import { certificationsData } from '@/data';
import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from 'react';

const Certifications = ({ dictionary }: { dictionary: typeof en }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  if (!mounted) return null;

  return (
    <section id="certifications" className="py-24 bg-light-secondary dark:bg-dark-secondary/50 transition-colors duration-300">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto mb-16 text-center">
          <h2 
            className="text-4xl md:text-5xl font-bold text-light-text dark:text-dark-text mb-4"
            style={{
              animation: 'fadeInUp 0.8s ease-out',
            }}
          >
            {dictionary.sectionTitles.certifications}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Certifications et reconnaissances professionnelles
          </p>
          <div className="flex gap-2 justify-center mt-4">
            <div className="h-1 w-12 bg-gradient-to-r from-accent to-transparent rounded-full"></div>
            <div className="h-1 w-12 bg-gradient-to-r from-accent/50 to-transparent rounded-full"></div>
          </div>
        </div>

        {/* Certifications Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {certificationsData.map((cert, idx) => {
            const certText = dictionary.certifications[cert.id as keyof typeof dictionary.certifications];
            return (
              <Link 
                key={cert.id} 
                href={cert.pdfUrl || '#'} 
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
                style={{
                  animation: `fadeInScale 0.6s ease-out ${0.1 * (idx + 1)}s both`,
                }}
              >
                <div className="relative bg-light-background dark:bg-dark-background rounded-xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 overflow-hidden border-2 border-transparent hover:border-accent/30">
                  {/* Certificate Badge */}
                  <div className="absolute top-3 right-3 z-10 bg-accent/90 text-white text-xs font-bold px-3 py-1 rounded-full backdrop-blur">
                    PDF
                  </div>

                  {/* Image Container */}
                  <div className="relative h-48 w-full overflow-hidden bg-gradient-to-br from-accent/10 to-transparent">
                    <Image
                      src={cert.imageUrl}
                      alt={`Certificat: ${certText.title}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover object-center group-hover:scale-110 transition-transform duration-500"
                    />
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  
                  {/* Content Container */}
                  <div className="p-6">
                    <h3 className="font-bold text-light-text dark:text-dark-text mb-2 group-hover:text-accent transition-colors text-lg">
                      {certText.title}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                      {certText.institution}
                    </p>
                    
                    {/* Download indicator */}
                    <div className="flex items-center gap-2 text-xs text-accent font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                      </svg>
                      <span>Download</span>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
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
        @keyframes fadeInScale {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </section>
  );
};

export default Certifications;
