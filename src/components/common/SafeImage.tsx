import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface SafeImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  priority?: boolean;
}

export function SafeImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
  priority = false,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className="w-full h-full bg-[#0B3B2E] flex flex-col items-center justify-center p-6 text-center text-[#FAF8F3]/85 border border-[#C5A46D]/25"
        role="img"
        aria-label={alt}
      >
        <BookOpen className="h-7 w-7 text-[#C5A46D] mb-2" strokeWidth={1.5} />
        {fallbackTitle && (
          <span className="text-xs max-w-[20ch] leading-relaxed text-[#FAF8F3]/80">
            {fallbackTitle}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
