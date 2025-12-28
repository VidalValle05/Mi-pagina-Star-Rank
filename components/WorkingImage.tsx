'use client';

import { useState } from 'react';
import { FaStore } from 'react-icons/fa';

interface WorkingImageProps {
  imageUrl?: string;
  imageUrls?: string[];
  alt: string;
  className?: string;
}

export default function WorkingImage({ 
  imageUrl, 
  imageUrls, 
  alt, 
  className = "w-full h-full object-cover"
}: WorkingImageProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Función para obtener la mejor URL disponible
  const getBestImageUrl = (): string | null => {
    // Prioridad 1: imageUrls (array más actualizado)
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
    
    // Prioridad 2: imageUrl (string de respaldo)
    if (imageUrl && typeof imageUrl === 'string' && imageUrl.trim()) {
      const cleanUrl = imageUrl.trim();
      if (cleanUrl.startsWith('http://') || cleanUrl.startsWith('https://')) {
        return cleanUrl;
      }
    }
    
    return null;
  };

  const finalUrl = getBestImageUrl();

  // Si no hay URL válida, mostrar placeholder inmediatamente
  if (!finalUrl) {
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

  // Si hay error, mostrar placeholder
  if (hasError) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-400 to-gray-500">
        <div className="text-center">
          <FaStore className="text-white text-3xl mb-2 mx-auto" />
          <span className="text-white text-sm">Error</span>
        </div>
      </div>
    );
  }

  return (
    <>
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-200 z-10">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500"></div>
        </div>
      )}
      <img
        src={finalUrl}
        alt={alt}
        className={className}
        onLoad={() => {
          setIsLoading(false);
          setHasError(false);
        }}
        onError={() => {
          setIsLoading(false);
          setHasError(true);
        }}
        loading="lazy"
        style={{ display: isLoading ? 'none' : 'block' }}
      />
    </>
  );
}