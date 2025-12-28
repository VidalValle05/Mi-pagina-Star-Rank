// CLOUDINARY UPLOADER - Alternativa gratuita y confiable a Firebase Storage
// Cloudinary ofrece 25GB gratis y es muy estable para aplicaciones web

const CLOUDINARY_CLOUD_NAME = 'starrank-nicaragua';
const CLOUDINARY_UPLOAD_PRESET = 'starrank_restaurants';
const CLOUDINARY_UPLOAD_URL = `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`;

export interface CloudinaryUploadResult {
  success: boolean;
  url?: string;
  publicId?: string;
  error?: string;
}

/**
 * Valida un archivo de imagen antes de subir
 */
export function validateImageFile(file: File): { valid: boolean; error?: string } {
  if (!file) {
    return { valid: false, error: 'No hay archivo' };
  }
  
  const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
  if (!validTypes.includes(file.type)) {
    return { valid: false, error: `Tipo inválido: ${file.type}. Usa JPG, PNG, GIF o WebP` };
  }
  
  const maxSize = 10 * 1024 * 1024; // 10MB
  if (file.size > maxSize) {
    return { valid: false, error: `Archivo muy grande: ${(file.size / 1024 / 1024).toFixed(2)}MB. Máximo 10MB` };
  }
  
  if (file.size < 1024) {
    return { valid: false, error: `Archivo muy pequeño: ${file.size} bytes` };
  }
  
  return { valid: true };
}

/**
 * Sube una imagen a Cloudinary
 */
export async function uploadImageToCloudinary(file: File): Promise<CloudinaryUploadResult> {
  console.log(`📤 [CLOUDINARY] Subiendo: ${file.name} (${(file.size / 1024).toFixed(2)} KB)`);
  
  try {
    // Validar archivo
    const validation = validateImageFile(file);
    if (!validation.valid) {
      console.log(`❌ Validación falló: ${validation.error}`);
      return { success: false, error: validation.error };
    }
    
    // Crear FormData
    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', CLOUDINARY_UPLOAD_PRESET);
    formData.append('folder', 'restaurants'); // Organizar en carpeta
    formData.append('quality', 'auto'); // Optimización automática
    formData.append('fetch_format', 'auto'); // Formato automático (WebP cuando sea posible)
    
    console.log('🌐 Enviando a Cloudinary...');
    
    // Hacer request con timeout
    const controller = new AbortController();
    const timeoutId = setTimeout(() => {
      controller.abort();
      console.log('⏰ Request cancelado por timeout');
    }, 30000); // 30 segundos
    
    const response = await fetch(CLOUDINARY_UPLOAD_URL, {
      method: 'POST',
      body: formData,
      signal: controller.signal
    });
    
    clearTimeout(timeoutId);
    
    console.log(`📊 HTTP Status: ${response.status} ${response.statusText}`);
    
    if (!response.ok) {
      const errorText = await response.text();
      console.log(`❌ Error HTTP ${response.status}: ${errorText}`);
      
      let errorMessage = `Error HTTP ${response.status}`;
      if (response.status === 400) {
        errorMessage = 'Archivo inválido o configuración incorrecta';
      } else if (response.status === 401) {
        errorMessage = 'Error de autenticación con Cloudinary';
      } else if (response.status === 413) {
        errorMessage = 'Archivo muy grande para Cloudinary';
      }
      
      return { success: false, error: errorMessage };
    }
    
    // Parsear respuesta
    const result = await response.json();
    console.log('📋 Respuesta de Cloudinary:', result);
    
    if (result.secure_url) {
      const imageUrl = result.secure_url;
      console.log(`✅ Subida exitosa: ${imageUrl}`);
      
      return {
        success: true,
        url: imageUrl,
        publicId: result.public_id
      };
    } else {
      console.log('❌ Respuesta sin URL:', result);
      return { success: false, error: 'No se recibió URL de la imagen' };
    }
    
  } catch (error) {
    console.log(`❌ Error en uploadImageToCloudinary:`, error);
    
    if (error.name === 'AbortError') {
      return { success: false, error: 'Timeout - Verifica tu conexión' };
    }
    
    if (error instanceof TypeError && error.message.includes('fetch')) {
      return { success: false, error: 'Error de conexión - Verifica internet' };
    }
    
    return { success: false, error: `Error: ${error.message}` };
  }
}

/**
 * Sube múltiples imágenes a Cloudinary
 */
export async function uploadMultipleImagesToCloudinary(
  files: File[],
  onProgress?: (current: number, total: number, url?: string) => void
): Promise<{ urls: string[]; errors: string[] }> {
  console.log(`📤 [CLOUDINARY] Subiendo ${files.length} imágenes...`);
  
  if (files.length === 0) {
    return { urls: [], errors: [] };
  }
  
  // Validar archivos
  const validFiles: File[] = [];
  const errors: string[] = [];
  
  files.forEach((file, index) => {
    const validation = validateImageFile(file);
    if (validation.valid) {
      validFiles.push(file);
    } else {
      errors.push(`Archivo ${index + 1} (${file.name}): ${validation.error}`);
    }
  });
  
  if (validFiles.length === 0) {
    console.log('❌ No hay archivos válidos para subir');
    return { urls: [], errors };
  }
  
  console.log(`📤 Subiendo ${validFiles.length} archivos válidos...`);
  
  const urls: string[] = [];
  
  // Subir archivos secuencialmente para evitar límites
  for (let i = 0; i < validFiles.length; i++) {
    const file = validFiles[i];
    
    console.log(`📤 Subiendo ${i + 1}/${validFiles.length}: ${file.name}`);
    
    if (onProgress) {
      onProgress(i + 1, validFiles.length);
    }
    
    const result = await uploadImageToCloudinary(file);
    
    if (result.success && result.url) {
      urls.push(result.url);
      console.log(`✅ Imagen ${i + 1} completada: ${result.url}`);
      
      if (onProgress) {
        onProgress(i + 1, validFiles.length, result.url);
      }
    } else {
      const errorMsg = `Imagen ${i + 1} (${file.name}): ${result.error}`;
      errors.push(errorMsg);
      console.log(`❌ ${errorMsg}`);
    }
    
    // Esperar entre subidas para evitar límites
    if (i < validFiles.length - 1) {
      console.log('⏳ Esperando 1 segundo...');
      await new Promise(resolve => setTimeout(resolve, 1000));
    }
  }
  
  console.log(`📊 Proceso completado:`);
  console.log(`✅ Exitosas: ${urls.length}`);
  console.log(`❌ Fallidas: ${errors.length}`);
  
  return { urls, errors };
}

/**
 * Convierte imagen a Base64 como fallback local
 */
export async function convertImageToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      resolve(result);
    };
    reader.onerror = () => reject(new Error('Error leyendo archivo'));
    reader.readAsDataURL(file);
  });
}

/**
 * Sistema híbrido: Cloudinary + Base64 fallback
 */
export async function uploadImagesHybrid(files: File[]): Promise<string[]> {
  console.log('🔄 Iniciando subida híbrida...');
  
  try {
    // Intentar Cloudinary primero
    const cloudinaryResult = await uploadMultipleImagesToCloudinary(files);
    
    if (cloudinaryResult.urls.length > 0) {
      console.log('✅ Subida a Cloudinary exitosa');
      return cloudinaryResult.urls;
    } else {
      console.log('⚠️ Cloudinary falló, usando Base64 como fallback...');
      
      // Fallback a Base64 (solo para desarrollo/pruebas)
      const base64Urls: string[] = [];
      for (const file of files) {
        try {
          const base64 = await convertImageToBase64(file);
          base64Urls.push(base64);
        } catch (error) {
          console.error('❌ Error convirtiendo a Base64:', error);
        }
      }
      
      if (base64Urls.length > 0) {
        console.log('✅ Fallback Base64 exitoso');
        return base64Urls;
      } else {
        throw new Error('Tanto Cloudinary como Base64 fallaron');
      }
    }
  } catch (error) {
    console.error('❌ Error en subida híbrida:', error);
    throw error;
  }
}

/**
 * Test de conectividad con Cloudinary
 */
export async function testCloudinaryConnectivity(): Promise<{ connected: boolean; error?: string }> {
  try {
    console.log('🔍 Probando conectividad con Cloudinary...');
    
    // Crear una imagen de prueba muy pequeña (1x1 pixel)
    const canvas = document.createElement('canvas');
    canvas.width = 1;
    canvas.height = 1;
    const ctx = canvas.getContext('2d');
    ctx?.fillRect(0, 0, 1, 1);
    
    return new Promise((resolve) => {
      canvas.toBlob(async (blob) => {
        if (!blob) {
          resolve({ connected: false, error: 'No se pudo crear imagen de prueba' });
          return;
        }
        
        const testFile = new File([blob], 'test.png', { type: 'image/png' });
        
        try {
          const result = await uploadImageToCloudinary(testFile);
          if (result.success) {
            console.log('✅ Conectividad con Cloudinary OK');
            resolve({ connected: true });
          } else {
            console.log('❌ Error de conectividad:', result.error);
            resolve({ connected: false, error: result.error });
          }
        } catch (error) {
          console.log('❌ Error de conectividad:', error);
          resolve({ connected: false, error: error.message });
        }
      }, 'image/png');
    });
    
  } catch (error) {
    console.log('❌ Error probando conectividad:', error);
    return { connected: false, error: error.message };
  }
}