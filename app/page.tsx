'use client';

import { useEffect, useState } from 'react';
import { collection, getDocs, query, orderBy, limit } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Restaurant } from '@/types';
import WorkingRestaurantCard from '@/components/WorkingRestaurantCard';
import { FaSearch } from 'react-icons/fa';

export default function Home() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [filteredRestaurants, setFilteredRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadRestaurants();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [searchTerm, restaurants]);

  const loadRestaurants = async () => {
    try {
      setError(null);
      const q = query(
        collection(db, 'restaurants'),
        orderBy('rating', 'desc'),
        limit(50)
      );
      const snapshot = await getDocs(q);
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Restaurant[];
      
      console.log('Restaurantes cargados:', data.length);
      console.log('Datos:', data);
      
      setRestaurants(data);
      setFilteredRestaurants(data);
    } catch (error) {
      console.error('Error loading restaurants:', error);
      setError(`Error cargando restaurantes: ${error}`);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = restaurants;

    if (searchTerm) {
      filtered = filtered.filter(r =>
        r.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredRestaurants(filtered);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-white py-12 md:py-20">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Texto */}
            <div className="pt-8">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8 leading-tight">
                Encuentra los mejores bares y restaurantes de Nicaragua según la opinión de la gente
              </h1>

              {/* Búsqueda */}
              <div className="relative max-w-md">
                <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Buscar bar o restaurante"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent"
                />
              </div>
            </div>

            {/* Mapa de Nicaragua - Imagen de fondo */}
            <div className="relative">
              <div 
                className="rounded-3xl h-80 flex items-center justify-center relative overflow-hidden"
                style={{
                  backgroundImage: 'url(/mapa-nicaragua.png)',
                  backgroundSize: 'contain',
                  backgroundPosition: 'center',
                  backgroundRepeat: 'no-repeat'
                }}
              >
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Restaurantes */}
      <section className="py-12 bg-white border-t border-gray-100">
        <div className="container mx-auto px-6 max-w-6xl">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">
            Top 10 restaurantes más valorados
          </h2>
          <p className="text-gray-500 text-sm mb-8">esta semana</p>

          {error ? (
            <div className="text-center py-16">
              <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md mx-auto">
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
            </div>
          ) : loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map(i => (
                <div key={i} className="bg-white rounded-xl border border-gray-200 p-4 animate-pulse">
                  <div className="bg-gray-200 h-40 rounded-lg mb-4"></div>
                  <div className="bg-gray-200 h-5 rounded mb-2"></div>
                  <div className="bg-gray-200 h-4 rounded w-2/3"></div>
                </div>
              ))}
            </div>
          ) : filteredRestaurants.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredRestaurants.map(restaurant => (
                <WorkingRestaurantCard key={restaurant.id} restaurant={restaurant} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <h3 className="text-xl font-semibold text-gray-600 mb-2">
                No se encontraron restaurantes
              </h3>
              <p className="text-gray-500 text-sm">
                Intenta cambiar los filtros de búsqueda
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
