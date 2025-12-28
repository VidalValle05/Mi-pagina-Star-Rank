import Link from 'next/link';
import { Restaurant } from '@/types';
import { FaStar, FaStore } from 'react-icons/fa';
import { useState } from 'react';

interface Props {
  restaurant: Restaurant;
}

export default function RestaurantCard({ restaurant }: Props) {
  const [imageError, setImageError] = useState(false);

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<FaStar key={i} className="text-orange-400" />);
    }
    if (hasHalfStar) {
      stars.push(<FaStar key="half" className="text-orange-400 opacity-50" />);
    }
    while (stars.length < 5) {
      stars.push(<FaStar key={`empty-${stars.length}`} className="text-gray-300" />);
    }
    return stars;
  };

  // Determinar qué imagen mostrar - priorizar imageUrls sobre imageUrl
  const getImageUrl = () => {
    // Primero verificar imageUrls (array) - más actualizado
    if (restaurant.imageUrls && Array.isArray(restaurant.imageUrls) && restaurant.imageUrls.length > 0) {
      const validUrl = restaurant.imageUrls.find(url => 
        url && typeof url === 'string' && url.trim() && url.startsWith('http')
      );
      if (validUrl) return validUrl.trim();
    }
    // Luego verificar imageUrl (string) - fallback
    if (restaurant.imageUrl && restaurant.imageUrl.trim() && restaurant.imageUrl.startsWith('http')) {
      return restaurant.imageUrl.trim();
    }
    return null;
  };

  const imageUrl = getImageUrl();
  
  // Debug para verificar imágenes
  if (process.env.NODE_ENV === 'development') {
    console.log(`🖼️ RestaurantCard - ${restaurant.name}:`, {
      imageUrl: restaurant.imageUrl,
      imageUrls: restaurant.imageUrls,
      selectedUrl: imageUrl,
      imageError
    });
  }

  return (
    <Link href={`/restaurant/${restaurant.id}`}>
      <div className="bg-white rounded-xl overflow-hidden cursor-pointer hover:shadow-lg transition-all duration-300 border border-gray-200">
        {/* Imagen */}
        <div className="relative h-44 bg-gray-200">
          {imageUrl && !imageError ? (
            <img
              src={imageUrl}
              alt={restaurant.name}
              className="w-full h-full object-cover"
              onError={() => setImageError(true)}
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-orange-400 to-orange-500">
              <div className="text-center">
                <FaStore className="text-white text-3xl mb-2 mx-auto" />
                <span className="text-white text-xl font-bold">
                  {restaurant.name.charAt(0).toUpperCase()}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Contenido */}
        <div className="p-4">
          <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-1">
            {restaurant.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center mb-2">
            <div className="flex space-x-0.5 mr-2">
              {renderStars(restaurant.rating)}
            </div>
            <span className="text-sm font-semibold text-gray-700">
              {restaurant.rating.toFixed(1)}
            </span>
          </div>

          {/* Tipo de comida */}
          <p className="text-sm text-gray-600 mb-1">
            {restaurant.category}
          </p>

          {/* Descripción corta */}
          <p className="text-sm text-gray-500 line-clamp-2">
            {restaurant.description || 'Buena atención'}
          </p>
        </div>
      </div>
    </Link>
  );
}
