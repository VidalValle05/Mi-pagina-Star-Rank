'use client';

import { FaCheck, FaStar, FaCrown, FaRocket } from 'react-icons/fa';
import Link from 'next/link';

export default function PlansPage() {
  const plans = [
    {
      id: 'basic',
      name: 'Plan Básico',
      price: 0,
      period: 'Gratis',
      icon: FaStar,
      color: 'from-gray-400 to-gray-600',
      features: [
        'Perfil básico del restaurante',
        'Hasta 3 fotos',
        'Información de contacto',
        'Horarios de atención',
        'Ubicación en mapa',
        'Recibir reseñas',
        'Estadísticas básicas'
      ],
      limitations: [
        'Sin respuesta a reseñas',
        'Sin promociones destacadas',
        'Sin analíticas avanzadas'
      ]
    },
    {
      id: 'premium',
      name: 'Plan Premium',
      price: 29.99,
      period: 'al mes',
      icon: FaCrown,
      color: 'from-primary to-secondary',
      popular: true,
      features: [
        'Todo lo del Plan Básico',
        'Hasta 20 fotos',
        'Responder a reseñas',
        'Perfil destacado',
        'Promociones semanales',
        'Analíticas avanzadas',
        'Estadísticas de visitas',
        'Badge de "Verificado"',
        'Soporte prioritario',
        'Galería de fotos destacada'
      ],
      limitations: []
    },
    {
      id: 'enterprise',
      name: 'Plan Enterprise',
      price: 79.99,
      period: 'al mes',
      icon: FaRocket,
      color: 'from-purple-600 to-pink-600',
      features: [
        'Todo lo del Plan Premium',
        'Fotos ilimitadas',
        'Múltiples ubicaciones',
        'Sistema de reservas integrado',
        'Chat directo con clientes',
        'Campañas publicitarias',
        'Posición destacada en búsquedas',
        'Reportes personalizados',
        'API de integración',
        'Gestor de cuenta dedicado',
        'Capacitación personalizada',
        'Prioridad máxima en soporte'
      ],
      limitations: []
    }
  ];

  return (
    <div className="min-h-screen bg-light">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-secondary text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Planes y Precios
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto">
            Elige el plan perfecto para tu restaurante y lleva tu negocio al siguiente nivel
          </p>
        </div>
      </section>

      {/* Plans Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {plans.map((plan) => {
              const Icon = plan.icon;
              return (
                <div
                  key={plan.id}
                  className={`card overflow-hidden ${plan.popular ? 'ring-4 ring-primary transform scale-105' : ''}`}
                >
                  {plan.popular && (
                    <div className="bg-primary text-white text-center py-2 font-bold">
                      MÁS POPULAR
                    </div>
                  )}

                  <div className="p-8">
                    {/* Icon */}
                    <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${plan.color} flex items-center justify-center mb-6`}>
                      <Icon className="text-3xl text-white" />
                    </div>

                    {/* Plan Name */}
                    <h3 className="text-2xl font-bold text-dark mb-2">
                      {plan.name}
                    </h3>

                    {/* Price */}
                    <div className="mb-6">
                      <span className="text-5xl font-bold text-dark">
                        ${plan.price}
                      </span>
                      <span className="text-gray-600 ml-2">
                        {plan.period}
                      </span>
                    </div>

                    {/* Features */}
                    <ul className="space-y-3 mb-8">
                      {plan.features.map((feature, index) => (
                        <li key={index} className="flex items-start">
                          <FaCheck className="text-green-500 mr-3 mt-1 flex-shrink-0" />
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Limitations */}
                    {plan.limitations.length > 0 && (
                      <ul className="space-y-2 mb-8 pb-8 border-b">
                        {plan.limitations.map((limitation, index) => (
                          <li key={index} className="flex items-start text-gray-400 text-sm">
                            <span className="mr-2">✗</span>
                            <span>{limitation}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {/* CTA Button */}
                    <Link
                      href={`/owner/register?plan=${plan.id}`}
                      className={`block text-center py-4 rounded-lg font-bold transition-all ${
                        plan.popular
                          ? 'bg-primary hover:bg-primary/90 text-white shadow-lg'
                          : 'bg-gray-100 hover:bg-gray-200 text-dark'
                      }`}
                    >
                      {plan.price === 0 ? 'Comenzar Gratis' : 'Elegir Plan'}
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Guarantee */}
          <div className="mt-16 text-center">
            <div className="inline-block bg-white rounded-xl shadow-lg p-8 max-w-2xl">
              <h3 className="text-2xl font-bold text-dark mb-4">
                Garantía de 30 Días
              </h3>
              <p className="text-gray-600">
                Si no estás satisfecho con tu plan, te devolvemos tu dinero. 
                Sin preguntas, sin complicaciones.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-4xl font-bold text-center mb-12">
            Preguntas Frecuentes
          </h2>

          <div className="space-y-6">
            <div className="border-b pb-6">
              <h3 className="text-xl font-bold text-dark mb-2">
                ¿Puedo cambiar de plan en cualquier momento?
              </h3>
              <p className="text-gray-600">
                Sí, puedes actualizar o degradar tu plan en cualquier momento. 
                Los cambios se aplicarán inmediatamente.
              </p>
            </div>

            <div className="border-b pb-6">
              <h3 className="text-xl font-bold text-dark mb-2">
                ¿Qué métodos de pago aceptan?
              </h3>
              <p className="text-gray-600">
                Aceptamos tarjetas de crédito/débito, transferencias bancarias y pagos en efectivo.
              </p>
            </div>

            <div className="border-b pb-6">
              <h3 className="text-xl font-bold text-dark mb-2">
                ¿Hay contrato de permanencia?
              </h3>
              <p className="text-gray-600">
                No, todos nuestros planes son mensuales sin compromiso. 
                Puedes cancelar cuando quieras.
              </p>
            </div>

            <div className="border-b pb-6">
              <h3 className="text-xl font-bold text-dark mb-2">
                ¿Ofrecen descuentos por pago anual?
              </h3>
              <p className="text-gray-600">
                Sí, ofrecemos 2 meses gratis si pagas anualmente. 
                Contáctanos para más información.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20 bg-gradient-to-br from-dark to-gray-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">
            ¿Listo para Comenzar?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Únete a cientos de restaurantes que ya confían en StarRank
          </p>
          <Link href="/owner/register" className="btn-primary text-lg">
            Registrar mi Restaurante Ahora
          </Link>
        </div>
      </section>
    </div>
  );
}
