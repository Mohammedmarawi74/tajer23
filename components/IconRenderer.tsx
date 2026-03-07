
import React from 'react';
import { Brain, Zap, TrendingUp, Sparkles, Target, Shield, Layout } from 'lucide-react';

const icons = {
  Brain, Zap, TrendingUp, Sparkles, Target, Shield, Layout
};

export const IconRenderer: React.FC<{ name: string; className?: string }> = ({ name, className }) => {
  const IconComponent = (icons as any)[name] || Brain;
  return <IconComponent className={className} />;
};
