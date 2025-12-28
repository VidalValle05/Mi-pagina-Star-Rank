'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter, useParams } from 'next/navigation';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Restaurant } from '@/types';
import { FaArrowLeft, FaSave, FaTrash, FaPlus, FaImage } from 'react-icons/fa';

export default function EditRestaurantPage() {
  const { userData, loading } = useAuth();
  const router = useRouter();
  const params = useParams();
  const restaurantId = params.id as string;
  
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [loadingData, setLoadingData] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingImages, setUploadingImages] = useState(false);
  
  // Form data
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    phone: '',
    city: 'Managua',
    department: 'Managua',
    category: 'Restaurante',
    description: '',
    priceRange: '$$',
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
  const [currentImages, setCurrentImages] = useState<string[]>([]);

  useEffect(() => {
    if (loading) return;
    
    if (!userData || userData.email !== 'angelvidal878@gmail.com') {
      router.push('/admin/login');
      return;
    }
    
    loadRestaurant();
  }, [userData, loading, restaurantId]);

  const loadRestaurant = async () => {
    try {
      setLoadingData(true);
      
      const docRef = doc(db, 'restaurants', restaurantId);
      const docSnap = await getDoc(docRef);
      
      if (!docSnap.exists()) {
        alert('❌ Restaurante no encontrado');
        router.push('/admin');
        return;
      }
      
      const data = { id: docSnap.id, ...docSnap.data() } as Restaurant;
      setRestaurant(data);
      
      // Llenar formulario con datos existentes
      setFormData({
        name: data.name || '',
        address: data.address || '',
        phone: data.phone || '',
        city: data.city || 'Managua',
        department: data.department || 'Managua',
        category: data.category || 'Restaurante',
        description: data.description || '',
        priceRange: data.priceRange || '$$',
        openingHours: data.openingHours || 'Lunes a Domingo: 8:00 - 22:00',
        websiteUrl: data.websiteUrl || '',
        hasReservations: data.hasReservations || false,
        hasDelivery: data.hasDelivery || false,
        hasWifi: data.hasWifi || false,
        hasParking: data.hasParking || false
      });
      
      // Configurar imágenes actuales - filtrar URLs válidas
      const validImages = (data.imageUrls || []).filter((url: string) => 
        url && typeof url === 'string' && url.trim() && url.startsWith('http')
      );
      setCurrentImages(validImages);
      
      console.log(`📸 Imágenes cargadas para edición: ${validImages.length}`);
      validImages.forEach((url, index) => {
        console.log(`   ${index + 1}. ${url}`);
      });
      
    } catch (error) {
      console.error('Error cargando restaurante:', error);
      alert('❌ Error cargando restaurante');
    } finally {
      setLoadingData(false);
    }
  };

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    // Validar archivos - SIMPLE
    const validFiles = files.filter(file => {
      const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
      return validTypes.includes(file.type) && file.size <= 10 * 1024 * 1024;
    });
    
    if (validFiles.length === 0) {
      alert('❌ No se seleccionaron archivos de imagen válidos');
      return;
    }
    
    if (validFiles.length !== files.length) {
      alert(`⚠️ Se omitieron ${files.length - validFiles.length} archivos inválidos.`);
    }

    setSelectedImages(validFiles);
    
    // Crear URLs de preview
    const previewUrls = validFiles.map(file => URL.createObjectURL(file));
    setImagePreviewUrls(previewUrls);
    
    console.log(`📸 ${validFiles.length} imágenes nuevas seleccionadas`);
  };

  const removeCurrentImage = (index: number) => {
    const newImages = currentImages.filter((_, i) => i !== index);
    setCurrentImages(newImages);
  };

  const removeNewImage = (index: number) => {
    const newImages = selectedImages.filter((_, i) => i !== index);
    const newPreviews = imagePreviewUrls.filter((_, i) => i !== index);
    
    setSelectedImages(newImages);
    setImagePreviewUrls(newPreviews);
  };

  const saveRestaurant = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    
    try {
      console.log('💾 Guardando cambios del restaurante...');
      
      // Validar campos requeridos
      if (!formData.name.trim()) {
        alert('❌ El nombre del restaurante es requerido');
        return;
      }

      let finalImageUrls = [...currentImages];

      // Si hay imágenes nuevas, subirlas
      if (selectedImages.length > 0) {
        console.log(`🎯 PROCESANDO ${selectedImages.length} IMÁGENES REALES PARA EDICIÓN (GARANTIZADO)...`);
        setUploadingImages(true);
        
        try {
          // Importar el sistema directo que SIEMPRE funciona
          const { uploadRealImagesGuaranteed } = await import('@/lib/directImageUploader');
          
          // Procesar imágenes reales del usuario
          console.log(`📤 Procesando ${selectedImages.length} imágenes reales para edición...`);
          const realImageUrls = await uploadRealImagesGuaranteed(selectedImages);
          
          console.log('🎉 IMÁGENES REALES PROCESADAS PARA EDICIÓN (GARANTIZADO):');
          realImageUrls.forEach((url, index) => {
            const isPlaceholder = url.includes('Error cargando imagen');
            const type = isPlaceholder ? 'Placeholder' : 'Imagen Real (Base64)';
            const size = Math.round(url.length / 1024);
            console.log(`   ${index + 1}. ${type} (${size} KB)`);
          });
          
          // Verificar que tengamos URLs válidas
          if (realImageUrls.length === 0) {
            throw new Error('No se generaron URLs válidas para edición');
          }
          
          finalImageUrls = [...finalImageUrls, ...realImageUrls];
          console.log(`✅ ${realImageUrls.length} imágenes reales agregadas al restaurante`);
          
        } catch (imageError) {
          console.error('❌ ERROR PROCESANDO IMÁGENES REALES:', imageError);
          const errorMessage = imageError instanceof Error ? imageError.message : 'Error desconocido';
          alert(`❌ Error procesando imágenes: ${errorMessage}`);
          
          // No continuar si falla el procesamiento de imágenes
          return;
        } finally {
          setUploadingImages(false);
        }
      }

      // Actualizar documento en Firestore
      const updateData = {
        name: formData.name.trim(),
        address: formData.address.trim(),
        phone: formData.phone.trim(),
        city: formData.city,
        department: formData.department,
        category: formData.category,
        type: formData.category,
        description: formData.description.trim(),
        priceRange: formData.priceRange,
        openingHours: formData.openingHours.trim(),
        websiteUrl: formData.websiteUrl?.trim() || '',
        hasReservations: formData.hasReservations,
        hasDelivery: formData.hasDelivery,
        hasWifi: formData.hasWifi,
        hasParking: formData.hasParking,
        imageUrl: finalImageUrls[0] || '',
        imageUrls: finalImageUrls,
        updatedAt: new Date().toISOString(),
        mapsQuery: formData.address.trim()
      };

      await updateDoc(doc(db, 'restaurants', restaurantId), updateData);
      
      console.log('✅ Restaurante actualizado exitosamente');
      alert('✅ Restaurante actualizado exitosamente');
      
      // Limpiar imágenes nuevas
      setSelectedImages([]);
      setImagePreviewUrls([]);
      
      // Recargar datos del restaurante actual
      await loadRestaurant();
      
      // Redirigir al panel de admin para ver los cambios
      setTimeout(() => {
        router.push('/admin');
      }, 1000);
      
    } catch (error) {
      console.error('❌ Error guardando restaurante:', error);
      alert('❌ Error guardando cambios');
    } finally {
      setSaving(false);
    }
  };

  if (loading || loadingData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-400 mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando restaurante...</p>
        </div>
      </div>
    );
  }

  if (!restaurant) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Restaurante no encontrado</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => router.push('/admin')}
                className="flex items-center space-x-2 text-gray-700 hover:text-orange-500 transition-colors"
              >
                <FaArrowLeft />
                <span>Volver al Panel</span>
              </button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Editar Restaurante</h1>
                <p className="text-gray-600">{restaurant.name}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Formulario */}
      <div className="container mx-auto px-4 py-8">
        <form onSubmit={saveRestaurant} className="max-w-4xl mx-auto">
          {/* Galería de Imágenes */}
          <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center space-x-2">
              <FaImage />
              <span>Galería de Fotos</span>
            </h2>
            
            {/* Imágenes Actuales */}
            {currentImages.length > 0 && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-700 mb-3">Imágenes Actuales</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {currentImages.map((url, index) => (
                    <div key={index} className="relative group">
                      <img
                        src={url}
                        alt={`Imagen ${index + 1}`}
                        className="w-full h-32 object-cover rounded-lg"
                        onError={(e) => {
                          console.error('Error cargando imagen:', url);
                          e.currentTarget.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI2VlZSIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTQiIGZpbGw9IiM5OTkiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5JbWFnZW4gbm8gZGlzcG9uaWJsZTwvdGV4dD48L3N2Zz4=';
                        }}
                      />
                      <button
                        type="button"
                        onClick={() => removeCurrentImage(index)}
                        className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <FaTrash className="text-xs" />
                      </button>
                      {index === 0 && (
                        <div className="absolute bottom-2 left-2 bg-orange-500 text-white text-xs px-2 py-1 rounded">
                          Principal
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {/* Nuevas Imágenes */}
            {imagePreviewUrls.length > 0 && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-700 mb-3">Nuevas Imágenes</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {imagePreviewUrls.map((url, index) => (
                    <div key={index} className="relative group">
                      <img
                        src={url}
                        alt={`Nueva imagen ${index + 1}`}
                        className="w-full h-32 object-cover rounded-lg border-2 border-green-300"
                      />
                      <button
                        type="button"
                        onClick={() => removeNewImage(index)}
                        className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <FaTrash className="text-xs" />
                      </button>
                      <div className="absolute bottom-2 left-2 bg-green-500 text-white text-xs px-2 py-1 rounded">
                        Nueva
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {/* Botón Agregar Imágenes */}
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleImageSelect}
                className="hidden"
                id="imageInput"
              />
              <label
                htmlFor="imageInput"
                className="cursor-pointer flex flex-col items-center space-y-2"
              >
                <FaPlus className="text-3xl text-gray-400" />
                <span className="text-gray-600">Subir imágenes desde tu dispositivo</span>
                <span className="text-sm text-gray-500">JPG, PNG, GIF, WebP (máx. 10MB cada una)</span>
              </label>
            </div>
          </div>

          {/* Información Básica */}
          <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Información Básica</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nombre del Restaurante *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400 focus:border-transparent"
                  placeholder="Nombre del restaurante"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Teléfono
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400 focus:border-transparent"
                  placeholder="8888-8888"
                />
              </div>
              
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Dirección
                </label>
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) => setFormData({...formData, address: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400 focus:border-transparent"
                  placeholder="Dirección completa"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Ciudad
                </label>
                <select
                  value={formData.city}
                  onChange={(e) => setFormData({...formData, city: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400 focus:border-transparent"
                >
                  <option value="Managua">Managua</option>
                  <option value="León">León</option>
                  <option value="Granada">Granada</option>
                  <option value="Masaya">Masaya</option>
                  <option value="Chinandega">Chinandega</option>
                  <option value="Matagalpa">Matagalpa</option>
                  <option value="Estelí">Estelí</option>
                  <option value="Jinotega">Jinotega</option>
                  <option value="Nueva Segovia">Nueva Segovia</option>
                  <option value="Madriz">Madriz</option>
                  <option value="Boaco">Boaco</option>
                  <option value="Chontales">Chontales</option>
                  <option value="Río San Juan">Río San Juan</option>
                  <option value="Rivas">Rivas</option>
                  <option value="Carazo">Carazo</option>
                  <option value="RACCS">RACCS</option>
                  <option value="RACCN">RACCN</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Departamento
                </label>
                <select
                  value={formData.department}
                  onChange={(e) => setFormData({...formData, department: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400 focus:border-transparent"
                >
                  <option value="Managua">Managua</option>
                  <option value="León">León</option>
                  <option value="Granada">Granada</option>
                  <option value="Masaya">Masaya</option>
                  <option value="Chinandega">Chinandega</option>
                  <option value="Matagalpa">Matagalpa</option>
                  <option value="Estelí">Estelí</option>
                  <option value="Jinotega">Jinotega</option>
                  <option value="Nueva Segovia">Nueva Segovia</option>
                  <option value="Madriz">Madriz</option>
                  <option value="Boaco">Boaco</option>
                  <option value="Chontales">Chontales</option>
                  <option value="Río San Juan">Río San Juan</option>
                  <option value="Rivas">Rivas</option>
                  <option value="Carazo">Carazo</option>
                  <option value="RACCS">RACCS</option>
                  <option value="RACCN">RACCN</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Categoría
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({...formData, category: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400 focus:border-transparent"
                >
                  <option value="Restaurante">Restaurante</option>
                  <option value="Comida Rápida">Comida Rápida</option>
                  <option value="Cafetería">Cafetería</option>
                  <option value="Bar">Bar</option>
                  <option value="Panadería">Panadería</option>
                  <option value="Pizzería">Pizzería</option>
                  <option value="Mariscos">Mariscos</option>
                  <option value="Comida Internacional">Comida Internacional</option>
                  <option value="Comida Típica">Comida Típica</option>
                  <option value="Buffet">Buffet</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Rango de Precios
                </label>
                <select
                  value={formData.priceRange}
                  onChange={(e) => setFormData({...formData, priceRange: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400 focus:border-transparent"
                >
                  <option value="$">$ (Económico)</option>
                  <option value="$$">$$ (Moderado)</option>
                  <option value="$$$">$$$ (Caro)</option>
                  <option value="$$$$">$$$$ (Muy Caro)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Información Adicional */}
          <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Información Adicional</h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Descripción
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400 focus:border-transparent"
                  placeholder="Describe el restaurante, su ambiente, especialidades..."
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Horarios de Atención
                </label>
                <input
                  type="text"
                  value={formData.openingHours}
                  onChange={(e) => setFormData({...formData, openingHours: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400 focus:border-transparent"
                  placeholder="Lunes a Domingo: 8:00 - 22:00"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Sitio Web (opcional)
                </label>
                <input
                  type="url"
                  value={formData.websiteUrl}
                  onChange={(e) => setFormData({...formData, websiteUrl: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400 focus:border-transparent"
                  placeholder="https://www.ejemplo.com"
                />
              </div>
            </div>
          </div>

          {/* Servicios Disponibles */}
          <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Servicios Disponibles</h2>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.hasReservations}
                  onChange={(e) => setFormData({...formData, hasReservations: e.target.checked})}
                  className="w-5 h-5 text-orange-400 border-gray-300 rounded focus:ring-orange-400"
                />
                <span className="text-gray-700">Reservas</span>
              </label>
              
              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.hasDelivery}
                  onChange={(e) => setFormData({...formData, hasDelivery: e.target.checked})}
                  className="w-5 h-5 text-orange-400 border-gray-300 rounded focus:ring-orange-400"
                />
                <span className="text-gray-700">Delivery</span>
              </label>
              
              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.hasWifi}
                  onChange={(e) => setFormData({...formData, hasWifi: e.target.checked})}
                  className="w-5 h-5 text-orange-400 border-gray-300 rounded focus:ring-orange-400"
                />
                <span className="text-gray-700">WiFi</span>
              </label>
              
              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.hasParking}
                  onChange={(e) => setFormData({...formData, hasParking: e.target.checked})}
                  className="w-5 h-5 text-orange-400 border-gray-300 rounded focus:ring-orange-400"
                />
                <span className="text-gray-700">Estacionamiento</span>
              </label>
            </div>
          </div>

          {/* Botones de Acción */}
          <div className="flex items-center justify-end space-x-4">
            <button
              type="button"
              onClick={() => router.push('/admin')}
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={saving || uploadingImages}
              className="bg-orange-400 hover:bg-orange-500 text-white px-6 py-3 rounded-lg flex items-center space-x-2 font-semibold transition-colors disabled:opacity-50"
            >
              {saving || uploadingImages ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  <span>{uploadingImages ? 'Subiendo imágenes...' : 'Guardando...'}</span>
                </>
              ) : (
                <>
                  <FaSave />
                  <span>Guardar Cambios</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}