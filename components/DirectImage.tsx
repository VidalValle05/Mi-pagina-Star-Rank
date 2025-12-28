import { useState } from 'react';
import { FaStore } from 'react-icons/fa';

interface DirectImageProps {
  restaurant: any;
}

export default function DirectImage({ restaurant }: DirectImageProps) {
  const [error, setError] = useState(false);

  // Obtener URL de imagen - SIMPLE Y DIRECTO
  let imageUrl = '';
  
  if (restaurant.imageUrls && restaurant.imageUrls.length > 0) {
    imageUrl = restaurant.imageUrls[0];
  } else if (restaurant.imageUrl) {
    imageUrl = restaurant.imageUrl;
  }

  // Si no hay imagen o hay error, mostrar placeholder
  if (!imageUrl || error) {
    return (
      <div className="w-full h-44 bg-gradient-to-br from-orange-400 to-orange-500 flex items-center justify-center">
        <div className="text-center">
          <FaStore className="text-white text-3xl mb-2 mx-auto" />
          <span className="text-white text-xl font-bold">
            {restaurant.name ? restaurant.name.charAt(0).toUpperCase() : 'R'}
          </span>
        </div>
      </div>
    );
  }

  return (
    <img
      src={imageUrl}
      alt={restaurant.name || 'Restaurante'}
      className="w-full h-44 object-cover"
      onError={() => setError(true)}
    />
  );
}