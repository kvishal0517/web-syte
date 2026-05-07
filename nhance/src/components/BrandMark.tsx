import React from 'react';
import { cn } from '@/lib/utils';

interface BrandMarkProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const sizeMap = {
  sm: { tile: 'w-8 h-8', font: 'text-lg', dot: 'w-1 h-1' },
  md: { tile: 'w-10 h-10', font: 'text-xl', dot: 'w-1.5 h-1.5' },
  lg: { tile: 'w-12 h-12', font: 'text-2xl', dot: 'w-2 h-2' },
  xl: { tile: 'w-16 h-16', font: 'text-3xl', dot: 'w-2.5 h-2.5' },
};

export const BrandMark: React.FC<BrandMarkProps> = ({ size = 'md', className }) => {
  const { tile, font, dot } = sizeMap[size];

  return (
    <div className={cn('inline-flex items-center gap-2', className)}>
      <span
        className={cn(
          'relative inline-flex items-center justify-center rounded-2xl shadow-lg text-white',
          tile
        )}
        style={{
          background:
            'conic-gradient(from 200deg at 60% 40%, #1A73E8, #A855F7, #EA4335, #F9AB00, #34A853, #1A73E8)',
        }}
      >
        <span className={cn('font-display italic font-extrabold leading-none', font)}>n</span>
        <div
          className={cn(
            'absolute bottom-1 right-1 rounded-full bg-white',
            dot
          )}
        />
      </span>
      <span className={cn('font-bold text-foreground', font)}>Hänce</span>
    </div>
  );
};

export const BrandWord: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <span className={cn('inline-flex', className)}>
      <span
        className="font-display italic font-extrabold leading-none"
        style={{
          background: 'linear-gradient(120deg, #1A73E8, #A855F7 40%, #EA4335 80%, #F9AB00)',
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          color: 'transparent',
          letterSpacing: '-0.03em',
        }}
      >
        n
      </span>
      <span className="text-foreground">Hänce</span>
    </span>
  );
};