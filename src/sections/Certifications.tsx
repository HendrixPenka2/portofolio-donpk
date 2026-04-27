// src/sections/Certifications.tsx
import { en } from '@/dictionaries/en';
import { certificationsData } from '@/data';
import { useEffect, useState } from 'react';

const Certifications = ({ dictionary }: { dictionary: typeof en }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  if (!mounted) return null;

  return (
    <section id="certifications" className="py-20 md:py-32 relative">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/5 to-transparent -z-10" />

      <div className="container mx-auto px-6">
        <div className="mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center text-light-text dark:text-dark-text">
            {dictionary.sectionTitles.certifications}
          </h2>
          <p className="text-center text-light-text/60 dark:text-dark-text/60">
            Professional certifications and recognized credentials
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          {certificationsData.map((cert, index) => {
            const certText = dictionary.certifications[cert.id as keyof typeof dictionary.certifications];
            
            return (
              <div
                key={cert.id}
                className="
                  group p-8 rounded-xl
                  bg-light-secondary dark:bg-dark-secondary
                  border border-light-border dark:border-dark-border
                  transition-all duration-300 hover:border-accent hover:shadow-lg
                  animate-slide-up
                "
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                {/* Header with Icon */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-4">
                    {/* Certificate Icon */}
                    <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center group-hover:bg-accent/30 transition-colors">
                      <span className="text-2xl">🎓</span>
                    </div>

                    {/* Title & Institution */}
                    <div>
                      <h3 className="text-lg font-bold text-light-text dark:text-dark-text group-hover:text-accent transition-colors">
                        {certText.title}
                      </h3>
                      <p className="text-sm text-light-text/60 dark:text-dark-text/60">
                        {certText.institution}
                      </p>
                    </div>
                  </div>

                  {/* Status Badge */}
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/20 text-accent text-xs font-semibold">
                    <span className="inline-block w-2 h-2 bg-accent rounded-full animate-pulse" />
                    Disponible
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-light-text/70 dark:text-dark-text/70 mt-4">
                  This certification is available and has been successfully completed.
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
