import { useState } from 'react';
import { cn } from '../lib/utils';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  className,
  fallbackTitle,
  loading = 'lazy',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          'flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#161616] via-[#101010] to-[#080808] p-6 text-center',
          className
        )}
      >
        <div className="mb-3 h-10 w-10 rounded-full border border-white/15 bg-[#151515] flex items-center justify-center">
          <span className="font-display text-sm font-bold text-[#B6FF4A]">R.</span>
        </div>
        <p className="font-display text-sm font-semibold text-white/90">
          {fallbackTitle || alt}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
