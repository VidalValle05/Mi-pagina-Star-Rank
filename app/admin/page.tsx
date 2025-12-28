'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { collection, getDocs, doc, updateDoc, deleteDoc, query, orderBy, addDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Restaurant } from '@/types';
import { FaStore, FaUsers, FaStar, FaEdit, FaTrash, FaCheck, FaTimes, FaPlus, FaCog, FaDollarSign, FaArrowLeft } from 'react-icons/fa';

export default function AdminPage() {
  const { userData, loading } = useAuth();
  const router = useRouter();
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState('restaurants');
  const [showAddForm, setShowAddForm] = useState(false);
  const [stats, setStats] = useState({
    totalRestaurants: 0,
    activeRestaurants: 0,
    totalUsers: 0,
    averageRating: 0
  });
  const [loadingData, setLoadingData] = useState(true);
  const [dataLoaded, setDataLoaded] = useState(false);
  
  // Form data para agregar restaurante
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    phone: '',
    city: 'Managua',
    department: 'Managua',
    category: 'Restaurante',
    description: '',
    priceRange: '$',
    openingHours: 'Lunes a Domingo: 8:00 - 22:00',
    websiteUrl: '',
    hasReservations: false,
    hasDelivery: false,
    hasWifi: false,
    hasParking: false
  });
  
  // Estados para manejo de imágenes
  const [selectedImages, setSelectedImages] = useState<File[]>([]);
  const [imagePreviewUrls, setImagePreviewUrls] = useState<string[]>([]);
  const [uploadingImages, setUploadingImages] = useState(false);

  useEffect(() => {
    if (!loading) {
      if (!userData) {
        console.log('⚠️ No hay usuario logueado');
      } else if (userData.role !== 'admin') {
        console.log('⚠️ Usuario no es admin:', userData.role);
      } else {
        console.log('✅ Usuario admin verificado');
      }
    }
  }, [userData, loading, router]);

  useEffect(() => {
    if (!loading) {
      // Verificar si el usuario está logueado con el email correcto
      if (userData && userData.email === 'angelvidal878@gmail.com') {
        console.log('🔑 Usuario admin autorizado, cargando datos...');
        loadData();
      } else if (userData) {
        console.log('⚠️ Usuario no autorizado:', userData.email);
        setLoadingData(false);
      } else {
        console.log('⚠️ No hay usuario logueado');
        setLoadingData(false);
      }
    }
  }, [userData, loading]);

  const loadData = async () => {
    try {
      console.log('🔄 Iniciando carga de datos...');
      setLoadingData(true);
      
      // Cargar restaurantes con manejo de errores mejorado
      try {
        console.log('📊 Cargando restaurantes...');
        const restaurantsRef = collection(db, 'restaurants');
        const restaurantsSnapshot = await getDocs(restaurantsRef);
        
        console.log(`📊 Encontrados ${restaurantsSnapshot.size} restaurantes`);
        
        const restaurantsData = restaurantsSnapshot.docs.map(doc => {
          const data = doc.data();
          return {
            id: doc.id,
            name: data.name || 'Sin nombre',
            city: data.city || 'Sin ciudad',
            department: data.department || 'Sin departamento',
            category: data.category || 'Restaurante',
            rating: data.rating || 0,
            isActive: data.isActive !== false,
            imageUrl: data.imageUrl || '',
            imageUrls: data.imageUrls || [],
            openingHours: data.openingHours || 'No especificado',
            priceRange: data.priceRange || '$',
            ...data
          } as Restaurant;
        });
        
        setRestaurants(restaurantsData);
        console.log('✅ Restaurantes cargados exitosamente');
        
        // Calcular estadísticas
        const activeRestaurants = restaurantsData.filter(r => r.isActive !== false).length;
        const totalRating = restaurantsData.reduce((sum, r) => sum + (r.rating || 0), 0);
        const avgRating = restaurantsData.length > 0 ? totalRating / restaurantsData.length : 0;

        setStats({
          totalRestaurants: restaurantsData.length,
          activeRestaurants,
          totalUsers: 0, // Simplificado por ahora
          averageRating: avgRating
        });
        
      } catch (restaurantError) {
        console.error('❌ Error cargando restaurantes:', restaurantError);
        setRestaurants([]);
        setStats({
          totalRestaurants: 0,
          activeRestaurants: 0,
          totalUsers: 0,
          averageRating: 0
        });
      }

      // Cargar usuarios (simplificado)
      try {
        console.log('👥 Cargando usuarios...');
        const usersSnapshot = await getDocs(collection(db, 'users'));
        const usersData = usersSnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setUsers(usersData);
        
        // Actualizar estadísticas con usuarios
        setStats(prev => ({
          ...prev,
          totalUsers: usersSnapshot.size
        }));
        
        console.log(`✅ ${usersSnapshot.size} usuarios cargados`);
      } catch (userError) {
        console.error('❌ Error cargando usuarios:', userError);
        setUsers([]);
      }
      
    } catch (error) {
      console.error('❌ Error general cargando datos:', error);
    } finally {
      setLoadingData(false);
      setDataLoaded(true);
      console.log('✅ Carga de datos completada');
    }
  };

  const toggleRestaurantStatus = async (restaurantId: string, currentStatus: boolean) => {
    try {
      await updateDoc(doc(db, 'restaurants', restaurantId), {
        isActive: !currentStatus
      });
      loadData();
    } catch (error) {
      console.error('Error updating restaurant:', error);
    }
  };

  const deleteRestaurant = async (restaurantId: string) => {
    if (confirm('¿Estás seguro de eliminar este restaurante?')) {
      try {
        await deleteDoc(doc(db, 'restaurants', restaurantId));
        loadData();
      } catch (error) {
        console.error('Error deleting restaurant:', error);
      }
    }
  };

  // Función para manejar selección de imágenes
  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    // Validar archivos - SIMPLE
    const validFiles = files.filter(file => {
      const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
      const maxSize = 10 * 1024 * 1024; // 10MB
      
      if (!validTypes.includes(file.type)) {
        console.warn(`❌ Tipo inválido: ${file.name}`);
        return false;
      }
      
      if (file.size > maxSize) {
        console.warn(`❌ Muy grande: ${file.name}`);
        return false;
      }
      
      return true;
    });
    
    if (validFiles.length === 0) {
      alert('❌ No se seleccionaron archivos de imagen válidos');
      return;
    }
    
    if (validFiles.length !== files.length) {
      alert(`⚠️ Se omitieron ${files.length - validFiles.length} archivos inválidos. Solo se procesarán ${validFiles.length} imágenes.`);
    }

    // Limitar a 5 imágenes máximo
    const maxImages = 5;
    const selectedFiles = validFiles.slice(0, maxImages);
    
    if (validFiles.length > maxImages) {
      alert(`⚠️ Solo se pueden subir máximo ${maxImages} imágenes. Se seleccionaron las primeras ${maxImages}.`);
    }
    
    setSelectedImages(selectedFiles);
    
    // Crear URLs de preview
    const previewUrls = selectedFiles.map(file => URL.createObjectURL(file));
    setImagePreviewUrls(previewUrls);
    
    console.log(`📸 ${selectedFiles.length} imágenes válidas seleccionadas para subir`);
  };

  // Función para remover una imagen
  const removeImage = (index: number) => {
    const newImages = selectedImages.filter((_, i) => i !== index);
    const newPreviews = imagePreviewUrls.filter((_, i) => i !== index);
    
    setSelectedImages(newImages);
    setImagePreviewUrls(newPreviews);
  };

  // Función para procesar imágenes - SISTEMA DIRECTO GARANTIZADO
  const uploadImages = async (files: File[]): Promise<string[]> => {
    try {
      console.log('🎯 PROCESANDO IMÁGENES REALES (SISTEMA DIRECTO GARANTIZADO)...');
      
      if (files.length === 0) {
        return [];
      }
      
      // Importar el sistema directo que SIEMPRE funciona
      const { uploadRealImagesGuaranteed } = await import('@/lib/directImageUploader');
      
      // Procesar imágenes reales del usuario
      console.log(`📤 Procesando ${files.length} imágenes reales...`);
      const realUrls = await uploadRealImagesGuaranteed(files);
      
      console.log('🎉 IMÁGENES REALES PROCESADAS (GARANTIZADO):');
      realUrls.forEach((url, index) => {
        const isPlaceholder = url.includes('Error cargando imagen');
        const type = isPlaceholder ? 'Placeholder' : 'Imagen Real (Base64)';
        const size = Math.round(url.length / 1024);
        console.log(`   ${index + 1}. ${type} (${size} KB)`);
      });
      
      // Verificar que tengamos URLs válidas
      if (realUrls.length === 0) {
        throw new Error('No se generaron URLs válidas');
      }
      
      console.log(`✅ ${realUrls.length} URLs listas para guardar en Firebase`);
      return realUrls;
      
    } catch (error) {
      console.error('❌ ERROR PROCESANDO IMÁGENES REALES:', error);
      
      // Mostrar error específico al usuario
      const errorMessage = error instanceof Error ? error.message : 'Error desconocido';
      alert(`❌ Error procesando imágenes: ${errorMessage}`);
      
      // No devolver URLs falsas, lanzar error
      throw error;
    }
  };

  const addRestaurant = async (e: React.FormEvent) => {
    e.preventDefault();
    setUploadingImages(true);
    
    try {
      console.log('📤 Iniciando proceso de agregar restaurante...');
      console.log('📋 Datos del formulario:', formData);
      console.log('📸 Imágenes seleccionadas:', selectedImages.length);
      
      // Validar campos requeridos
      if (!formData.name.trim()) {
        alert('❌ El nombre del restaurante es requerido');
        return;
      }

      // Crear restaurante base sin imágenes primero
      const baseRestaurant = {
        name: formData.name.trim(),
        address: formData.address.trim(),
        phone: formData.phone.trim(),
        city: formData.city,
        department: formData.department,
        category: formData.category,
        type: formData.category,
        description: formData.description.trim(),
        rating: 0,
        priceRange: formData.priceRange,
        openingHours: formData.openingHours.trim(),
        websiteUrl: formData.websiteUrl?.trim() || '',
        hasReservations: formData.hasReservations || false,
        hasDelivery: formData.hasDelivery || false,
        hasWifi: formData.hasWifi || false,
        hasParking: formData.hasParking || false,
        imageUrl: '',
        imageUrls: [],
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        mapsQuery: formData.address.trim()
      };

      console.log('💾 Guardando restaurante base en Firestore...');
      
      // Guardar en Firestore primero (sin imágenes)
      const docRef = await addDoc(collection(db, 'restaurants'), baseRestaurant);
      console.log('✅ Restaurante base guardado con ID:', docRef.id);

      // Si hay imágenes, subirlas después y actualizar el documento
      if (selectedImages.length > 0) {
        console.log(`📸 Subiendo ${selectedImages.length} imágenes...`);
        
        try {
          const imageUrls = await uploadImages(selectedImages);
          console.log('✅ Imágenes subidas:', imageUrls);
          
          // Actualizar el documento con las URLs de las imágenes
          await updateDoc(doc(db, 'restaurants', docRef.id), {
            imageUrl: imageUrls[0] || '',
            imageUrls: imageUrls,
            updatedAt: new Date().toISOString()
          });
          
          console.log('✅ Restaurante actualizado con imágenes');
        } catch (imageError) {
          console.error('⚠️ Error subiendo imágenes, pero restaurante guardado:', imageError);
          alert('⚠️ Restaurante guardado, pero hubo problemas con las imágenes');
        }
      }
      
      // Reset form
      setFormData({
        name: '',
        address: '',
        phone: '',
        city: 'Managua',
        department: 'Managua',
        category: 'Restaurante',
        description: '',
        priceRange: '$',
        openingHours: 'Lunes a Domingo: 8:00 - 22:00',
        websiteUrl: '',
        hasReservations: false,
        hasDelivery: false,
        hasWifi: false,
        hasParking: false
      });
      
      setSelectedImages([]);
      setImagePreviewUrls([]);
      setShowAddForm(false);
      
      // Recargar datos
      console.log('🔄 Recargando lista de restaurantes...');
      await loadData();
      
      alert('✅ Restaurante agregado exitosamente');
      console.log('🎉 Proceso completado exitosamente');
      
    } catch (error) {
      console.error('❌ Error completo:', error);
      
      let errorMessage = 'Error desconocido';
      if (error instanceof Error) {
        errorMessage = error.message;
      }
      
      alert('❌ Error al agregar restaurante: ' + errorMessage);
    } finally {
      setUploadingImages(false);
    }
  };

  const cities = [
    'Managua', 'León', 'Granada', 'Masaya', 'Chinandega', 'Matagalpa', 
    'Estelí', 'Jinotega', 'Nueva Segovia', 'Madriz', 'Boaco', 'Chontales',
    'Río San Juan', 'Rivas', 'Carazo', 'RACCS', 'RACCN'
  ];

  const categories = [
    'Restaurante', 'Bar', 'Cafetería', 'Comida Rápida', 'Pizzería', 
    'Marisquería', 'Parrillada', 'Comida Internacional', 'Comida Típica'
  ];

  // Timeout para evitar carga infinita
  useEffect(() => {
    const timeout = setTimeout(() => {
      if (loadingData) {
        console.log('⏰ Timeout de carga alcanzado, forzando fin de carga');
        setLoadingData(false);
      }
    }, 10000); // 10 segundos máximo

    return () => clearTimeout(timeout);
  }, [loadingData]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Verificando autenticación...</p>
        </div>
      </div>
    );
  }

  if (loadingData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Cargando datos del panel...</p>
          <p className="mt-2 text-sm text-gray-500">Conectando con Firebase...</p>
        </div>
      </div>
    );
  }

  // Si no hay usuario o no es el email autorizado, mostrar pantalla de acceso
  if (!userData || userData.email !== 'angelvidal878@gmail.com') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white rounded-xl shadow-lg p-8 max-w-md w-full mx-4">
          <div className="text-center mb-8">
            <div className="bg-orange-100 rounded-full p-4 w-20 h-20 mx-auto mb-4 flex items-center justify-center">
              <FaCog className="text-3xl text-orange-500" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Acceso Administrador
            </h1>
            <p className="text-gray-600">
              Solo personal autorizado
            </p>
          </div>

          <div className="space-y-4">
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="ml-3">
                  <p className="text-sm text-yellow-800">
                    Necesitas iniciar sesión como administrador para acceder a este panel.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <button
                onClick={() => router.push('/admin/login')}
                className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-4 rounded-lg transition-colors"
              >
                Iniciar Sesión como Admin
              </button>
              
              <button
                onClick={() => router.push('/')}
                className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-3 px-4 rounded-lg transition-colors"
              >
                Volver al Inicio
              </button>
            </div>


          </div>
        </div>
      </div>
    );
  }

  // Debug: mostrar información del usuario
  console.log('🔍 Debug - userData:', userData);
  console.log('🔍 Debug - loading:', loading);
  console.log('🔍 Debug - loadingData:', loadingData);
  console.log('🔍 Debug - restaurants:', restaurants.length);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header con estilo de la app */}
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

      {/* Pestañas como en la app */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-6">
          <div className="flex space-x-8">
            <button
              onClick={() => setActiveTab('restaurants')}
              className={`py-4 px-2 border-b-2 font-medium text-sm ${
                activeTab === 'restaurants'
                  ? 'border-orange-500 text-orange-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Restaurantes
            </button>
            <button
              onClick={() => setActiveTab('monetization')}
              className={`py-4 px-2 border-b-2 font-medium text-sm ${
                activeTab === 'monetization'
                  ? 'border-orange-500 text-orange-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Monetización
            </button>
            <button
              onClick={() => setActiveTab('users')}
              className={`py-4 px-2 border-b-2 font-medium text-sm ${
                activeTab === 'users'
                  ? 'border-orange-500 text-orange-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Usuarios
            </button>
            <button
              onClick={() => setActiveTab('config')}
              className={`py-4 px-2 border-b-2 font-medium text-sm ${
                activeTab === 'config'
                  ? 'border-orange-500 text-orange-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Configuración
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        {/* Pestaña Restaurantes */}
        {activeTab === 'restaurants' && (
          <div>
            {!showAddForm ? (
              <>
                {/* Estadísticas generales */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                  <div className="bg-white rounded-xl shadow-sm p-6">
                    <div className="flex items-center">
                      <div className="p-3 rounded-full bg-orange-100">
                        <FaStore className="text-2xl text-orange-600" />
                      </div>
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-600">Total Restaurantes</p>
                        <p className="text-2xl font-bold text-gray-900">{stats.totalRestaurants}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-white rounded-xl shadow-sm p-6">
                    <div className="flex items-center">
                      <div className="p-3 rounded-full bg-green-100">
                        <FaCheck className="text-2xl text-green-600" />
                      </div>
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-600">Activos</p>
                        <p className="text-2xl font-bold text-gray-900">{stats.activeRestaurants}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-white rounded-xl shadow-sm p-6">
                    <div className="flex items-center">
                      <div className="p-3 rounded-full bg-blue-100">
                        <FaUsers className="text-2xl text-blue-600" />
                      </div>
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-600">Usuarios</p>
                        <p className="text-2xl font-bold text-gray-900">{stats.totalUsers}</p>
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
                        <p className="text-2xl font-bold text-gray-900">{stats.averageRating.toFixed(1)}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Header con botón agregar */}
                <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-xl font-bold text-gray-900">Gestión de Restaurantes</h2>
                      <p className="text-gray-600">Administra todos los restaurantes registrados en la plataforma</p>
                    </div>
                    <button
                      onClick={() => setShowAddForm(true)}
                      className="bg-orange-400 hover:bg-orange-500 text-white px-6 py-3 rounded-lg flex items-center space-x-2 font-semibold transition-colors"
                    >
                      <FaPlus />
                      <span>Agregar Restaurante</span>
                    </button>
                  </div>
                </div>

                {/* Lista de restaurantes como en la app */}
                <div className="space-y-4">
                  {restaurants.map((restaurant) => (
                    <div key={restaurant.id} className="bg-white rounded-xl shadow-sm p-4 border border-gray-200">
                      <div className="flex items-center space-x-4">
                        {/* Imagen del restaurante */}
                        <div className="w-16 h-16 bg-gray-200 rounded-lg overflow-hidden">
                          {(() => {
                            const getImageUrl = () => {
                              // Primero verificar imageUrls (array)
                              if (restaurant.imageUrls && Array.isArray(restaurant.imageUrls) && restaurant.imageUrls.length > 0) {
                                const validUrl = restaurant.imageUrls.find(url => 
                                  url && typeof url === 'string' && url.trim() && url.startsWith('http')
                                );
                                if (validUrl) return validUrl.trim();
                              }
                              // Luego verificar imageUrl (string)
                              if (restaurant.imageUrl && restaurant.imageUrl.trim() && restaurant.imageUrl.startsWith('http')) {
                                return restaurant.imageUrl.trim();
                              }
                              return null;
                            };
                            
                            const imageUrl = getImageUrl();
                            
                            return imageUrl ? (
                              <img 
                                src={imageUrl} 
                                alt={restaurant.name}
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                  console.error('Error cargando imagen del restaurante:', imageUrl);
                                  e.currentTarget.style.display = 'none';
                                  const placeholder = e.currentTarget.nextElementSibling as HTMLElement;
                                  if (placeholder) placeholder.style.display = 'flex';
                                }}
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center bg-gray-300">
                                <FaStore className="text-gray-500 text-2xl" />
                              </div>
                            );
                          })()}
                          <div className="w-full h-full flex items-center justify-center bg-gray-300" style={{display: 'none'}}>
                            <FaStore className="text-gray-500 text-2xl" />
                          </div>
                        </div>

                        {/* Información del restaurante */}
                        <div className="flex-1">
                          <h3 className="font-bold text-gray-900">{restaurant.name}</h3>
                          <p className="text-gray-600 text-sm">{restaurant.city}, {restaurant.department}</p>
                          <div className="flex items-center space-x-4 mt-1">
                            <div className="flex items-center space-x-1">
                              <FaStar className="text-yellow-400 text-sm" />
                              <span className="text-sm font-medium">{(restaurant.rating || 0).toFixed(1)}</span>
                            </div>
                            <span className="text-sm text-gray-500">• {restaurant.category}</span>
                            <span className="text-sm text-gray-500">• {restaurant.priceRange || '$'}</span>
                          </div>
                          <div className="flex items-center text-xs text-gray-500 mt-1">
                            <span className="mr-4">⏰ {restaurant.openingHours || 'Lunes a Domingo: 8:00 - 22:00'}</span>
                          </div>
                        </div>

                        {/* Estado y Acciones */}
                        <div className="flex items-center space-x-2">
                          <div className="flex flex-col items-center space-y-2">
                            <button
                              onClick={() => toggleRestaurantStatus(restaurant.id, restaurant.isActive !== false)}
                              className={`p-2 rounded-lg ${
                                restaurant.isActive !== false 
                                  ? 'text-green-600 bg-green-100 hover:bg-green-200' 
                                  : 'text-red-600 bg-red-100 hover:bg-red-200'
                              }`}
                              title={restaurant.isActive !== false ? 'Desactivar' : 'Activar'}
                            >
                              {restaurant.isActive !== false ? <FaCheck className="text-lg" /> : <FaTimes className="text-lg" />}
                            </button>
                            <span className={`text-xs px-2 py-1 rounded-full ${
                              restaurant.isActive !== false 
                                ? 'bg-green-100 text-green-800' 
                                : 'bg-red-100 text-red-800'
                            }`}>
                              {restaurant.isActive !== false ? 'Activo' : 'Inactivo'}
                            </span>
                          </div>
                          
                          <button
                            onClick={() => router.push(`/admin/restaurant/${restaurant.id}`)}
                            className="text-orange-500 hover:text-orange-600 p-2"
                            title="Editar"
                          >
                            <FaEdit className="text-lg" />
                          </button>
                          <button
                            onClick={() => deleteRestaurant(restaurant.id)}
                            className="text-red-500 hover:text-red-600 p-2"
                            title="Eliminar"
                          >
                            <FaTrash className="text-lg" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              /* Formulario para agregar restaurante */
              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-gray-900">Agregar Restaurante</h2>
                  <button
                    onClick={() => setShowAddForm(false)}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    <FaTimes className="text-xl" />
                  </button>
                </div>

                <form onSubmit={addRestaurant} className="space-y-6">
                  {/* Información del Restaurante */}
                  <div className="border-b pb-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Información del Restaurante</h3>
                    
                    {/* Subida de Imágenes */}
                    <div className="mb-6">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Fotos del restaurante
                      </label>
                      
                      {/* Área de subida */}
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-orange-400 transition-colors">
                        {imagePreviewUrls.length === 0 ? (
                          <div>
                            <svg className="mx-auto h-12 w-12 text-gray-400 mb-4" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                              <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            <p className="text-gray-500 mb-2">No hay imagen seleccionada</p>
                            <p className="text-sm text-gray-400 mb-4">Arrastra imágenes aquí o haz clic para seleccionar</p>
                          </div>
                        ) : (
                          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
                            {imagePreviewUrls.map((url, index) => (
                              <div key={index} className="relative">
                                <img 
                                  src={url} 
                                  alt={`Preview ${index + 1}`}
                                  className="w-full h-24 object-cover rounded-lg"
                                />
                                <button
                                  type="button"
                                  onClick={() => removeImage(index)}
                                  className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs hover:bg-red-600"
                                >
                                  ×
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                        
                        <input
                          type="file"
                          multiple
                          accept="image/*"
                          onChange={handleImageSelect}
                          className="hidden"
                          id="image-upload"
                        />
                        
                        <div className="flex flex-col sm:flex-row gap-2 justify-center">
                          <label
                            htmlFor="image-upload"
                            className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg cursor-pointer flex items-center space-x-2 transition-colors"
                          >
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                            </svg>
                            <span>1 Imagen</span>
                          </label>
                          
                          <label
                            htmlFor="image-upload"
                            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg cursor-pointer flex items-center space-x-2 transition-colors"
                          >
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                            </svg>
                            <span>Múltiples</span>
                          </label>
                        </div>
                        
                        <p className="text-xs text-gray-500 mt-2">
                          Máximo 5 imágenes. Formatos: JPG, PNG, WebP
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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

                      {/* Teléfono */}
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

                    {/* Dirección */}
                    <div className="mt-4">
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

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                      {/* Ciudad */}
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

                      {/* Categoría */}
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

                      {/* Rango de Precios */}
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
                    <div className="mt-4">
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
                    <div className="mt-4">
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

                    {/* Sitio Web */}
                    <div className="mt-4">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Sitio Web (opcional)
                      </label>
                      <input
                        type="url"
                        value={formData.websiteUrl}
                        onChange={(e) => setFormData({ ...formData, websiteUrl: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                        placeholder="https://www.ejemplo.com"
                      />
                    </div>

                    {/* Servicios Disponibles */}
                    <div className="mt-6">
                      <label className="block text-sm font-medium text-gray-700 mb-4">
                        Servicios Disponibles
                      </label>
                      <div className="grid grid-cols-2 gap-4">
                        <label className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={formData.hasReservations}
                            onChange={(e) => setFormData({ ...formData, hasReservations: e.target.checked })}
                            className="w-5 h-5 text-orange-500 border-gray-300 rounded focus:ring-orange-400"
                          />
                          <span className="text-sm font-medium text-gray-700">Reservas</span>
                        </label>

                        <label className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={formData.hasDelivery}
                            onChange={(e) => setFormData({ ...formData, hasDelivery: e.target.checked })}
                            className="w-5 h-5 text-orange-500 border-gray-300 rounded focus:ring-orange-400"
                          />
                          <span className="text-sm font-medium text-gray-700">Delivery</span>
                        </label>

                        <label className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={formData.hasWifi}
                            onChange={(e) => setFormData({ ...formData, hasWifi: e.target.checked })}
                            className="w-5 h-5 text-orange-500 border-gray-300 rounded focus:ring-orange-400"
                          />
                          <span className="text-sm font-medium text-gray-700">WiFi</span>
                        </label>

                        <label className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={formData.hasParking}
                            onChange={(e) => setFormData({ ...formData, hasParking: e.target.checked })}
                            className="w-5 h-5 text-orange-500 border-gray-300 rounded focus:ring-orange-400"
                          />
                          <span className="text-sm font-medium text-gray-700">Estacionamiento</span>
                        </label>
                      </div>
                    </div>
                  </div>

                  {/* Botones */}
                  <div className="flex space-x-4">
                    <button
                      type="button"
                      onClick={() => setShowAddForm(false)}
                      className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-semibold"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      disabled={uploadingImages}
                      className="flex-1 px-6 py-3 bg-orange-400 hover:bg-orange-500 disabled:bg-gray-400 text-white rounded-lg font-semibold flex items-center justify-center space-x-2"
                    >
                      {uploadingImages ? (
                        <>
                          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                          <span>Guardando...</span>
                        </>
                      ) : (
                        <>
                          <FaPlus />
                          <span>Agregar Restaurante</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        )}

        {/* Pestaña Monetización */}
        {activeTab === 'monetization' && (
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Monetización</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-6 border border-gray-200 rounded-lg">
                <FaDollarSign className="text-4xl text-green-500 mx-auto mb-4" />
                <h3 className="font-bold text-gray-900 mb-2">Ingresos Totales</h3>
                <p className="text-3xl font-bold text-green-600">$0</p>
              </div>
              <div className="text-center p-6 border border-gray-200 rounded-lg">
                <FaUsers className="text-4xl text-blue-500 mx-auto mb-4" />
                <h3 className="font-bold text-gray-900 mb-2">Suscripciones</h3>
                <p className="text-3xl font-bold text-blue-600">0</p>
              </div>
              <div className="text-center p-6 border border-gray-200 rounded-lg">
                <FaStar className="text-4xl text-yellow-500 mx-auto mb-4" />
                <h3 className="font-bold text-gray-900 mb-2">Planes Premium</h3>
                <p className="text-3xl font-bold text-yellow-600">0</p>
              </div>
            </div>
          </div>
        )}

        {/* Pestaña Usuarios */}
        {activeTab === 'users' && (
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Gestión de Usuarios</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Usuario</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Rol</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Estado</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {users.map((user) => (
                    <tr key={user.id}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="font-medium text-gray-900">{user.name}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-gray-600">{user.email}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          user.role === 'admin' ? 'bg-red-100 text-red-800' :
                          user.role === 'owner' ? 'bg-blue-100 text-blue-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full">
                          Activo
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Pestaña Configuración */}
        {activeTab === 'config' && (
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Configuración del Sistema</h2>
            <div className="space-y-6">
              <div className="border border-gray-200 rounded-lg p-4">
                <h3 className="font-semibold text-gray-900 mb-2">Configuración General</h3>
                <p className="text-gray-600">Ajustes generales de la aplicación</p>
              </div>
              <div className="border border-gray-200 rounded-lg p-4">
                <h3 className="font-semibold text-gray-900 mb-2">Notificaciones</h3>
                <p className="text-gray-600">Configurar notificaciones del sistema</p>
              </div>
              <div className="border border-gray-200 rounded-lg p-4">
                <h3 className="font-semibold text-gray-900 mb-2">Respaldos</h3>
                <p className="text-gray-600">Gestionar respaldos de la base de datos</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
