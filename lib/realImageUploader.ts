/**
 * 🔥 SISTEMA REAL DE SUBIDA DE IMÁGENES - FIREBASE STORAGE
 * 
 * Este sistema sube las imágenes REALES del usuario a Firebase Storage
 * y devuelve las URLs permanentes para guardar en Firestore
 */

import { getStorage, ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { app } from './firebase';

// Inicializar Firebase Storage
const storage = getStorage(app);

/**
 * Sube imágenes reales a Firebase Storage
 * @param files - Array de archivos de imagen
 * @param restaurantId - ID del restaurante (para organizar las imágenes)
 * @returns Promise<string[]> - URLs de las imágenes subidas
 */
export async function uploadRealImages(files: File[], restaurantId?: string): Promise<string[]> {
  console.log('🔥 INICIANDO SUBIDA REAL DE IMÁGENES A FIREBASE STORAGE');
  console.log(`📸 Archivos a subir: ${files.length}`);
  
  if (files.length === 0) {
    console.log('⚠️ No hay archivos para subir');
    return [];
  }

  const uploadedUrls: string[] = [];
  const timestamp = Date.now();
  const restaurantFolder = restaurantId || `restaurant_${timestamp}`;

  try {
    // Subir cada imagen individualmente
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      
      console.log(`📤 Subiendo imagen ${i + 1}/${files.length}: ${file.name}`);
      console.log(`   - Tamaño: ${(file.size / 1024 / 1024).toFixed(2)} MB`);
      console.log(`   - Tipo: ${file.type}`);
      
      try {
        // Crear referencia única para la imagen
        const fileName = `${timestamp}_${i}_${file.name.replace(/[^a-zA-Z0-9.]/g, '_')}`;
        const imageRef = ref(storage, `restaurants/${restaurantFolder}/${fileName}`);
        
        console.log(`   - Referencia: restaurants/${restaurantFolder}/${fileName}`);
        
        // Subir archivo a Firebase Storage
        console.log('   - Iniciando subida...');
        const snapshot = await uploadBytes(imageRef, file);
        console.log('   - ✅ Archivo subido exitosamente');
        
        // Obtener URL de descarga permanente
        console.log('   - Obteniendo URL de descarga...');
        const downloadURL = await getDownloadURL(snapshot.ref);
        console.log(`   - ✅ URL obtenida: ${downloadURL}`);
        
        uploadedUrls.push(downloadURL);
        
      } catch (fileError) {
        console.error(`   - ❌ Error subiendo ${file.name}:`, fileError);
        
        // Si falla una imagen, continuar con las demás
        console.log('   - Continuando con la siguiente imagen...');
      }
    }
    
    console.log(`🎉 SUBIDA COMPLETADA: ${uploadedUrls.length}/${files.length} imágenes exitosas`);
    
    if (uploadedUrls.length === 0) {
      throw new Error('No se pudo subir ninguna imagen');
    }
    
    return uploadedUrls;
    
  } catch (error) {
    console.error('❌ ERROR CRÍTICO EN SUBIDA DE IMÁGENES:', error);
    
    // Si todo falla, lanzar error para que el usuario lo sepa
    throw new Error(`Error subiendo imágenes: ${error instanceof Error ? error.message : 'Error desconocido'}`);
  }
}

/**
 * Convierte archivo a Base64 como fallback
 * @param file - Archivo de imagen
 * @returns Promise<string> - String Base64
 */
export function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Error convirtiendo archivo a Base64'));
      }
    };
    
    reader.onerror = () => {
      reject(new Error('Error leyendo archivo'));
    };
    
    reader.readAsDataURL(file);
  });
}

/**
 * Sistema de subida con fallback automático
 * @param files - Array de archivos de imagen
 * @param restaurantId - ID del restaurante
 * @returns Promise<string[]> - URLs de las imágenes (Firebase Storage o Base64)
 */
export async function uploadImagesWithFallback(files: File[], restaurantId?: string): Promise<string[]> {
  console.log('🚀 SISTEMA DE SUBIDA CON FALLBACK INICIADO');
  
  try {
    // Intentar subir a Firebase Storage primero
    console.log('🔥 Intentando subida a Firebase Storage...');
    const firebaseUrls = await uploadRealImages(files, restaurantId);
    
    if (firebaseUrls.length > 0) {
      console.log('✅ Subida a Firebase Storage exitosa');
      return firebaseUrls;
    }
    
  } catch (firebaseError) {
    console.warn('⚠️ Firebase Storage falló, usando fallback Base64:', firebaseError);
  }
  
  // Fallback: Convertir a Base64
  console.log('🔄 Usando fallback Base64...');
  const base64Urls: string[] = [];
  
  for (const file of files) {
    try {
      const base64 = await fileToBase64(file);
      base64Urls.push(base64);
      console.log(`✅ Imagen convertida a Base64: ${file.name}`);
    } catch (base64Error) {
      console.error(`❌ Error convirtiendo ${file.name} a Base64:`, base64Error);
    }
  }
  
  if (base64Urls.length === 0) {
    throw new Error('No se pudo procesar ninguna imagen');
  }
  
  console.log(`✅ Fallback Base64 completado: ${base64Urls.length} imágenes`);
  return base64Urls;
}

/**
 * Valida archivos de imagen antes de subir
 * @param files - Array de archivos
 * @returns File[] - Archivos válidos
 */
export function validateImageFiles(files: File[]): File[] {
  const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
  const maxSize = 10 * 1024 * 1024; // 10MB
  
  const validFiles = files.filter(file => {
    // Verificar tipo
    if (!validTypes.includes(file.type)) {
      console.warn(`❌ Tipo inválido: ${file.name} (${file.type})`);
      return false;
    }
    
    // Verificar tamaño
    if (file.size > maxSize) {
      console.warn(`❌ Muy grande: ${file.name} (${(file.size / 1024 / 1024).toFixed(2)} MB)`);
      return false;
    }
    
    console.log(`✅ Archivo válido: ${file.name}`);
    return true;
  });
  
  return validFiles;
}