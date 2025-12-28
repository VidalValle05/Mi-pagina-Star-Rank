'use client';

import { useState, useEffect } from 'react';
import { Restaurant } from '@/types';

interface ImageDiagnosticProps {
  restaurant: Restaurant;
}

export default function ImageDiagnostic({ restaurant }: ImageDiagnosticProps) {
  const [imageStatus, setImageStatus] = useState<{[key: string]: 'loading' | 'success' | 'error'}>({});

  const testImage = (url: string, key: string) => {
    setImageStatus(prev => ({ ...prev, [key]: 'loading' }));
    
    const img = new Image();
    img.onload = () => {
      console.log(`✅ Imagen cargada: ${url}`);
      setImageStatus(prev => ({ ...prev, [key]: 'success' }));
    };
    img.onerror = () => {
      console.log(`❌ Error cargando imagen: ${url}`);
      setImageStatus(prev => ({ ...prev, [key]: 'error' }));
    };
    img.src = url;
  };

  useEffect(() => {
    // Test imageUrl
    if (restaurant.imageUrl) {
      testImage(restaurant.imageUrl, 'imageUrl');
    }

    // Test imageUrls
    if (restaurant.imageUrls && restaurant.imageUrls.length > 0) {
      restaurant.imageUrls.forEach((url, index) => {
        if (url) {
          testImage(url, `imageUrls_${index}`);
        }
      });
    }
  }, [restaurant]);

  const getImageUrl = () => {
    // Prioridad 1: primera URL válida de imageUrls
    if (restaurant.imageUrls && Array.isArray(restaurant.imageUrls) && restaurant.imageUrls.length > 0) {
      for (const url of restaurant.imageUrls) {
        if (url && typeof url === 'string' && url.trim() && url.startsWith('http')) {
          return url.trim();
        }
      }
    }
    
    // Prioridad 2: imageUrl
    if (restaurant.imageUrl && restaurant.imageUrl.trim() && restaurant.imageUrl.startsWith('http')) {
      return restaurant.imageUrl.trim();
    }
    
    return null;
  };

  const finalImageUrl = getImageUrl();

  return (
    <div className="border border-gray-300 rounded-lg p-4 mb-4 bg-gray-50">
      <h3 className="font-bold text-lg mb-2">🔍 Diagnóstico: {restaurant.name}</h3>
      
      <div className="text-sm space-y-2">
        <div>
          <strong>ID:</strong> {restaurant.id}
        </div>
        
        <div>
          <strong>imageUrl:</strong> {restaurant.imageUrl || 'VACÍO'}
          {restaurant.imageUrl && (
            <span className={`ml-2 px-2 py-1 rounded text-xs ${
              imageStatus.imageUrl === 'success' ? 'bg-green-100 text-green-800' :
              imageStatus.imageUrl === 'error' ? 'bg-red-100 text-red-800' :
              'bg-yellow-100 text-yellow-800'
            }`}>
              {imageStatus.imageUrl === 'success' ? '✅ OK' :
               imageStatus.imageUrl === 'error' ? '❌ ERROR' : '⏳ Cargando'}
            </span>
          )}
        </div>
        
        <div>
          <strong>imageUrls:</strong> {restaurant.imageUrls ? `Array con ${restaurant.imageUrls.length} elementos` : 'VACÍO'}
          {restaurant.imageUrls && restaurant.imageUrls.map((url, index) => (
            <div key={index} className="ml-4 mt-1">
              <span className="text-xs">{index + 1}. {url}</span>
              {url && (
                <span className={`ml-2 px-2 py-1 rounded text-xs ${
                  imageStatus[`imageUrls_${index}`] === 'success' ? 'bg-green-100 text-green-800' :
                  imageStatus[`imageUrls_${index}`] === 'error' ? 'bg-red-100 text-red-800' :
                  'bg-yellow-100 text-yellow-800'
                }`}>
                  {imageStatus[`imageUrls_${index}`] === 'success' ? '✅ OK' :
                   imageStatus[`imageUrls_${index}`] === 'error' ? '❌ ERROR' : '⏳ Cargando'}
                </span>
              )}
            </div>
          ))}
        </div>
        
        <div>
          <strong>URL Final Seleccionada:</strong> {finalImageUrl || 'NINGUNA'}
        </div>
        
        {finalImageUrl && (
          <div className="mt-4">
            <strong>Vista Previa:</strong>
            <div className="mt-2">
              <img 
                src={finalImageUrl} 
                alt={restaurant.name}
                className="w-32 h-24 object-cover border rounded"
                onLoad={() => console.log(`✅ Vista previa cargada para ${restaurant.name}`)}
                onError={() => console.log(`❌ Error en vista previa para ${restaurant.name}`)}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}