import { useState } from 'react';

interface LuxuryImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function LuxuryImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle = 'LUSTRE HAIR SPA',
  loading = 'lazy',
}: LuxuryImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#18271F] via-[#203329] to-[#111C16] p-6 text-center text-[#F2EDE4]"
      >
        <svg
          width="36"
          height="36"
          viewBox="0 0 40 40"
          fill="none"
          aria-hidden="true"
          className="mb-3 text-[#C6A477]"
        >
          <path
            d="M20 4C20 13 13 19 6 20C13 21 20 27 20 36C20 27 27 21 34 20C27 19 20 13 20 4Z"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <circle cx="20" cy="20" r="16" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.4" />
        </svg>
        <span className="font-serif text-lg tracking-[0.14em] text-[#C6A477]">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
