import Link from 'next/link';
import { FaStar } from 'react-icons/fa';
import DirectImage from './DirectImage';

interface DirectRestaurantCardProps {
  restaurant: any;
}

export default function DirectRestaurantCard({ restaurant }: DirectRestaurantCardProps) {
  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating || 0);
    
    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(<FaStar key={i} className="text-orange-400" />);
      } else {
        stars.push(<FaStar key={i} className="text-gray-300" />);
      }
    }
    return stars;
  };

  return (
    <Link href={`/restaurant/${restaurant.id}`}>
      <div className="bg-white rounded-xl overflow-hidden cursor-pointer hover:shadow-lg transition-all duration-300 border border-gray-200">
        {/* Imagen - DIRECTO SIN COMPLICACIONES */}
        <DirectImage restaurant={restaurant} />

        {/* Contenido */}
        <div className="p-4">
          <h3 className="text-lg font-bold text-gray-900 mb-2">
            {restaurant.name || 'Sin nombre'}
          </h3>

          {/* Rating */}
          <div className="flex items-center mb-2">
            <div className="flex space-x-0.5 mr-2">
              {renderStars(restaurant.rating || 0)}
            </div>
            <span className="text-sm font-semibold text-gray-700">
              {(restaurant.rating || 0).toFixed(1)}
            </span>
          </div>

          {/* Categoría */}
          <p className="text-sm text-gray-600 mb-1">
            {restaurant.category || 'Restaurante'}
          </p>

          {/* Descripción */}
          <p className="text-sm text-gray-500">
            {restaurant.description || 'Buena atención'}
          </p>
        </div>
      </div>
    </Link>
  );
}