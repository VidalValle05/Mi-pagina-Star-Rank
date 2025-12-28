'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { doc, getDoc, collection, query, where, getDocs, addDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Restaurant, Review } from '@/types';
import Image from 'next/image';
import Link from 'next/link';
import { FaStar, FaMapMarkerAlt, FaPhone, FaClock, FaDollarSign, FaWifi, FaParking, FaMotorcycle, FaGlobe, FaArrowLeft, FaHeart, FaShare } from 'react-icons/fa';

export default function RestaurantDetailPage() {
  const params = useParams();
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [newReview, setNewReview] = useState({ rating: 5, comment: '' });

  useEffect(() => {
    if (params.id) {
      loadRestaurant(params.id as string);
      loadReviews(params.id as string);
    }
  }, [params.id]);

  const loadRestaurant = async (id: string) => {
    try {
      const docRef = doc(db, 'restaurants', id);
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        setRestaurant({ id: docSnap.id, ...docSnap.data() } as Restaurant);
      }
    } catch (error) {
      console.error('Error loading restaurant:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadReviews = async (restaurantId: string) => {
    try {
      const q = query(collection(db, 'reviews'), where('restaurantId', '==', restaurantId));
      const snapshot = await getDocs(q);
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Review[];
      setReviews(data);
    } catch (error) {
      console.error('Error loading reviews:', error);
    }
  };

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<FaStar key={i} className="text-yellow-400" />);
    }
    if (hasHalfStar) {
      stars.push(<FaStar key="half" className="text-yellow-400 opacity-50" />);
    }
    while (stars.length < 5) {
      stars.push(<FaStar key={`empty-${stars.length}`} className="text-gray-300" />);
    }
    return stars;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-primary"></div>
      </div>
    );
  }

  if (!restaurant) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Restaurante no encontrado</h2>
          <Link href="/" className="btn-primary">
            Volver al Inicio
          </Link>
        </div>
      </div>
    );
  }

  // Obtener imágenes válidas - priorizar imageUrls
  const getValidImages = () => {
    const validImages: string[] = [];
    
    // Primero agregar imágenes de imageUrls
    if (restaurant.imageUrls && Array.isArray(restaurant.imageUrls)) {
      restaurant.imageUrls.forEach(url => {
        if (url && typeof url === 'string' && url.trim() && url.startsWith('http')) {
          validImages.push(url.trim());
        }
      });
    }
    
    // Si no hay imágenes válidas en imageUrls, usar imageUrl como fallback
    if (validImages.length === 0 && restaurant.imageUrl && restaurant.imageUrl.trim() && restaurant.imageUrl.startsWith('http')) {
      validImages.push(restaurant.imageUrl.trim());
    }
    
    return validImages;
  };
  
  const images = getValidImages();

  return (
    <div className="min-h-screen bg-light">
      {/* Header con botones */}
      <div className="bg-white shadow-sm sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2 text-gray-700 hover:text-primary transition-colors">
              <FaArrowLeft />
              <span className="font-semibold">Volver</span>
            </Link>
            <div className="flex items-center space-x-4">
              <button className="p-3 rounded-full hover:bg-gray-100 transition-colors">
                <FaHeart className="text-xl text-gray-600 hover:text-red-500" />
              </button>
              <button className="p-3 rounded-full hover:bg-gray-100 transition-colors">
                <FaShare className="text-xl text-gray-600" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Galería de Imágenes */}
      <section className="bg-white">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Imagen Principal */}
            <div className="relative h-96 rounded-xl overflow-hidden">
              {images[selectedImage] ? (
                <Image
                  src={images[selectedImage]}
                  alt={restaurant.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                  <span className="text-white text-6xl font-bold">{restaurant.name.charAt(0)}</span>
                </div>
              )}
            </div>

            {/* Miniaturas */}
            <div className="grid grid-cols-2 gap-4">
              {images.slice(0, 4).map((img, index) => (
                <div
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`relative h-44 rounded-xl overflow-hidden cursor-pointer ${
                    selectedImage === index ? 'ring-4 ring-primary' : ''
                  }`}
                >
                  {img ? (
                    <Image
                      src={img}
                      alt={`${restaurant.name} ${index + 1}`}
                      fill
                      className="object-cover hover:scale-110 transition-transform"
                      sizes="(max-width: 768px) 50vw, 25vw"
                    />
                  ) : (
                    <div className="w-full h-full bg-gray-200"></div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Información Principal */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Columna Principal */}
            <div className="lg:col-span-2 space-y-6">
              {/* Título y Rating */}
              <div className="card p-8">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h1 className="text-4xl font-bold text-dark mb-2">{restaurant.name}</h1>
                    <div className="flex items-center space-x-2">
                      <span className="bg-primary text-white px-3 py-1 rounded-full text-sm font-semibold">
                        {restaurant.category}
                      </span>
                      <span className="bg-gray-200 text-gray-700 px-3 py-1 rounded-full text-sm font-semibold">
                        {restaurant.type}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center space-x-1 mb-2">
                      {renderStars(restaurant.rating)}
                    </div>
                    <p className="text-3xl font-bold text-primary">{restaurant.rating.toFixed(1)}</p>
                    <p className="text-sm text-gray-600">{reviews.length} reseñas</p>
                  </div>
                </div>

                <p className="text-gray-700 text-lg leading-relaxed">
                  {restaurant.description}
                </p>
              </div>

              {/* Información de Contacto */}
              <div className="card p-8">
                <h2 className="text-2xl font-bold text-dark mb-6">Información de Contacto</h2>
                <div className="space-y-4">
                  <div className="flex items-start space-x-4">
                    <FaMapMarkerAlt className="text-2xl text-primary mt-1" />
                    <div>
                      <p className="font-semibold text-dark">Dirección</p>
                      <p className="text-gray-600">{restaurant.address}</p>
                      <p className="text-gray-600">{restaurant.city}, {restaurant.department}</p>
                    </div>
                  </div>

                  {restaurant.phone && (
                    <div className="flex items-center space-x-4">
                      <FaPhone className="text-2xl text-primary" />
                      <div>
                        <p className="font-semibold text-dark">Teléfono</p>
                        <a href={`tel:${restaurant.phone}`} className="text-primary hover:underline">
                          {restaurant.phone}
                        </a>
                      </div>
                    </div>
                  )}

                  <div className="flex items-start space-x-4">
                    <FaClock className="text-2xl text-primary mt-1" />
                    <div>
                      <p className="font-semibold text-dark">Horario</p>
                      <p className="text-gray-600">{restaurant.openingHours}</p>
                    </div>
                  </div>

                  {restaurant.websiteUrl && (
                    <div className="flex items-center space-x-4">
                      <FaGlobe className="text-2xl text-primary" />
                      <div>
                        <p className="font-semibold text-dark">Sitio Web</p>
                        <a
                          href={restaurant.websiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary hover:underline"
                        >
                          Visitar sitio web
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Reseñas */}
              <div className="card p-8">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-dark">Reseñas</h2>
                  <button
                    onClick={() => setShowReviewForm(!showReviewForm)}
                    className="btn-primary"
                  >
                    Escribir Reseña
                  </button>
                </div>

                {showReviewForm && (
                  <div className="mb-6 p-6 bg-gray-50 rounded-lg">
                    <h3 className="font-bold mb-4">Tu Reseña</h3>
                    <div className="mb-4">
                      <label className="block text-sm font-semibold mb-2">Calificación</label>
                      <div className="flex space-x-2">
                        {[1, 2, 3, 4, 5].map(star => (
                          <button
                            key={star}
                            onClick={() => setNewReview({ ...newReview, rating: star })}
                            className="text-3xl"
                          >
                            <FaStar className={star <= newReview.rating ? 'text-yellow-400' : 'text-gray-300'} />
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="mb-4">
                      <label className="block text-sm font-semibold mb-2">Comentario</label>
                      <textarea
                        value={newReview.comment}
                        onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                        className="input-field min-h-32"
                        placeholder="Comparte tu experiencia..."
                      />
                    </div>
                    <button className="btn-primary">Publicar Reseña</button>
                  </div>
                )}

                <div className="space-y-4">
                  {reviews.length > 0 ? (
                    reviews.map(review => (
                      <div key={review.id} className="border-b pb-4">
                        <div className="flex items-center justify-between mb-2">
                          <p className="font-semibold">{review.userName}</p>
                          <div className="flex items-center space-x-1">
                            {renderStars(review.rating)}
                          </div>
                        </div>
                        <p className="text-gray-600">{review.comment}</p>
                        <p className="text-sm text-gray-400 mt-2">{review.createdAt}</p>
                      </div>
                    ))
                  ) : (
                    <p className="text-gray-500 text-center py-8">
                      Aún no hay reseñas. ¡Sé el primero en dejar una!
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Precio */}
              <div className="card p-6">
                <h3 className="font-bold text-dark mb-4">Rango de Precio</h3>
                <div className="flex items-center space-x-2">
                  <FaDollarSign className="text-green-600 text-2xl" />
                  <span className="text-2xl font-bold text-dark">{restaurant.priceRange}</span>
                </div>
              </div>

              {/* Servicios */}
              <div className="card p-6">
                <h3 className="font-bold text-dark mb-4">Servicios</h3>
                <div className="space-y-3">
                  {restaurant.hasWifi && (
                    <div className="flex items-center space-x-3">
                      <FaWifi className="text-blue-500 text-xl" />
                      <span>WiFi Gratis</span>
                    </div>
                  )}
                  {restaurant.hasParking && (
                    <div className="flex items-center space-x-3">
                      <FaParking className="text-green-500 text-xl" />
                      <span>Estacionamiento</span>
                    </div>
                  )}
                  {restaurant.hasDelivery && (
                    <div className="flex items-center space-x-3">
                      <FaMotorcycle className="text-orange-500 text-xl" />
                      <span>Servicio a Domicilio</span>
                    </div>
                  )}
                  {restaurant.hasReservations && (
                    <div className="flex items-center space-x-3">
                      <FaClock className="text-purple-500 text-xl" />
                      <span>Acepta Reservas</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Mapa */}
              <div className="card p-6">
                <h3 className="font-bold text-dark mb-4">Ubicación</h3>
                <div className="bg-gray-200 h-48 rounded-lg flex items-center justify-center">
                  <p className="text-gray-500">Mapa aquí</p>
                </div>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(restaurant.mapsQuery || restaurant.name + ' ' + restaurant.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline w-full mt-4"
                >
                  Ver en Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
