'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { addDoc, collection } from 'firebase/firestore';
import { storage, db } from '@/lib/firebase';
import { FaArrowLeft, FaUpload, FaCheck, FaTimes } from 'react-icons/fa';

export default function TestUploadPage() {
  const router = useRouter();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadResult, setUploadResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setUploadResult(null);
      setError(null);
    }
  };

  const testFirebaseStorage = async () => {
    if (!selectedFile) {
      setError('Selecciona un archivo primero');
      return;
    }

    setUploading(true);
    setError(null);
    setUploadResult(null);

    try {
      console.log('🔄 Iniciando test de Firebase Storage...');
      
      // Test 1: Subir archivo
      const timestamp = Date.now();
      const fileName = `test_${timestamp}.${selectedFile.name.split('.').pop()}`;
      const storageRef = ref(storage, `test_uploads/${fileName}`);
      
      console.log('📤 Subiendo archivo:', fileName);
      const snapshot = await uploadBytes(storageRef, selectedFile);
      console.log('✅ Archivo subido:', snapshot.metadata.fullPath);
      
      // Test 2: Obtener URL de descarga
      const downloadURL = await getDownloadURL(snapshot.ref);
      console.log('✅ URL obtenida:', downloadURL);
      
      // Test 3: Guardar en Firestore
      const testDoc = {
        fileName: fileName,
        originalName: selectedFile.name,
        downloadURL: downloadURL,
        size: selectedFile.size,
        type: selectedFile.type,
        uploadedAt: new Date().toISOString()
      };
      
      const docRef = await addDoc(collection(db, 'test_uploads'), testDoc);
      console.log('✅ Documento guardado en Firestore:', docRef.id);
      
      setUploadResult(downloadURL);
      
    } catch (error) {
      console.error('❌ Error en test:', error);
      setError(error instanceof Error ? error.message : 'Error desconocido');
    } finally {
      setUploading(false);
    }
  };

  const testSimpleFirestore = async () => {
    setUploading(true);
    setError(null);
    
    try {
      console.log('🔄 Test simple de Firestore...');
      
      const testRestaurant = {
        name: 'Restaurante de Prueba',
        city: 'Managua',
        department: 'Managua',
        category: 'Restaurante',
        rating: 0,
        isActive: true,
        createdAt: new Date().toISOString()
      };
      
      const docRef = await addDoc(collection(db, 'restaurants'), testRestaurant);
      console.log('✅ Restaurante de prueba creado:', docRef.id);
      
      setUploadResult(`Restaurante creado con ID: ${docRef.id}`);
      
    } catch (error) {
      console.error('❌ Error en Firestore:', error);
      setError(error instanceof Error ? error.message : 'Error desconocido');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-400 to-orange-500 text-white">
        <div className="container mx-auto px-6 py-6">
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => router.push('/admin')}
              className="text-white hover:text-orange-200"
            >
              <FaArrowLeft className="text-xl" />
            </button>
            <h1 className="text-2xl font-bold">Test de Subida - Firebase</h1>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8 max-w-2xl">
        <div className="bg-white rounded-xl shadow-sm p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Diagnóstico de Subida de Archivos
          </h2>

          {/* Test 1: Subida de archivos */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Test 1: Subida de Imagen a Firebase Storage
            </h3>
            
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center mb-4">
              <input
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                className="hidden"
                id="file-upload"
              />
              <label
                htmlFor="file-upload"
                className="cursor-pointer flex flex-col items-center"
              >
                <FaUpload className="text-4xl text-gray-400 mb-2" />
                <p className="text-gray-600">
                  {selectedFile ? selectedFile.name : 'Seleccionar imagen'}
                </p>
              </label>
            </div>

            <button
              onClick={testFirebaseStorage}
              disabled={!selectedFile || uploading}
              className="w-full bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 text-white py-3 px-4 rounded-lg font-semibold flex items-center justify-center space-x-2"
            >
              {uploading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  <span>Subiendo...</span>
                </>
              ) : (
                <>
                  <FaUpload />
                  <span>Test Storage + Firestore</span>
                </>
              )}
            </button>
          </div>

          {/* Test 2: Solo Firestore */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Test 2: Solo Firestore (Sin imágenes)
            </h3>
            
            <button
              onClick={testSimpleFirestore}
              disabled={uploading}
              className="w-full bg-green-500 hover:bg-green-600 disabled:bg-gray-400 text-white py-3 px-4 rounded-lg font-semibold flex items-center justify-center space-x-2"
            >
              {uploading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  <span>Guardando...</span>
                </>
              ) : (
                <>
                  <FaCheck />
                  <span>Test Solo Firestore</span>
                </>
              )}
            </button>
          </div>

          {/* Resultados */}
          {uploadResult && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
              <div className="flex items-center">
                <FaCheck className="text-green-500 mr-2" />
                <div>
                  <h4 className="font-semibold text-green-900">¡Éxito!</h4>
                  <p className="text-green-800 text-sm break-all">{uploadResult}</p>
                </div>
              </div>
            </div>
          )}

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
              <div className="flex items-center">
                <FaTimes className="text-red-500 mr-2" />
                <div>
                  <h4 className="font-semibold text-red-900">Error</h4>
                  <p className="text-red-800 text-sm">{error}</p>
                </div>
              </div>
            </div>
          )}

          {/* Información */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h4 className="font-semibold text-blue-900 mb-2">Información</h4>
            <div className="text-blue-800 text-sm space-y-1">
              <p><strong>Proyecto:</strong> starrank-36199</p>
              <p><strong>Storage Bucket:</strong> starrank-36199.firebasestorage.app</p>
              <p><strong>Propósito:</strong> Diagnosticar problemas de subida</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}