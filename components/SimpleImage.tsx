'use client';

import { useState } from 'react';
import { FaStore } from 'react-icons/fa';

interface SimpleImageProps {
  imageUrl?: string;
  imageUrls?: string[];
  alt: string;
  className?: string;
}

export default function SimpleImage({ 
  imageUrl, 
  imageUrls, 
  alt, 
  className = "w-full h-full object-cover"
}: SimpleImageProps) {
  const [imageError, setImageError] = useState(false);

  // Obtener la primera URL válida disponible
  const getImageUrl = (): string | null => {
    // Prioridad 1: imageUrls (array)
    if (imageUrls && Array.isArray(imageUrls) && imageUrls.length > 0) {
      for (const url of imageUrls) {
        if (url && typeof url === 'string' && url.trim() && url.startsWith('http')) {
          return url.trim();
        }
      }
    }
    
    // Prioridad 2: imageUrl (string)
    if (imageUrl && typeof imageUrl === 'string' && imageUrl.trim() && imageUrl.startsWith('http')) {
      return imageUrl.trim();
    }
    
    return null;
  };

  const finalImageUrl = getImageUrl();

  // Si no hay URL o hay error, mostrar placeholder
  if (!finalImageUrl || imageError) {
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
      onError={() => setImageError(true)}
      loading="lazy"
    />
  );
}