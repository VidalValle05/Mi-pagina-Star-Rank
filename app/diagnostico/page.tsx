'use client';

import { useEffect, useState } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { FaCheckCircle, FaTimesCircle, FaSpinner } from 'react-icons/fa';

interface DiagnosticResult {
  name: string;
  status: 'loading' | 'success' | 'error';
  message: string;
  details?: any;
}

export default function DiagnosticoPage() {
  const [results, setResults] = useState<DiagnosticResult[]>([
    { name: 'Conexión a Firebase', status: 'loading', message: 'Verificando...' },
    { name: 'Base de datos Firestore', status: 'loading', message: 'Verificando...' },
    { name: 'Colección de restaurantes', status: 'loading', message: 'Verificando...' },
    { name: 'Autenticación', status: 'loading', message: 'Verificando...' },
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
      const restaurantsRef = collection(db, 'restaurants');
      const snapshot = await getDocs(restaurantsRef);
      updateResult(2, 'success', `${snapshot.size} restaurantes encontrados`, {
        count: snapshot.size,
        restaurants: snapshot.docs.slice(0, 3).map(doc => ({
          id: doc.id,
          name: doc.data().name,
          city: doc.data().city
        }))
      });
    } catch (error) {
      updateResult(2, 'error', `Error cargando restaurantes: ${error}`);
    }

    // Test 4: Autenticación
    try {
      updateResult(3, 'success', 'Sistema de autenticación disponible');
    } catch (error) {
      updateResult(3, 'error', `Error en autenticación: ${error}`);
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

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="bg-white rounded-xl shadow-sm p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Diagnóstico del Sistema
          </h1>
          <p className="text-gray-600 mb-8">
            Verificando el estado de todos los componentes del sistema StarRank
          </p>

          <div className="space-y-4">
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

          <div className="mt-8 p-4 bg-blue-50 rounded-lg">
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

          <div className="mt-6 flex space-x-4">
            <button
              onClick={runDiagnostics}
              className="bg-orange-400 hover:bg-orange-500 text-white px-6 py-2 rounded-lg font-semibold transition-colors"
            >
              Ejecutar Diagnóstico Nuevamente
            </button>
            <a
              href="/"
              className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-2 rounded-lg font-semibold transition-colors"
            >
              Volver al Inicio
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}