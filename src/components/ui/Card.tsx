import React from 'react';
import { cn } from '@/utils/cn';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hoverable?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className,
  hoverable = true,
}) => {
  const baseStyles = 'bg-white/[0.02] border border-white/10 rounded-2xl p-8 backdrop-blur-[10px]';
  const hoverStyles = hoverable 
    ? 'hover:bg-white/[0.05] hover:border-white/20 hover:-translate-y-1 transition-all duration-300 ease-out'
    : '';

  return (
    <div className={cn(baseStyles, hoverStyles, className)}>
      {children}
    </div>
  );
};

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  className?: string;
}

export const FeatureCard: React.FC<FeatureCardProps> = ({
  icon,
  title,
  description,
  className,
}) => {
  return (
    <Card className={className}>
      <div className="flex flex-col gap-4">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-500 via-orange-500 to-green-500 flex items-center justify-center text-white">
          {icon}
        </div>
        <div>
          <h3 className="text-white text-2xl font-bold mb-3">{title}</h3>
          <p className="text-zinc-400 text-base leading-relaxed">{description}</p>
        </div>
      </div>
    </Card>
  );
};