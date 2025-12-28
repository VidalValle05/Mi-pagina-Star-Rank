'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import { FaCog, FaUser, FaArrowLeft } from 'react-icons/fa';

export default function AdminSetupPage() {
  const [email] = useState('angelvidal878@gmail.com');
  const [password, setPassword] = useState('valle123');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const createAdminUser = async () => {
    setLoading(true);
    setError('');
    setSuccess(false);

    try {
      console.log('🔧 Creando usuario administrador...');
      
      // Crear usuario en Firebase Auth
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      
      console.log('✅ Usuario creado en Auth:', user.uid);

      // Crear documento en Firestore
      await setDoc(doc(db, 'users', user.uid), {
        email: user.email,
        name: 'Administrador',
        role: 'admin',
        createdAt: new Date().toISOString(),
        isActive: true
      });
      
      console.log('✅ Documento de usuario creado en Firestore');
      
      setSuccess(true);
      
      // Redirigir al login después de 2 segundos
      setTimeout(() => {
        router.push('/admin/login');
      }, 2000);
      
    } catch (error: any) {
      console.error('❌ Error creando usuario:', error);
      
      if (error.code === 'auth/email-already-in-use') {
        setError('El usuario ya existe. Puedes intentar hacer login directamente.');
      } else if (error.code === 'auth/weak-password') {
        setError('La contraseña es muy débil. Usa al menos 6 caracteres.');
      } else {
        setError(error.message || 'Error creando usuario');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50 flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full mx-4">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="bg-gradient-to-r from-orange-400 to-red-500 rounded-full p-4 w-20 h-20 mx-auto mb-4 flex items-center justify-center">
            <FaUser className="text-3xl text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Configuración Inicial
          </h1>
          <p className="text-gray-600">
            Crear usuario administrador
          </p>
        </div>

        {success ? (
          <div className="text-center">
            <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-6">
              <div className="text-green-600 text-4xl mb-4">✅</div>
              <h3 className="text-lg font-semibold text-green-900 mb-2">
                ¡Usuario Creado Exitosamente!
              </h3>
              <p className="text-green-800 text-sm">
                El usuario administrador ha sido configurado correctamente.
              </p>
            </div>
            <p className="text-gray-600 text-sm">
              Redirigiendo al login en unos segundos...
            </p>
          </div>
        ) : (
          <>
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                <p className="text-red-800 text-sm">{error}</p>
              </div>
            )}

            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email del Administrador
                </label>
                <input
                  type="email"
                  value={email}
                  disabled
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-600"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Contraseña
                </label>
                <input
                  type="text"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                  placeholder="Contraseña para el administrador"
                />
              </div>
            </div>

            <button
              onClick={createAdminUser}
              disabled={loading}
              className="w-full bg-gradient-to-r from-orange-400 to-red-500 hover:from-orange-500 hover:to-red-600 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed mb-4"
            >
              {loading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Creando usuario...
                </div>
              ) : (
                'Crear Usuario Administrador'
              )}
            </button>

            <div className="text-center">
              <button
                onClick={() => router.push('/admin/login')}
                className="text-orange-600 hover:text-orange-800 font-medium"
              >
                ¿Ya tienes cuenta? Ir al Login
              </button>
            </div>
          </>
        )}

        {/* Botón volver */}
        <div className="mt-6 text-center">
          <button
            onClick={() => router.push('/')}
            className="text-gray-600 hover:text-gray-800 font-medium flex items-center justify-center space-x-2 mx-auto"
          >
            <FaArrowLeft />
            <span>Volver al inicio</span>
          </button>
        </div>
      </div>
    </div>
  );
}