import Link from 'next/link';
import { Restaurant } from '@/types';
import { FaStar, FaStore } from 'react-icons/fa';
import ForceImageLoad from './ForceImageLoad';

interface Props {
  restaurant: Restaurant;
}

export default function FixedRestaurantCard({ restaurant }: Props) {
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

  return (
    <Link href={`/restaurant/${restaurant.id}`}>
      <div className="bg-white rounded-xl overflow-hidden cursor-pointer hover:shadow-lg transition-all duration-300 border border-gray-200">
        {/* Imagen */}
        <div className="relative h-44 bg-gray-200">
          <ForceImageLoad
            imageUrl={restaurant.imageUrl}
            imageUrls={restaurant.imageUrls}
            alt={restaurant.name}
            className="w-full h-full object-cover"
          />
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
          
          {/* Debug info */}
          <div className="mt-2 text-xs text-gray-400">
            ID: {restaurant.id}
          </div>
        </div>
      </div>
    </Link>
  );
}