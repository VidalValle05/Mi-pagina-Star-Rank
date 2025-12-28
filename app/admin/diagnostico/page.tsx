'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { collection, getDocs, doc, setDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { FaCheckCircle, FaTimesCircle, FaSpinner, FaArrowLeft } from 'react-icons/fa';

interface DiagnosticResult {
  name: string;
  status: 'loading' | 'success' | 'error';
  message: string;
  details?: any;
}

export default function AdminDiagnosticoPage() {
  const router = useRouter();
  const [results, setResults] = useState<DiagnosticResult[]>([
    { name: 'Conexión a Firebase', status: 'loading', message: 'Verificando...' },
    { name: 'Base de datos Firestore', status: 'loading', message: 'Verificando...' },
    { name: 'Colección de restaurantes', status: 'loading', message: 'Verificando...' },
    { name: 'Colección de usuarios', status: 'loading', message: 'Verificando...' },
    { name: 'Permisos de escritura', status: 'loading', message: 'Verificando...' },
  ]);

  useEffect(() => {
    runDiagnostics();
  }, []);

  const updateResult = (index: number, status: 'success' | 'error', message: string, details?: any) => {
    setResults(prev => prev.map((result, i) => 
      i === index ? { ...result, status, message, details } : result
    ));
  };

  const runDiagnostics = async () => {
    // Test 1: Conexión a Firebase
    try {
      if (db) {
        updateResult(0, 'success', 'Firebase conectado correctamente');
      } else {
        updateResult(0, 'error', 'No se pudo conectar a Firebase');
      }
    } catch (error) {
      updateResult(0, 'error', `Error: ${error}`);
    }

    // Test 2: Base de datos Firestore
    try {
      const testCollection = collection(db, 'test');
      updateResult(1, 'success', 'Firestore accesible');
    } catch (error) {
      updateResult(1, 'error', `Error accediendo a Firestore: ${error}`);
    }

    // Test 3: Colección de restaurantes
    try {
      console.log('🔍 Probando acceso a restaurantes...');
      const restaurantsRef = collection(db, 'restaurants');
      const snapshot = await getDocs(restaurantsRef);
      
      const sampleRestaurants = snapshot.docs.slice(0, 3).map(doc => ({
        id: doc.id,
        name: doc.data().name,
        city: doc.data().city
      }));
      
      updateResult(2, 'success', `${snapshot.size} restaurantes encontrados`, {
        count: snapshot.size,
        samples: sampleRestaurants
      });
    } catch (error) {
      console.error('❌ Error cargando restaurantes:', error);
      updateResult(2, 'error', `Error cargando restaurantes: ${error}`);
    }

    // Test 4: Colección de usuarios
    try {
      console.log('🔍 Probando acceso a usuarios...');
      const usersRef = collection(db, 'users');
      const snapshot = await getDocs(usersRef);
      updateResult(3, 'success', `${snapshot.size} usuarios encontrados`, {
        count: snapshot.size
      });
    } catch (error) {
      console.error('❌ Error cargando usuarios:', error);
      updateResult(3, 'error', `Error cargando usuarios: ${error}`);
    }

    // Test 5: Permisos de escritura
    try {
      console.log('🔍 Probando permisos de escritura...');
      const testDoc = doc(db, 'test', 'admin_test');
      await setDoc(testDoc, {
        timestamp: new Date().toISOString(),
        test: 'admin_diagnostico'
      });
      updateResult(4, 'success', 'Permisos de escritura funcionando');
    } catch (error) {
      console.error('❌ Error en permisos de escritura:', error);
      updateResult(4, 'error', `Error en permisos: ${error}`);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'loading':
        return <FaSpinner className="animate-spin text-blue-500" />;
      case 'success':
        return <FaCheckCircle className="text-green-500" />;
      case 'error':
        return <FaTimesCircle className="text-red-500" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'loading':
        return 'border-blue-200 bg-blue-50';
      case 'success':
        return 'border-green-200 bg-green-50';
      case 'error':
        return 'border-red-200 bg-red-50';
      default:
        return 'border-gray-200 bg-gray-50';
    }
  };

  const allTestsComplete = results.every(r => r.status !== 'loading');
  const hasErrors = results.some(r => r.status === 'error');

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
            <h1 className="text-2xl font-bold">Diagnóstico del Panel Admin</h1>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8 max-w-4xl">
        <div className="bg-white rounded-xl shadow-sm p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Diagnóstico de Conectividad
          </h2>
          <p className="text-gray-600 mb-8">
            Verificando el estado de todos los componentes necesarios para el panel de administrador
          </p>

          <div className="space-y-4 mb-8">
            {results.map((result, index) => (
              <div
                key={index}
                className={`border rounded-lg p-4 ${getStatusColor(result.status)}`}
              >
                <div className="flex items-center space-x-3">
                  {getStatusIcon(result.status)}
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">
                      {result.name}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {result.message}
                    </p>
                    {result.details && (
                      <div className="mt-2 p-2 bg-white rounded border">
                        <pre className="text-xs text-gray-700 overflow-x-auto">
                          {JSON.stringify(result.details, null, 2)}
                        </pre>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Resumen */}
          {allTestsComplete && (
            <div className={`p-4 rounded-lg mb-6 ${
              hasErrors ? 'bg-red-50 border border-red-200' : 'bg-green-50 border border-green-200'
            }`}>
              <h3 className={`font-semibold mb-2 ${
                hasErrors ? 'text-red-900' : 'text-green-900'
              }`}>
                {hasErrors ? '⚠️ Problemas Detectados' : '✅ Todos los Tests Pasaron'}
              </h3>
              <p className={`text-sm ${
                hasErrors ? 'text-red-800' : 'text-green-800'
              }`}>
                {hasErrors 
                  ? 'Se encontraron problemas que pueden afectar el funcionamiento del panel.'
                  : 'El panel de administrador está funcionando correctamente.'
                }
              </p>
            </div>
          )}

          {/* Información del Sistema */}
          <div className="p-4 bg-blue-50 rounded-lg mb-6">
            <h3 className="font-semibold text-blue-900 mb-2">
              Información del Sistema
            </h3>
            <div className="text-sm text-blue-800 space-y-1">
              <p><strong>Proyecto Firebase:</strong> starrank-36199</p>
              <p><strong>Entorno:</strong> Desarrollo</p>
              <p><strong>URL:</strong> {typeof window !== 'undefined' ? window.location.origin : 'N/A'}</p>
              <p><strong>Timestamp:</strong> {new Date().toLocaleString()}</p>
            </div>
          </div>

          {/* Botones de acción */}
          <div className="flex space-x-4">
            <button
              onClick={runDiagnostics}
              className="bg-orange-400 hover:bg-orange-500 text-white px-6 py-2 rounded-lg font-semibold transition-colors"
            >
              Ejecutar Diagnóstico Nuevamente
            </button>
            <button
              onClick={() => router.push('/admin')}
              className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-2 rounded-lg font-semibold transition-colors"
            >
              Volver al Panel Admin
            </button>
            {!hasErrors && (
              <button
                onClick={() => window.location.reload()}
                className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg font-semibold transition-colors"
              >
                Recargar Panel
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}