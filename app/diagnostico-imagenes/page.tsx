'use client';

import { useEffect, useState } from 'react';
import { collection, getDocs, query, orderBy, limit } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Restaurant } from '@/types';
import ImageDiagnostic from '@/components/ImageDiagnostic';

export default function DiagnosticoImagenes() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadRestaurants();
  }, []);

  const loadRestaurants = async () => {
    try {
      setError(null);
      console.log('🔍 Cargando restaurantes para diagnóstico...');
      
      const q = query(
        collection(db, 'restaurants'),
        orderBy('createdAt', 'desc'),
        limit(10)
      );
      const snapshot = await getDocs(q);
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Restaurant[];
      
      console.log('📊 Restaurantes cargados:', data.length);
      console.log('📋 Datos completos:', data);
      
      setRestaurants(data);
    } catch (error) {
      console.error('❌ Error loading restaurants:', error);
      setError(`Error cargando restaurantes: ${error}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white py-8">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            🔍 Diagnóstico de Imágenes
          </h1>
          <p className="text-gray-600">
            Esta página verifica el estado de las imágenes de los restaurantes en tiempo real.
          </p>
          
          <button
            onClick={loadRestaurants}
            className="mt-4 bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg"
          >
            🔄 Recargar Datos
          </button>
        </div>

        {error ? (
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-6">
            <h3 className="text-lg font-semibold text-red-800 mb-2">
              Error de Conexión
            </h3>
            <p className="text-red-600 text-sm mb-4">
              {error}
            </p>
            <button
              onClick={loadRestaurants}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-semibold"
            >
              Reintentar
            </button>
          </div>
        ) : loading ? (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto"></div>
            <p className="mt-4 text-gray-600">Cargando restaurantes...</p>
          </div>
        ) : restaurants.length > 0 ? (
          <div className="space-y-6">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <h3 className="font-semibold text-blue-800 mb-2">
                📊 Resumen
              </h3>
              <p className="text-blue-700 text-sm">
                Total de restaurantes: {restaurants.length}
              </p>
              <p className="text-blue-700 text-sm">
                Con imágenes: {restaurants.filter(r => 
                  (r.imageUrl && r.imageUrl.trim()) || 
                  (r.imageUrls && r.imageUrls.length > 0)
                ).length}
              </p>
            </div>
            
            {restaurants.map(restaurant => (
              <ImageDiagnostic key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <h3 className="text-xl font-semibold text-gray-600 mb-2">
              No se encontraron restaurantes
            </h3>
            <p className="text-gray-500 text-sm">
              Verifica la conexión a Firebase
            </p>
          </div>
        )}
      </div>
    </div>
  );
}