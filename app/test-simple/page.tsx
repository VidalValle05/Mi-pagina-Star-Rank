'use client';

import { useState } from 'react';

export default function TestSimple() {
  const [imageStatus, setImageStatus] = useState<{[key: string]: string}>({});

  const testImages = [
    {
      name: "El Mirador",
      url: "https://i.imgur.com/w7o2D0k.jpeg"
    },
    {
      name: "Mijuna-Bar",
      url: "https://i.imgur.com/dFfkhE6.jpeg"
    },
    {
      name: "Casa vieja",
      url: "https://i.imgur.com/3WCaDtO.jpeg"
    },
    {
      name: "Unsplash Test",
      url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop"
    }
  ];

  const handleImageLoad = (name: string) => {
    console.log(`✅ Imagen cargada: ${name}`);
    setImageStatus(prev => ({ ...prev, [name]: 'success' }));
  };

  const handleImageError = (name: string, url: string) => {
    console.log(`❌ Error cargando imagen: ${name} - ${url}`);
    setImageStatus(prev => ({ ...prev, [name]: 'error' }));
  };

  return (
    <div className="min-h-screen bg-white py-8">
      <div className="container mx-auto px-6 max-w-4xl">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">
          🧪 Test Simple de Imágenes
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testImages.map((image, index) => (
            <div key={index} className="border border-gray-300 rounded-lg p-4">
              <h3 className="font-bold text-lg mb-2">{image.name}</h3>
              
              <div className="mb-4">
                <div className="w-full h-48 bg-gray-100 rounded-lg overflow-hidden">
                  <img
                    src={image.url}
                    alt={image.name}
                    className="w-full h-full object-cover"
                    onLoad={() => handleImageLoad(image.name)}
                    onError={() => handleImageError(image.name, image.url)}
                  />
                </div>
              </div>
              
              <div className="text-sm space-y-1">
                <div>
                  <strong>URL:</strong> 
                  <div className="text-xs text-gray-600 break-all">{image.url}</div>
                </div>
                <div>
                  <strong>Estado:</strong> 
                  <span className={`ml-2 px-2 py-1 rounded text-xs ${
                    imageStatus[image.name] === 'success' ? 'bg-green-100 text-green-800' :
                    imageStatus[image.name] === 'error' ? 'bg-red-100 text-red-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {imageStatus[image.name] === 'success' ? '✅ Cargada' :
                     imageStatus[image.name] === 'error' ? '❌ Error' : '⏳ Cargando'}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-8 p-4 bg-blue-50 rounded-lg">
          <h3 className="font-bold text-blue-800 mb-2">📋 Instrucciones</h3>
          <ol className="text-blue-700 text-sm space-y-1">
            <li>1. Abre las herramientas de desarrollador (F12)</li>
            <li>2. Ve a la pestaña Console</li>
            <li>3. Recarga esta página</li>
            <li>4. Observa los mensajes de carga de imágenes</li>
            <li>5. Verifica si hay errores de CORS o de red</li>
          </ol>
        </div>
      </div>
    </div>
  );
}