'use client';

import { useState } from 'react';
import { uploadMultipleImagesFixed, testImgurConnection, validateImageFileFixed } from '@/lib/fixedImgurUploader';

export default function TestUploadFixed() {
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [uploading, setUploading] = useState(false);
  const [results, setResults] = useState<string[]>([]);
  const [logs, setLogs] = useState<string[]>([]);
  const [connectionStatus, setConnectionStatus] = useState<boolean | null>(null);

  const addLog = (message: string) => {
    const timestamp = new Date().toLocaleTimeString();
    const logEntry = `[${timestamp}] ${message}`;
    setLogs(prev => [...prev, logEntry]);
    console.log(message);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    
    if (files.length === 0) return;
    
    addLog(`📁 ${files.length} archivo(s) seleccionado(s)`);
    
    // Validar archivos
    const validFiles = files.filter(file => {
      const isValid = validateImageFileFixed(file);
      if (!isValid) {
        addLog(`❌ Archivo inválido: ${file.name}`);
      } else {
        addLog(`✅ Archivo válido: ${file.name} (${(file.size / 1024).toFixed(2)} KB)`);
      }
      return isValid;
    });
    
    setSelectedFiles(validFiles);
    addLog(`📊 ${validFiles.length} archivos válidos listos para subir`);
  };

  const testConnection = async () => {
    addLog('🔍 Probando conexión con Imgur...');
    setConnectionStatus(null);
    
    try {
      const isConnected = await testImgurConnection();
      setConnectionStatus(isConnected);
      
      if (isConnected) {
        addLog('✅ Conexión con Imgur exitosa');
      } else {
        addLog('❌ Error de conexión con Imgur');
      }
    } catch (error) {
      addLog(`❌ Error probando conexión: ${error}`);
      setConnectionStatus(false);
    }
  };

  const uploadImages = async () => {
    if (selectedFiles.length === 0) {
      alert('Por favor selecciona imágenes primero');
      return;
    }
    
    setUploading(true);
    setResults([]);
    addLog('🚀 Iniciando subida de imágenes...');
    
    try {
      const urls = await uploadMultipleImagesFixed(selectedFiles);
      setResults(urls);
      addLog(`✅ Todas las imágenes subidas exitosamente (${urls.length})`);
      
      urls.forEach((url, index) => {
        addLog(`📸 Imagen ${index + 1}: ${url}`);
      });
      
    } catch (error) {
      addLog(`❌ Error subiendo imágenes: ${error}`);
      alert(`Error: ${error}`);
    } finally {
      setUploading(false);
    }
  };

  const clearLogs = () => {
    setLogs([]);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-6 max-w-4xl">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">
          🧪 Test de Subida Mejorado
        </h1>
        
        {/* Test de Conexión */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <h2 className="text-xl font-bold mb-4">🔍 Test de Conexión</h2>
          
          <button
            onClick={testConnection}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg mr-4"
          >
            🔍 Probar Conexión con Imgur
          </button>
          
          {connectionStatus !== null && (
            <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
              connectionStatus 
                ? 'bg-green-100 text-green-800' 
                : 'bg-red-100 text-red-800'
            }`}>
              {connectionStatus ? '✅ Conectado' : '❌ Sin conexión'}
            </span>
          )}
        </div>
        
        {/* Selección de Archivos */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <h2 className="text-xl font-bold mb-4">📁 Seleccionar Imágenes</h2>
          
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleFileSelect}
            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-orange-50 file:text-orange-700 hover:file:bg-orange-100"
          />
          
          {selectedFiles.length > 0 && (
            <div className="mt-4">
              <p className="text-sm text-gray-600 mb-2">
                {selectedFiles.length} archivo(s) seleccionado(s):
              </p>
              <ul className="text-xs text-gray-500 space-y-1">
                {selectedFiles.map((file, index) => (
                  <li key={index}>
                    {index + 1}. {file.name} ({(file.size / 1024).toFixed(2)} KB)
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
        
        {/* Botón de Subida */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <h2 className="text-xl font-bold mb-4">🚀 Subir Imágenes</h2>
          
          <button
            onClick={uploadImages}
            disabled={uploading || selectedFiles.length === 0}
            className={`px-6 py-3 rounded-lg font-semibold ${
              uploading || selectedFiles.length === 0
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-orange-500 hover:bg-orange-600 text-white'
            }`}
          >
            {uploading ? '⏳ Subiendo...' : '🚀 Subir a Imgur'}
          </button>
        </div>
        
        {/* Resultados */}
        {results.length > 0 && (
          <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
            <h2 className="text-xl font-bold mb-4">✅ Resultados</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {results.map((url, index) => (
                <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
                  <img
                    src={url}
                    alt={`Imagen ${index + 1}`}
                    className="w-full h-32 object-cover"
                  />
                  <div className="p-2">
                    <p className="text-xs text-gray-600 break-all">{url}</p>
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-blue-500 hover:text-blue-700"
                    >
                      Ver imagen completa
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        
        {/* Logs */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold">📋 Logs</h2>
            <button
              onClick={clearLogs}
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