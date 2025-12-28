'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { addDoc, collection } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { FaArrowLeft, FaStore } from 'react-icons/fa';

export default function AddSimpleRestaurantPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    phone: '',
    city: 'Managua',
    department: 'Managua',
    category: 'Restaurante',
    description: '',
    priceRange: '$',
    openingHours: 'Lunes a Domingo: 8:00 - 22:00'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const cities = [
    'Managua', 'León', 'Granada', 'Masaya', 'Chinandega', 'Matagalpa', 
    'Estelí', 'Jinotega', 'Nueva Segovia', 'Madriz', 'Boaco', 'Chontales',
    'Río San Juan', 'Rivas', 'Carazo', 'RACCS', 'RACCN'
  ];

  const categories = [
    'Restaurante', 'Bar', 'Cafetería', 'Comida Rápida', 'Pizzería', 
    'Marisquería', 'Parrillada', 'Comida Internacional', 'Comida Típica'
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      console.log('🔄 Iniciando proceso simple...');
      
      if (!formData.name.trim()) {
        throw new Error('El nombre es requerido');
      }

      const newRestaurant = {
        name: formData.name.trim(),
        address: formData.address.trim(),
        phone: formData.phone.trim(),
        city: formData.city,
        department: formData.department,
        category: formData.category,
        type: formData.category,
        description: formData.description.trim(),
        rating: 0,
        reviewCount: 0,
        priceRange: formData.priceRange,
        openingHours: formData.openingHours.trim(),
        hasReservations: false,
        hasDelivery: false,
        hasWifi: false,
        hasParking: false,
        imageUrl: '',
        imageUrls: [],
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      console.log('💾 Guardando en Firestore...', newRestaurant);
      const docRef = await addDoc(collection(db, 'restaurants'), newRestaurant);
      console.log('✅ Guardado con ID:', docRef.id);
      
      setSuccess(true);
      
      // Reset form después de 2 segundos
      setTimeout(() => {
        setFormData({
          name: '',
          address: '',
          phone: '',
          city: 'Managua',
          department: 'Managua',
          category: 'Restaurante',
          description: '',
          priceRange: '$',
          openingHours: 'Lunes a Domingo: 8:00 - 22:00'
        });
        setSuccess(false);
      }, 2000);
      
    } catch (error) {
      console.error('❌ Error:', error);
      setError(error instanceof Error ? error.message : 'Error desconocido');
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
              onClick={() => router.push('/admin')}
              className="text-white hover:text-orange-200"
            >
              <FaArrowLeft className="text-xl" />
            </button>
            <h1 className="text-2xl font-bold">Agregar Restaurante (Simple)</h1>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8 max-w-2xl">
        <div className="bg-white rounded-xl shadow-sm p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center space-x-2">
            <FaStore className="text-orange-500" />
            <span>Información del Restaurante</span>
          </h2>

          {success && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
              <p className="text-green-800 font-semibold">✅ Restaurante agregado exitosamente</p>
            </div>
          )}

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
              <p className="text-red-800 font-semibold">❌ {error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Nombre */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nombre del restaurante *
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                placeholder="Nombre del restaurante"
                required
              />
            </div>

            {/* Dirección y Teléfono */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Dirección
                </label>
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                  placeholder="Dirección"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Teléfono
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                  placeholder="Teléfono"
                />
              </div>
            </div>

            {/* Ciudad, Categoría, Precio */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Ciudad *
                </label>
                <select
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value, department: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                  required
                >
                  {cities.map(city => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Categoría *
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                  required
                >
                  {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Rango de Precios
                </label>
                <select
                  value={formData.priceRange}
                  onChange={(e) => setFormData({ ...formData, priceRange: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                >
                  <option value="$">$ - Económico</option>
                  <option value="$$">$$ - Moderado</option>
                  <option value="$$$">$$$ - Caro</option>
                </select>
              </div>
            </div>

            {/* Descripción */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Descripción
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={3}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                placeholder="Descripción del restaurante"
              />
            </div>

            {/* Horarios */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Horarios de Atención
              </label>
              <input
                type="text"
                value={formData.openingHours}
                onChange={(e) => setFormData({ ...formData, openingHours: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                placeholder="Lunes a Domingo: 8:00 - 22:00"
              />
            </div>

            {/* Botones */}
            <div className="flex space-x-4 pt-6">
              <button
                type="button"
                onClick={() => router.push('/admin')}
                className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-semibold"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 px-6 py-3 bg-orange-400 hover:bg-orange-500 disabled:bg-gray-400 text-white rounded-lg font-semibold flex items-center justify-center space-x-2"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    <span>Guardando...</span>
                  </>
                ) : (
                  <>
                    <FaStore />
                    <span>Agregar Restaurante</span>
                  </>
                )}
              </button>
            </div>
          </form>

          <div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-yellow-800 text-sm">
              <strong>Nota:</strong> Esta es una versión simplificada sin subida de imágenes. 
              Si funciona, el problema está en la subida de archivos.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}