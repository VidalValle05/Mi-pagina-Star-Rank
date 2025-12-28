'use client';

import { useState } from 'react';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';

const IMGUR_CLIENT_ID = '546c25a59c58ad7';
const IMGUR_UPLOAD_URL = 'https://api.imgur.com/3/image';

export default function AdminSimple() {
  const [formData, setFormData] = useState({
    name: '',
    city: 'Managua',
    department: 'Managua',
    category: 'Restaurante',
    description: ''
  });
  
  const [selectedImages, setSelectedImages] = useState<File[]>([]);
  const [uploading, setUploading] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);

  const addLog = (message: string) => {
    const timestamp = new Date().toLocaleTimeString();
    const logEntry = `[${timestamp}] ${message}`;
    setLogs(prev => [...prev, logEntry]);
    console.log(message);
  };

  const validateImage = (file: File): boolean => {
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      addLog(`❌ Tipo inválido: ${file.type}`);
      return false;
    }
    
    const maxSize = 20 * 1024 * 1024; // 20MB
    if (file.size > maxSize) {
      addLog(`❌ Archivo muy grande: ${(file.size / 1024 / 1024).toFixed(2)}MB`);
      return false;
    }
    
    addLog(`✅ Archivo válido: ${file.name}`);
    return true;
  };

  const uploadToImgur = async (file: File): Promise<string> => {
    addLog(`📤 Subiendo: ${file.name}`);
    
    const formData = new FormData();
    formData.append('image', file);
    
    const response = await fetch(IMGUR_UPLOAD_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Client-ID ${IMGUR_CLIENT_ID}`,
        'Accept': 'application/json'
      },
      body: formData
    });
    
    addLog(`📊 Status: ${response.status}`);
    
    if (!response.ok) {
      const errorText = await response.text();
      addLog(`❌ Error HTTP: ${errorText}`);
      throw new Error(`HTTP ${response.status}: ${errorText}`);
    }
    
    const result = await response.json();
    addLog(`📋 Respuesta: ${JSON.stringify(result, null, 2)}`);
    
    if (result.success && result.data?.link) {
      addLog(`✅ Subida exitosa: ${result.data.link}`);
      return result.data.link;
    } else {
      throw new Error('Respuesta inválida de Imgur');
    }
  };

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    
    if (files.length === 0) return;
    
    addLog(`📁 ${files.length} archivo(s) seleccionado(s)`);
    
    const validFiles = files.filter(validateImage);
    setSelectedImages(validFiles);
    
    addLog(`📊 ${validFiles.length} archivos válidos`);
  };

  const createRestaurant = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name.trim()) {
      alert('El nombre es requerido');
      return;
    }
    
    setUploading(true);
    addLog('🚀 Iniciando creación de restaurante...');
    
    try {
      let imageUrls: string[] = [];
      
      // Subir imágenes si hay
      if (selectedImages.length > 0) {
        addLog(`📸 Subiendo ${selectedImages.length} imágenes...`);
        
        for (let i = 0; i < selectedImages.length; i++) {
          const file = selectedImages[i];
          
          try {
            const url = await uploadToImgur(file);
            imageUrls.push(url);
            addLog(`✅ Imagen ${i + 1} subida: ${url}`);
            
            // Esperar entre subidas
            if (i < selectedImages.length - 1) {
              addLog('⏳ Esperando 1 segundo...');
              await new Promise(resolve => setTimeout(resolve, 1000));
            }
          } catch (error) {
            addLog(`❌ Error subiendo imagen ${i + 1}: ${error}`);
            throw error;
          }
        }
      }
      
      // Crear restaurante en Firebase
      const restaurantData = {
        name: formData.name.trim(),
        address: 'Dirección de prueba',
        phone: '+505 0000-0000',
        city: formData.city,
        department: formData.department,
        category: formData.category,
        type: formData.category,
        description: formData.description.trim() || 'Descripción de prueba',
        rating: 0,
        priceRange: '$$',
        openingHours: 'Lunes a Domingo: 8:00 - 22:00',
        websiteUrl: '',
        hasReservations: false,
        hasDelivery: false,
        hasWifi: false,
        hasParking: false,
        imageUrl: imageUrls[0] || '',
        imageUrls: imageUrls,
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        mapsQuery: 'Managua, Nicaragua'
      };
      
      addLog('💾 Guardando en Firebase...');
      const docRef = await addDoc(collection(db, 'restaurants'), restaurantData);
      
      addLog(`✅ Restaurante creado con ID: ${docRef.id}`);
      addLog(`📸 Con ${imageUrls.length} imágenes`);
      
      // Reset form
      setFormData({
        name: '',
        city: 'Managua',
        department: 'Managua',
        category: 'Restaurante',
        description: ''
      });
      setSelectedImages([]);
      
      alert('✅ Restaurante creado exitosamente!');
      
    } catch (error) {
      addLog(`❌ Error: ${error}`);
      alert(`Error: ${error}`);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-6 max-w-4xl">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">
          🛠️ Panel Admin Simplificado
        </h1>
        
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <h2 className="text-xl font-bold mb-4">➕ Crear Restaurante</h2>
          
          <form onSubmit={createRestaurant} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nombre del Restaurante *
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                placeholder="Ej: Restaurante Prueba"
                required
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Ciudad
                </label>
                <select
                  value={formData.city}
                  onChange={(e) => setFormData({...formData, city: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                >
                  <option value="Managua">Managua</option>
                  <option value="León">León</option>
                  <option value="Granada">Granada</option>
                  <option value="Masaya">Masaya</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Categoría
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({...formData, category: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                >
                  <option value="Restaurante">Restaurante</option>
                  <option value="Bar">Bar</option>
                  <option value="Cafetería">Cafetería</option>
                  <option value="Comida Rápida">Comida Rápida</option>
                </select>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Descripción
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                rows={3}
                placeholder="Descripción del restaurante..."
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Imágenes
              </label>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleImageSelect}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
              {selectedImages.length > 0 && (
                <p className="text-sm text-gray-600 mt-2">
                  {selectedImages.length} imagen(es) seleccionada(s)
                </p>
              )}
            </div>
            
            <button
              type="submit"
              disabled={uploading}
              className={`w-full py-3 px-4 rounded-lg font-semibold ${
                uploading
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-orange-500 hover:bg-orange-600 text-white'
              }`}
            >
              {uploading ? '⏳ Creando...' : '➕ Crear Restaurante'}
            </button>
          </form>
        </div>
        
        {/* Logs */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold">📋 Logs del Proceso</h2>
            <button
              onClick={() => setLogs([])}
              className="text-sm text-gray-500 hover:text-gray-700"
            >
              🗑️ Limpiar
            </button>
          </div>
          
          <div className="bg-black text-green-400 p-4 rounded-lg font-mono text-sm max-h-96 overflow-y-auto">
            {logs.length === 0 ? (
              <p className="text-gray-500">No hay logs aún...</p>
            ) : (
              logs.map((log, index) => (
                <div key={index}>{log}</div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}