// src/sections/Skills.tsx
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

  // Ordre d'affichage — on filtre les catégories sans compétences
  const categories = [
    { key: 'backend',       data: skillsData.backend },
    { key: 'frontend',      data: skillsData.frontend },
    { key: 'ai_data',       data: skillsData.ai_data },
    { key: 'databases',     data: skillsData.databases },
    { key: 'tools_methods', data: skillsData.tools_methods },
  ].filter(cat => cat.data && cat.data.length > 0);

  return (
    <section id="skills" className="py-20 md:py-32 relative">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-accent/5 via-transparent to-transparent -z-10" />

      <div className="container mx-auto px-6">
        <div className="mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center text-light-text dark:text-dark-text">
            {dictionary.sectionTitles.skills}
          </h2>
          <p className="text-center text-light-text/60 dark:text-dark-text/60 max-w-2xl mx-auto">
            Technologies and tools I've mastered across multiple domains
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {categories.map((cat, catIndex) => (
            <div 
              key={cat.key} 
              className="
                p-6 rounded-xl
                bg-light-secondary dark:bg-dark-secondary
                border border-light-border dark:border-dark-border
                transition-all duration-300 hover:border-accent hover:shadow-lg
                animate-slide-up
              "
              style={{ animationDelay: `${catIndex * 0.1}s` }}
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-light-border dark:border-dark-border">
                <div className="w-3 h-3 bg-accent rounded-full" />
                <h3 className="text-sm font-bold text-light-text dark:text-dark-text uppercase tracking-widest">
                  {dictionary.skills[cat.key as keyof typeof dictionary.skills]}
                </h3>
              </div>

              {/* Skills Grid */}
              <div className="flex flex-wrap gap-2">
                {cat.data.map((skill, skillIndex) => (
                  <SkillTag 
                    key={skill.name} 
                    name={skill.name} 
                    index={skillIndex}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
