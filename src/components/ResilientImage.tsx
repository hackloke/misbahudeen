import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
  imgClassName?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  caption,
  className = '',
  imgClassName = 'w-full h-full object-cover',
  fallbackTitle = 'Misbaudeen Islamiy, Ganmo',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={`flex flex-col ${className}`}>
      <div className="relative flex-1 overflow-hidden bg-[#EBE6DC] border border-[#E5DFD2]">
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className={`${imgClassName} transition-opacity duration-300`}
          />
        ) : (
          <div className="w-full h-full min-h-[260px] flex flex-col items-center justify-center p-8 text-center bg-[#F1EDE4]">
            <svg
              width="48"
              height="48"
              viewBox="0 0 48 48"
              fill="none"
              aria-hidden="true"
              className="text-[#14532D] mb-4"
            >
              <path
                d="M24 4L29.5 13.5L40.5 13.5L35 23L40.5 32.5L29.5 32.5L24 42L18.5 32.5L7.5 32.5L13 23L7.5 13.5L18.5 13.5L24 4Z"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <circle cx="24" cy="23" r="5" stroke="currentColor" strokeWidth="1.5" />
            </svg>
            <p className="font-editorial text-xl text-[#1A1815]">{fallbackTitle}</p>
            <p className="text-xs text-[#57524A] mt-1">{alt}</p>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="mt-2.5 text-xs font-editorial italic text-[#57524A]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
