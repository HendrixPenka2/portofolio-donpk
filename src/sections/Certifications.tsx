// src/sections/Certifications.tsx — HENDRIX PENKA
"use client";

import { motion } from 'framer-motion';
import { useLanguage } from '@/hooks/useLanguage';
import { Award, ExternalLink, Calendar } from 'lucide-react';

interface Certification {
  id: string;
  platform: string;
  year: string;
  pdfUrl?: string;
}

const certifications: Certification[] = [
  {
    id: 'java-epfl',
    platform: 'EPFL - Coursera',
    year: '2024',
    pdfUrl: '/certifs/java-programming-certification.pdf',
  },
];

const certificationTranslations = {
  fr: {
    title: 'Certifications',
    subtitle: 'Mes certifications professionnelles',
    viewCertificate: 'Voir le certificat',
    certifications: {
      'java-epfl': {
        title: 'Java Programming',
        description: 'Certification en programmation Java couvrant les concepts fondamentaux et avances du langage, la programmation orientee objet et les bonnes pratiques de developpement.',
      },
    },
  },
  en: {
    title: 'Certifications',
    subtitle: 'My professional certifications',
    viewCertificate: 'View certificate',
    certifications: {
      'java-epfl': {
        title: 'Java Programming',
        description: 'Java programming certification covering fundamental and advanced language concepts, object-oriented programming, and development best practices.',
      },
    },
  },
};

export default function Certifications() {
  const { locale } = useLanguage();
  const t = locale === 'fr' ? certificationTranslations.fr : certificationTranslations.en;

  return (
    <section id="certifications" className="section-padding bg-light-secondary dark:bg-dark-secondary">
      <div className="container mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-sm font-bold uppercase tracking-widest text-accent mb-3">
            {t.title}
          </h2>
          <p className="text-3xl md:text-4xl font-bold text-balance">
            {t.subtitle}
          </p>
        </motion.div>

        {/* Certifications Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certifications.map((cert, index) => {
            const certData = t.certifications[cert.id as keyof typeof t.certifications];
            return (
              <motion.div
                key={cert.id}
                className="glass-card-hover rounded-2xl overflow-hidden group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                {/* Image Placeholder */}
                <div className="aspect-video bg-gradient-to-br from-accent/20 to-secondary/20 relative flex items-center justify-center">
                  <Award className="w-16 h-16 text-accent/50" />
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-lg font-bold mb-2 group-hover:text-accent transition-colors">
                    {certData.title}
                  </h3>

                  <p className="text-sm text-accent font-medium mb-3">
                    {cert.platform}
                  </p>

                  <p className="text-sm text-light-muted dark:text-dark-muted mb-4 line-clamp-3">
                    {certData.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-sm text-light-muted dark:text-dark-muted">
                      <Calendar className="w-4 h-4 text-accent" />
                      {cert.year}
                    </span>

                    {cert.pdfUrl && (
                      <a
                        href={cert.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm text-accent hover:underline"
                      >
                        {t.viewCertificate}
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
