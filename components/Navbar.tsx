'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FaBars, FaTimes, FaStar, FaUser, FaSignOutAlt, FaCog, FaStore } from 'react-icons/fa';
import { useAuth } from '@/contexts/AuthContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const { user, userData, signOut } = useAuth();

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex justify-between items-center py-5">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="bg-orange-400 rounded-full p-2">
              <FaStar className="text-xl text-white" />
            </div>
            <span className="text-2xl font-bold text-gray-900">
              StarRank
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-900 hover:text-orange-500 transition-colors font-medium">
              Inicio
            </Link>
            <Link href="/about" className="text-gray-900 hover:text-orange-500 transition-colors font-medium">
              Nosotros
            </Link>
            <Link href="/contact" className="text-gray-900 hover:text-orange-500 transition-colors font-medium">
              Contacto
            </Link>

            {userData?.role === 'owner' && (
              <Link href="/owner/register" className="text-orange-600 hover:text-orange-700 transition-colors font-medium flex items-center space-x-1">
                <FaStore />
                <span>Soy Propietario</span>
              </Link>
            )}
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center space-x-2 bg-orange-100 hover:bg-orange-200 text-gray-900 font-medium px-4 py-2 rounded-lg transition-colors"
                >
                  <FaUser />
                  <span>{userData?.name || user.email}</span>
                </button>
                
                {showUserMenu && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 border border-gray-200">
                    {userData?.role === 'admin' && (
                      <Link
                        href="/admin"
                        className="flex items-center space-x-2 px-4 py-2 hover:bg-gray-100 text-gray-700"
                        onClick={() => setShowUserMenu(false)}
                      >
                        <FaCog />
                        <span>Panel Admin</span>
                      </Link>
                    )}
                    {userData?.role === 'owner' && (
                      <Link
                        href="/owner/dashboard"
                        className="flex items-center space-x-2 px-4 py-2 hover:bg-gray-100 text-gray-700"
                        onClick={() => setShowUserMenu(false)}
                      >
                        <FaStore />
                        <span>Mi Restaurante</span>
                      </Link>
                    )}
                    <button
                      onClick={() => {
                        signOut();
                        setShowUserMenu(false);
                      }}
                      className="flex items-center space-x-2 px-4 py-2 hover:bg-gray-100 text-red-600 w-full text-left"
                    >
                      <FaSignOutAlt />
                      <span>Cerrar Sesión</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link href="/admin" className="text-red-600 hover:text-red-700 transition-colors font-medium flex items-center space-x-1">
                  <FaCog />
                  <span>Admin</span>
                </Link>
                <Link href="/owner/register" className="text-gray-700 hover:text-orange-500 transition-colors font-medium">
                  Soy Propietario
                </Link>
                <Link href="/login" className="bg-orange-400 hover:bg-orange-500 text-white font-medium px-6 py-2 rounded-lg transition-colors">
                  Iniciar Sesión
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-2xl text-gray-900"
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col space-y-4">
              <Link href="/" className="text-gray-900 hover:text-orange-500 transition-colors font-medium">
                Inicio
              </Link>
              <Link href="/about" className="text-gray-900 hover:text-orange-500 transition-colors font-medium">
                Nosotros
              </Link>
              <Link href="/contact" className="text-gray-900 hover:text-orange-500 transition-colors font-medium">
                Contacto
              </Link>
              <Link href="/admin" className="text-red-600 hover:text-red-700 transition-colors font-medium flex items-center space-x-1">
                <FaCog />
                <span>Admin</span>
              </Link>
              
              {user ? (
                <>
                  <div className="pt-4 border-t">
                    <p className="text-sm text-gray-600 mb-2">Hola, {userData?.name}</p>
                    {userData?.role === 'admin' && (
                      <Link href="/admin" className="block text-gray-900 hover:text-orange-500 transition-colors font-medium mb-2">
                        Panel Admin
                      </Link>
                    )}
                    {userData?.role === 'owner' && (
                      <Link href="/owner/dashboard" className="block text-gray-900 hover:text-orange-500 transition-colors font-medium mb-2">
                        Mi Restaurante
                      </Link>
                    )}
                    <button
                      onClick={signOut}
                      className="w-full text-left text-red-600 hover:text-red-700 transition-colors font-medium"
                    >
                      Cerrar Sesión
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <Link href="/owner/register" className="text-gray-900 hover:text-orange-500 transition-colors font-medium">
                    Soy Propietario
                  </Link>
                  <Link href="/login" className="bg-orange-400 hover:bg-orange-500 text-white font-medium px-6 py-2 rounded-lg transition-colors text-center">
                    Iniciar Sesión
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
