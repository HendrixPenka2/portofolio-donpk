// src/sections/Skills.tsx - STEVE ULRICH
"use client";

import { useEffect, useState } from 'react';
import SkillTag from "@/components/ui/SkillTag";
import { skillsData } from "@/data";
import { en } from '@/dictionaries/en';

const Skills = ({ dictionary }: { dictionary: typeof en }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const categories = [
    { key: 'backend',       data: skillsData.backend },
    { key: 'frontend',      data: skillsData.frontend },
    { key: 'ai_data',       data: skillsData.ai_data },
    { key: 'databases',     data: skillsData.databases },
    { key: 'tools_methods', data: skillsData.tools_methods },
  ].filter(cat => cat.data && cat.data.length > 0);

  return (
    <section id="skills" className="py-24 bg-light-secondary dark:bg-dark-secondary/50 transition-colors duration-300">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto mb-16 text-center">
          <h2 
            className="text-4xl md:text-5xl font-bold text-light-text dark:text-dark-text mb-4"
            style={{
              animation: 'fadeInUp 0.8s ease-out',
            }}
          >
            {dictionary.sectionTitles.skills}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Technologies et outils que je maîtrise
          </p>
          <div className="flex gap-2 justify-center mt-4">
            <div className="h-1 w-12 bg-gradient-to-r from-accent to-transparent rounded-full"></div>
            <div className="h-1 w-12 bg-gradient-to-r from-accent/50 to-transparent rounded-full"></div>
          </div>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {categories.map((cat, catIdx) => (
            <div 
              key={cat.key} 
              className="flex flex-col"
              style={{
                animation: `fadeInUp 0.8s ease-out ${0.1 * (catIdx + 1)}s both`,
              }}
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-6">
                <div className="relative">
                  <div className="absolute inset-0 bg-accent/20 rounded-full blur-md"></div>
                  <div className="relative w-1.5 h-8 bg-gradient-to-b from-accent to-accent/30 rounded-full"></div>
                </div>
                <h3 className="text-sm font-black text-light-text dark:text-dark-text uppercase tracking-[0.15em]">
                  {dictionary.skills[cat.key as keyof typeof dictionary.skills]}
                </h3>
              </div>

              {/* Skills Tags */}
              <div className="flex flex-wrap gap-2">
                {cat.data.map((skill, skillIdx) => (
                  <div
                    key={skill.name}
                    style={{
                      animation: `fadeInScale 0.6s ease-out ${0.05 * skillIdx}s both`,
                    }}
                  >
                    <SkillTag name={skill.name} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom decoration */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20">
            <span className="text-xs font-mono text-accent tracking-wider">CONSTANTLY LEARNING</span>
            <div className="flex gap-1">
              {[0, 1, 2].map(i => (
                <div
                  key={i}
                  className="w-1.5 h-1.5 rounded-full bg-accent"
                  style={{
                    animation: `pulse 1.5s ease-in-out ${i * 0.2}s infinite`,
                  }}
                ></div>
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

export default Skills;
