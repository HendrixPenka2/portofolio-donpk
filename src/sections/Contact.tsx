// src/sections/Contact.tsx - STEVE ULRICH
"use client";

import { useEffect, useState } from 'react';
import { en } from '@/dictionaries/en';

const Contact = ({ dictionary }: { dictionary: typeof en }) => {
  const [mounted, setMounted] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleEmailCopy = () => {
    navigator.clipboard.writeText(dictionary.contact.email);
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 2000);
  };

  if (!mounted) return null;

  return (
    <section id="contact" className="relative py-32 bg-white dark:bg-dark-background transition-colors duration-300 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-accent/20 to-transparent rounded-full blur-3xl opacity-30"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-accent/10 to-transparent rounded-full blur-3xl opacity-20"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          {/* Header */}
          <div 
            className="mb-8"
            style={{
              animation: 'fadeInUp 0.8s ease-out',
            }}
          >
            <h2 className="text-5xl md:text-6xl font-bold text-light-text dark:text-dark-text mb-4">
              {dictionary.sectionTitles.contact}
            </h2>
            <div className="flex gap-2 justify-center mt-6">
              <div className="h-1 w-12 bg-gradient-to-r from-accent to-transparent rounded-full"></div>
              <div className="h-1 w-12 bg-gradient-to-r from-accent/50 to-transparent rounded-full"></div>
            </div>
          </div>

          {/* Invitation text */}
          <p 
            className="max-w-2xl mx-auto mb-12 text-xl text-gray-600 dark:text-gray-300 leading-relaxed"
            style={{
              animation: 'fadeInUp 0.8s ease-out 0.1s both',
            }}
          >
            {dictionary.contact.invitation}
          </p>

          {/* Contact methods */}
          <div 
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
            style={{
              animation: 'fadeInUp 0.8s ease-out 0.2s both',
            }}
          >
            {/* Email button with copy feature */}
            <button
              onClick={handleEmailCopy}
              className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-lg font-bold shadow-lg transition-all duration-300 border-2
                bg-accent border-accent text-white
                hover:shadow-xl hover:shadow-accent/50 hover:scale-105
                active:scale-95
              "
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span>{emailCopied ? 'Email copied!' : dictionary.contact.button}</span>
              {emailCopied && (
                <svg className="absolute w-5 h-5 animate-bounce" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              )}
            </button>

            {/* Email link */}
            <a
              href={`mailto:${dictionary.contact.email}`}
              className="inline-block px-8 py-4 rounded-lg font-bold transition-all duration-300 border-2
                bg-transparent border-accent text-accent
                hover:bg-accent hover:text-white
                hover:shadow-lg hover:shadow-accent/30
                hover:scale-105
                active:scale-95
              "
            >
              {dictionary.contact.email}
            </a>
          </div>

          {/* Social links or additional CTAs */}
          <div 
            className="mt-12 pt-12 border-t border-accent/20"
            style={{
              animation: 'fadeInUp 0.8s ease-out 0.3s both',
            }}
          >
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
              Ou visitez mes profils:
            </p>
            <div className="flex justify-center gap-4">
              {[
                { name: 'GitHub', icon: 'github', url: 'https://github.com' },
                { name: 'LinkedIn', icon: 'linkedin', url: 'https://linkedin.com' },
              ].map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-12 h-12 rounded-full border-2 border-accent/30 text-accent hover:border-accent hover:bg-accent/10 transition-all hover:scale-110"
                  aria-label={social.name}
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    {social.icon === 'github' && (
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    )}
                    {social.icon === 'linkedin' && (
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.475-2.236-1.986-2.236-1.081 0-1.722.731-2.004 1.438-.103.249-.129.597-.129.946v5.421h-3.554s.047-8.733 0-9.646h3.554v1.364c.474-.732 1.322-1.778 3.21-1.778 2.343 0 4.1 1.533 4.1 4.829v5.231zM5.337 9.433c-1.144 0-1.915-.758-1.915-1.707 0-.955.771-1.707 1.963-1.707 1.188 0 1.914.752 1.939 1.707 0 .949-.751 1.707-1.987 1.707zm1.581 11.019H3.656V9.808h3.262v10.644zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
                    )}
                  </svg>
                </a>
              ))}
            </div>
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

export default Contact;
