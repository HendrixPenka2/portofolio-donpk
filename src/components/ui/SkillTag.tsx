// src/components/ui/SkillTag.tsx
"use client";

import { useState } from 'react';

interface SkillTagProps {
  name: string;
  index?: number;
}

const SkillTag = ({ name, index = 0 }: SkillTagProps) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="
        relative px-4 py-2 rounded-full text-sm font-medium
        bg-accent/15 dark:bg-accent/20
        border border-accent/40 dark:border-accent/50
        text-accent dark:text-accent
        transition-all duration-300
        hover:border-accent hover:bg-accent/25 hover:shadow-lg hover:shadow-accent/20
        hover:scale-105
        cursor-pointer
        animate-fade-in
      "
      style={{ animationDelay: `${index * 0.05}s` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Content */}
      <span className="relative z-10 font-semibold">{name}</span>

      {/* Animated background on hover */}
      {isHovered && (
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-accent/10 to-accent/20 opacity-50 -z-1" />
      )}
    </div>
  );
};

export default SkillTag;
