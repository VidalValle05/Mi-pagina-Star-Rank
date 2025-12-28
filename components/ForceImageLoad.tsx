'use client';

import { useState, useEffect } from 'react';
import { FaStore } from 'react-icons/fa';

interface ForceImageLoadProps {
  imageUrl?: string;
  imageUrls?: string[];
  alt: string;
  className?: string;
}

export default function ForceImageLoad({ 
  imageUrl, 
  imageUrls, 
  alt, 
  className = "w-full h-full object-cover"
}: ForceImageLoadProps) {
  const [currentImageUrl, setCurrentImageUrl] = useState<string | null>(null);
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    console.log(`🔍 ForceImageLoad - Procesando: ${alt}`);
    console.log(`   imageUrl: ${imageUrl}`);
    console.log(`   imageUrls: ${JSON.stringify(imageUrls)}`);
    
    // Determinar la URL a usar
    let urlToUse: string | null = null;
    
    // Prioridad 1: imageUrls
    if (imageUrls && Array.isArray(imageUrls) && imageUrls.length > 0) {
      for (const url of imageUrls) {
        if (url && typeof url === 'string' && url.trim() && url.startsWith('http')) {
          urlToUse = url.trim();
          console.log(`   ✅ Seleccionada de imageUrls: ${urlToUse}`);
          break;
        }
      }
    }
    
    // Prioridad 2: imageUrl
    if (!urlToUse && imageUrl && imageUrl.trim() && imageUrl.startsWith('http')) {
      urlToUse = imageUrl.trim();
      console.log(`   ✅ Seleccionada imageUrl: ${urlToUse}`);
    }
    
    if (!urlToUse) {
      console.log(`   ❌ Sin URL válida para: ${alt}`);
      setCurrentImageUrl(null);
      return;
    }
    
    setCurrentImageUrl(urlToUse);
    setImageError(false);
    setImageLoaded(false);
    
    // Precargar la imagen para verificar que funciona
    const img = new Image();
    img.onload = () => {
      console.log(`   ✅ Imagen precargada exitosamente: ${urlToUse}`);
      setImageLoaded(true);
    };
    img.onerror = () => {
      console.log(`   ❌ Error precargando imagen: ${urlToUse}`);
      setImageError(true);
    };
    img.src = urlToUse;
    
  }, [imageUrl, imageUrls, alt]);

  // Sin imagen válida o error - mostrar placeholder
  if (!currentImageUrl || imageError) {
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
    <div className="relative w-full h-full">
      {/* Imagen principal */}
      <img
        src={currentImageUrl}
        alt={alt}
        className={className}
        onLoad={() => {
          console.log(`✅ Imagen renderizada exitosamente: ${alt} - ${currentImageUrl}`);
          setImageLoaded(true);
        }}
        onError={(e) => {
          console.log(`❌ Error renderizando imagen: ${alt} - ${currentImageUrl}`);
          console.log('Error event:', e);
          setImageError(true);
        }}
        loading="eager"
        crossOrigin="anonymous"
        referrerPolicy="no-referrer"
      />
      
      {/* Indicador de carga */}
      {!imageLoaded && !imageError && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-200">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500"></div>
        </div>
      )}
    </div>
  );
}