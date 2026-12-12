import { useState } from 'react';
import { Utensils } from 'lucide-react';

interface FoodImageProps {
  src: string;
  alt: string;
  className?: string;
  focusClass?: string;
  priority?: boolean;
}

export function FoodImage({
  src,
  alt,
  className = '',
  focusClass = 'object-center',
  priority = false,
}: FoodImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#F4EDE2] to-[#E8DEC9] text-[#57534E] p-6 text-center ${className}`}
      >
        <Utensils className="w-7 h-7 text-[#D94A38]" aria-hidden="true" />
        <span className="text-xs font-medium leading-snug max-w-[180px]">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`w-full h-full object-cover ${focusClass} ${className}`}
    />
  );
}
