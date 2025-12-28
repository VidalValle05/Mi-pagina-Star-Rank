'use client';

import { useState } from 'react';
import { FaStore } from 'react-icons/fa';

interface SimpleRestaurantImageProps {
  imageUrl?: string;
  imageUrls?: string[];
  alt: string;
  className?: string;
}

export default function SimpleRestaurantImage({ 
  imageUrl, 
  imageUrls, 
  alt, 
  className = "w-full h-full object-cover"
}: SimpleRestaurantImageProps) {
  const [hasError, setHasError] = useState(false);

  // Determinar qué imagen usar - priorizar imageUrls sobre imageUrl
  const getImageUrl = (): string | null => {
    // Prioridad 1: primera URL válida de imageUrls (más actualizado)
    if (imageUrls && Array.isArray(imageUrls) && imageUrls.length > 0) {
      for (const url of imageUrls) {
        if (url && typeof url === 'string' && url.trim()) {
          const cleanUrl = url.trim();
          if (cleanUrl.startsWith('http://') || cleanUrl.startsWith('https://')) {
            return cleanUrl;
          }
        }
      }
    }
    
    // Prioridad 2: imageUrl (fallback)
    if (imageUrl && typeof imageUrl === 'string' && imageUrl.trim()) {
      const cleanUrl = imageUrl.trim();
      if (cleanUrl.startsWith('http://') || cleanUrl.startsWith('https://')) {
        return cleanUrl;
      }
    }
    
    return null;
  };

  const finalImageUrl = getImageUrl();

  // Sin imagen válida o error - mostrar placeholder
  if (!finalImageUrl || hasError) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-orange-400 to-orange-500">
        <div className="text-center">
          <FaStore className="text-white text-3xl mb-2 mx-auto" />
          <span className="text-white text-xl font-bold">
            {alt.charAt(0).toUpperCase()}
          </span>
        </div>
      </div>
    );
  }

  return (
    <img
      src={finalImageUrl}
      alt={alt}
      className={className}
      onError={() => setHasError(true)}
      loading="lazy"
    />
  );
}