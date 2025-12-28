'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { FaStore, FaUsers, FaStar, FaEdit, FaTrash, FaPlus, FaArrowLeft } from 'react-icons/fa';

export default function SimpleAdminPage() {
  const router = useRouter();
  const [restaurants, setRestaurants] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadRestaurants();
  }, []);

  const loadRestaurants = async () => {
    try {
      console.log('🔄 Cargando restaurantes...');
      const snapshot = await getDocs(collection(db, 'restaurants'));
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setRestaurants(data);
      console.log('✅ Restaurantes cargados:', data.length);
    } catch (error) {
      console.error('❌ Error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-400 to-orange-500 text-white">
        <div className="container mx-auto px-6 py-6">
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => router.push('/')}
              className="text-white hover:text-orange-200"
            >
              <FaArrowLeft className="text-xl" />
            </button>
            <h1 className="text-2xl font-bold">Panel Admin - StarRank</h1>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        {/* Estadísticas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-orange-100">
                <FaStore className="text-2xl text-orange-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Restaurantes</p>
                <p className="text-2xl font-bold text-gray-900">{restaurants.length}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-green-100">
                <FaUsers className="text-2xl text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Usuarios</p>
                <p className="text-2xl font-bold text-gray-900">0</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-yellow-100">
                <FaStar className="text-2xl text-yellow-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Rating Promedio</p>
                <p className="text-2xl font-bold text-gray-900">4.2</p>
              </div>
            </div>
          </div>
        </div>

        {/* Header de restaurantes */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-gray-900">Gestión de Restaurantes</h2>
              <p className="text-gray-600">Administra todos los restaurantes registrados</p>
            </div>
            <button className="bg-orange-400 hover:bg-orange-500 text-white px-6 py-3 rounded-lg flex items-center space-x-2 font-semibold transition-colors">
              <FaPlus />
              <span>Agregar Restaurante</span>
            </button>
          </div>
        </div>

        {/* Lista de restaurantes */}
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto"></div>
            <p className="mt-4 text-gray-600">Cargando restaurantes...</p>
          </div>
        ) : restaurants.length > 0 ? (
          <div className="space-y-4">
            {restaurants.map((restaurant) => (
              <div key={restaurant.id} className="bg-white rounded-xl shadow-sm p-4 border border-gray-200">
                <div className="flex items-center space-x-4">
                  {/* Imagen */}
                  <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center overflow-hidden">
                    {restaurant.imageUrl || (restaurant.imageUrls && restaurant.imageUrls[0]) ? (
                      <img 
                        src={restaurant.imageUrl || restaurant.imageUrls[0]} 
                        alt={restaurant.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <FaStore className="text-gray-400 text-2xl" />
                    )}
                  </div>

                  {/* Información */}
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-900">{restaurant.name || 'Sin nombre'}</h3>
                    <p className="text-gray-600 text-sm">
                      {restaurant.city || 'Sin ciudad'}, {restaurant.department || 'Sin departamento'}
                    </p>
                    <div className="flex items-center space-x-4 mt-1">
                      <div className="flex items-center space-x-1">
                        <FaStar className="text-yellow-400 text-sm" />
                        <span className="text-sm font-medium">{(restaurant.rating || 0).toFixed(1)}</span>
                      </div>
                      <span className="text-sm text-gray-500">• {restaurant.category || 'Restaurante'}</span>
                      <span className="text-sm text-gray-500">• {restaurant.priceRange || '$'}</span>
                    </div>
                  </div>

                  {/* Acciones */}
                  <div className="flex items-center space-x-2">
                    <button className="text-orange-500 hover:text-orange-600 p-2" title="Editar">
                      <FaEdit className="text-lg" />
                    </button>
                    <button className="text-red-500 hover:text-red-600 p-2" title="Eliminar">
                      <FaTrash className="text-lg" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-sm p-12 text-center">
            <FaStore className="text-6xl text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">
              No hay restaurantes registrados
            </h3>
            <p className="text-gray-500 mb-6">
              Comienza agregando tu primer restaurante
            </p>
            <button className="bg-orange-400 hover:bg-orange-500 text-white px-6 py-3 rounded-lg font-semibold">
              Agregar Primer Restaurante
            </button>
          </div>
        )}
      </div>
    </div>
  );
}