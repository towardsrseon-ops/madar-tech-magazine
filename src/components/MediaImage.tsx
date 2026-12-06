import React, { useEffect, useState } from 'react';
import { ShieldAlert } from 'lucide-react';

interface MediaImageProps {
  src: string;
  alt: string;
  className?: string;
}

export const MediaImage: React.FC<MediaImageProps> = ({ src, alt, className = '' }) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#161B26] to-[#232A38] text-white/80 p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <ShieldAlert className="w-8 h-8 text-[#C8102E] mb-2" />
        <span className="text-xs font-medium line-clamp-2 max-w-[90%]">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
