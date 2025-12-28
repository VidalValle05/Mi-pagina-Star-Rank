'use client';

import { useState } from 'react';
import Image from 'next/image';
import { FaStore } from 'react-icons/fa';

interface RestaurantImageProps {
  imageUrl?: string;
  imageUrls?: string[];
  alt: string;
  className?: string;
  fallbackClassName?: string;
  showLoading?: boolean;
}

export default function RestaurantImage({ 
  imageUrl, 
  imageUrls, 
  alt, 
  className = "w-full h-full object-cover",
  fallbackClassName = "w-full h-full flex items-center justify-center bg-gradient-to-br from-orange-400 to-orange-500",
  showLoading = true
}: RestaurantImageProps) {
  const [hasError, setHasError] = useState(false);

  // Determinar qué imagen usar - priorizar imageUrls sobre imageUrl
  const getImageUrl = (): string | null => {
    // Prioridad 1: primera URL válida de imageUrls (más actualizado)
    if (imageUrls && Array.isArray(imageUrls) && imageUrls.length > 0) {
      for (const url of imageUrls) {
        if (url && typeof url === 'string' && url.trim()) {
          const cleanUrl = url.trim();
          if (cleanUrl.startsWith('http://') || cleanUrl.startsWith('https://')) {
            console.log('🖼️ Usando imageUrls[0]:', cleanUrl);
            return cleanUrl;
          }
        }
      }
    }
    
    // Prioridad 2: imageUrl si es válida (fallback)
    if (imageUrl && typeof imageUrl === 'string' && imageUrl.trim()) {
      const cleanUrl = imageUrl.trim();
      if (cleanUrl.startsWith('http://') || cleanUrl.startsWith('https://')) {
        console.log('🖼️ Usando imageUrl:', cleanUrl);
        return cleanUrl;
      }
    }
    
    console.log('🚫 Sin imagen válida para:', alt);
    return null;
  };

  const finalImageUrl = getImageUrl();

  const handleImageError = () => {
    console.log('❌ Error cargando imagen:', finalImageUrl);
    setHasError(true);
  };

  // Sin imagen válida o error - mostrar placeholder
  if (!finalImageUrl || hasError) {
    return (
      <div className={fallbackClassName}>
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
    <Image
      src={finalImageUrl}
      alt={alt}
      fill
      className={className}
      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      onError={handleImageError}
      priority={false}
      unoptimized={true}
    />
  );
}