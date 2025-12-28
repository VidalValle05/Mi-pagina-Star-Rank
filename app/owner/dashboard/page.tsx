'use client';

import { useState, useEffect } from 'react';
import { FaChartLine, FaStar, FaEye, FaComments, FaEdit, FaImage, FaCrown, FaCalendar } from 'react-icons/fa';
import Link from 'next/link';

export default function OwnerDashboard() {
  const [stats, setStats] = useState({
    views: 1234,
    rating: 4.5,
    reviews: 87,
    favorites: 156
  });

  const [restaurant, setRestaurant] = useState({
    id: '1',
    name: 'Mi Restaurante',
    plan: 'premium',
    status: 'active'
  });

  const [recentReviews, setRecentReviews] = useState([
    { id: 1, user: 'Juan Pérez', rating: 5, comment: 'Excelente comida y servicio', date: '2025-12-01' },
    { id: 2, user: 'María López', rating: 4, comment: 'Muy buen ambiente', date: '2025-11-30' },
    { id: 3, user: 'Carlos Ruiz', rating: 5, comment: 'Recomendado 100%', date: '2025-11-29' }
  ]);

  return (
    <div className="min-h-screen bg-light">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-secondary text-white py-8">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">Panel de Propietario</h1>
              <p className="text-white/90">Bienvenido de nuevo</p>
            </div>
            <div className="flex items-center space-x-2 bg-white/20 px-4 py-2 rounded-lg">
              <FaCrown className="text-yellow-300" />
              <span className="font-semibold">Plan {restaurant.plan.toUpperCase()}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Estadísticas */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <FaEye className="text-3xl text-blue-500" />
              <span className="text-sm text-gray-500">Este mes</span>
            </div>
            <p className="text-3xl font-bold text-dark mb-1">{stats.views.toLocaleString()}</p>
            <p className="text-gray-600">Visitas</p>
            <div className="mt-2 text-sm text-green-600">+12% vs mes anterior</div>
          </div>

          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <FaStar className="text-3xl text-yellow-400" />
              <span className="text-sm text-gray-500">Promedio</span>
            </div>
            <p className="text-3xl font-bold text-dark mb-1">{stats.rating}</p>
            <p className="text-gray-600">Calificación</p>
            <div className="mt-2 text-sm text-green-600">+0.3 vs mes anterior</div>
          </div>

          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <FaComments className="text-3xl text-purple-500" />
              <span className="text-sm text-gray-500">Total</span>
            </div>
            <p className="text-3xl font-bold text-dark mb-1">{stats.reviews}</p>
            <p className="text-gray-600">Reseñas</p>
            <div className="mt-2 text-sm text-green-600">+5 nuevas</div>
          </div>

          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <FaChartLine className="text-3xl text-green-500" />
              <span className="text-sm text-gray-500">Total</span>
            </div>
            <p className="text-3xl font-bold text-dark mb-1">{stats.favorites}</p>
            <p className="text-gray-600">Favoritos</p>
            <div className="mt-2 text-sm text-green-600">+8 esta semana</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Columna Principal */}
          <div className="lg:col-span-2 space-y-6">
            {/* Acciones Rápidas */}
            <div className="card p-6">
              <h2 className="text-2xl font-bold text-dark mb-6">Acciones Rápidas</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Link href="/owner/edit" className="flex flex-col items-center p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg hover:shadow-lg transition-all">
                  <FaEdit className="text-4xl text-blue-600 mb-3" />
                  <span className="font-semibold text-dark">Editar Perfil</span>
                </Link>

                <Link href="/owner/photos" className="flex flex-col items-center p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg hover:shadow-lg transition-all">
                  <FaImage className="text-4xl text-purple-600 mb-3" />
                  <span className="font-semibold text-dark">Gestionar Fotos</span>
                </Link>

                <Link href="/plans" className="flex flex-col items-center p-6 bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg hover:shadow-lg transition-all">
                  <FaCrown className="text-4xl text-orange-600 mb-3" />
                  <span className="font-semibold text-dark">Mejorar Plan</span>
                </Link>
              </div>
            </div>

            {/* Reseñas Recientes */}
            <div className="card p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-dark">Reseñas Recientes</h2>
                <Link href="/owner/reviews" className="text-primary hover:underline font-semibold">
                  Ver todas
                </Link>
              </div>

              <div className="space-y-4">
                {recentReviews.map(review => (
                  <div key={review.id} className="border-b pb-4 last:border-b-0">
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-semibold text-dark">{review.user}</p>
                      <div className="flex items-center space-x-1">
                        {[...Array(5)].map((_, i) => (
                          <FaStar
                            key={i}
                            className={i < review.rating ? 'text-yellow-400' : 'text-gray-300'}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-gray-600 mb-2">{review.comment}</p>
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-gray-400">{review.date}</p>
                      <button className="text-primary hover:underline text-sm font-semibold">
                        Responder
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Gráfico de Visitas */}
            <div className="card p-6">
              <h2 className="text-2xl font-bold text-dark mb-6">Visitas del Mes</h2>
              <div className="bg-gray-100 h-64 rounded-lg flex items-center justify-center">
                <p className="text-gray-500">Gráfico de visitas aquí</p>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Estado del Plan */}
            <div className="card p-6">
              <h3 className="font-bold text-dark mb-4">Tu Plan</h3>
              <div className="bg-gradient-to-br from-primary to-secondary text-white p-4 rounded-lg mb-4">
                <div className="flex items-center space-x-2 mb-2">
                  <FaCrown className="text-2xl" />
                  <span className="text-xl font-bold">Premium</span>
                </div>
                <p className="text-sm text-white/90">Activo hasta: 31 Dic 2025</p>
              </div>
              <ul className="space-y-2 text-sm mb-4">
                <li className="flex items-center space-x-2">
                  <span className="text-green-500">✓</span>
                  <span>Hasta 20 fotos</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="text-green-500">✓</span>
                  <span>Responder reseñas</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="text-green-500">✓</span>
                  <span>Perfil destacado</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="text-green-500">✓</span>
                  <span>Analíticas avanzadas</span>
                </li>
              </ul>
              <Link href="/plans" className="btn-outline w-full">
                Mejorar a Enterprise
              </Link>
            </div>

            {/* Consejos */}
            <div className="card p-6 bg-gradient-to-br from-blue-50 to-purple-50">
              <h3 className="font-bold text-dark mb-4">💡 Consejo del Día</h3>
              <p className="text-gray-700 mb-4">
                Responder a las reseñas aumenta la confianza de los clientes en un 40%.
              </p>
              <Link href="/owner/reviews" className="text-primary hover:underline font-semibold">
                Ver reseñas pendientes
              </Link>
            </div>

            {/* Soporte */}
            <div className="card p-6">
              <h3 className="font-bold text-dark mb-4">¿Necesitas Ayuda?</h3>
              <p className="text-gray-600 mb-4 text-sm">
                Nuestro equipo está listo para ayudarte
              </p>
              <Link href="/contact" className="btn-primary w-full">
                Contactar Soporte
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
