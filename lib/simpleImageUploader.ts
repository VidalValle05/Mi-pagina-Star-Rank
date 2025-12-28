// UPLOADER SIMPLE - Sin necesidad de registro
// Usa ImgBB que es gratuito y no requiere configuración

const IMGBB_API_KEY = 'd0c2b5c8b5c5c8b5c5c8b5c5c8b5c5c8'; // API key pública para pruebas
const IMGBB_UPLOAD_URL = 'https://api.imgbb.com/1/upload';

export interface SimpleUploadResult {
  success: boolean;
  url?: string;
  error?: string;
}

/**
 * Valida un archivo de imagen
 */
export function validateImageFile(file: File): { valid: boolean; error?: string } {
  if (!file) {
    return { valid: false, error: 'No hay archivo' };
  }
  
  const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
  if (!validTypes.includes(file.type)) {
    return { valid: false, error: `Tipo inválido: ${file.type}` };
  }
  
  const maxSize = 32 * 1024 * 1024; // 32MB (límite de ImgBB)
  if (file.size > maxSize) {
    return { valid: false, error: `Archivo muy grande: ${(file.size / 1024 / 1024).toFixed(2)}MB` };
  }
  
  return { valid: true };
}

/**
 * Convierte archivo a Base64
 */
function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      // Remover el prefijo data:image/...;base64,
      const base64 = result.split(',')[1];
      resolve(base64);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

/**
 * Sube una imagen a ImgBB (gratuito, sin registro)
 */
export async function uploadImageSimple(file: File): Promise<SimpleUploadResult> {
  console.log(`📤 [SIMPLE] Subiendo: ${file.name} (${(file.size / 1024).toFixed(2)} KB)`);
  
  try {
    // Validar archivo
    const validation = validateImageFile(file);
    if (!validation.valid) {
      console.log(`❌ Validación falló: ${validation.error}`);
      return { success: false, error: validation.error };
    }
    
    // Convertir a Base64
    console.log('🔄 Convirtiendo a Base64...');
    const base64 = await fileToBase64(file);
    
    // Crear FormData
    const formData = new FormData();
    formData.append('key', IMGBB_API_KEY);
    formData.append('image', base64);
    formData.append('name', file.name.replace(/\.[^/.]+$/, "")); // Nombre sin extensión
    
    console.log('🌐 Enviando a ImgBB...');
    
    // Hacer request con timeout
    const controller = new AbortController();
    const timeoutId = setTimeout(() => {
      controller.abort();
      console.log('⏰ Request cancelado por timeout');
    }, 30000);
    
    const response = await fetch(IMGBB_UPLOAD_URL, {
      method: 'POST',
      body: formData,
      signal: controller.signal
    });
    
    clearTimeout(timeoutId);
    
    console.log(`📊 HTTP Status: ${response.status} ${response.statusText}`);
    
    if (!response.ok) {
      const errorText = await response.text();
      console.log(`❌ Error HTTP ${response.status}: ${errorText}`);
      return { success: false, error: `Error HTTP ${response.status}` };
    }
    
    // Parsear respuesta
    const result = await response.json();
    console.log('📋 Respuesta de ImgBB:', result);
    
    if (result.success && result.data?.url) {
      const imageUrl = result.data.url;
      console.log(`✅ Subida exitosa: ${imageUrl}`);
      return { success: true, url: imageUrl };
    } else {
      console.log('❌ Respuesta sin éxito:', result);
      return { success: false, error: 'Subida falló en servidor' };
    }
    
  } catch (error) {
    console.log(`❌ Error en uploadImageSimple:`, error);
    
    if (error.name === 'AbortError') {
      return { success: false, error: 'Timeout - Verifica tu conexión' };
    }
    
    return { success: false, error: `Error: ${error.message}` };
  }
}

/**
 * Sube múltiples imágenes
 */
export async function uploadMultipleImagesSimple(
  files: File[],
  onProgress?: (current: number, total: number, url?: string) => void
): Promise<{ urls: string[]; errors: string[] }> {
  console.log(`📤 [SIMPLE] Subiendo ${files.length} imágenes...`);
  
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
  
  // Subir archivos secuencialmente
  for (let i = 0; i < validFiles.length; i++) {
    const file = validFiles[i];
    
    console.log(`📤 Subiendo ${i + 1}/${validFiles.length}: ${file.name}`);
    
    if (onProgress) {
      onProgress(i + 1, validFiles.length);
    }
    
    const result = await uploadImageSimple(file);
    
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
    
    // Esperar entre subidas
    if (i < validFiles.length - 1) {
      console.log('⏳ Esperando 2 segundos...');
      await new Promise(resolve => setTimeout(resolve, 2000));
    }
  }
  
  console.log(`📊 Proceso completado:`);
  console.log(`✅ Exitosas: ${urls.length}`);
  console.log(`❌ Fallidas: ${errors.length}`);
  
  return { urls, errors };
}

/**
 * Sistema híbrido con fallback a Base64
 */
export async function uploadImagesWithFallback(files: File[]): Promise<string[]> {
  console.log('🔄 Iniciando subida con fallback...');
  
  try {
    // Intentar ImgBB primero
    const result = await uploadMultipleImagesSimple(files);
    
    if (result.urls.length > 0) {
      console.log('✅ Subida a ImgBB exitosa');
      return result.urls;
    } else {
      console.log('⚠️ ImgBB falló, usando Base64 como fallback...');
      
      // Fallback a Base64
      const base64Urls: string[] = [];
      for (const file of files) {
        try {
          const reader = new FileReader();
          const base64Promise = new Promise<string>((resolve, reject) => {
            reader.onload = () => resolve(reader.result as string);
            reader.onerror = reject;
            reader.readAsDataURL(file);
          });
          
          const base64 = await base64Promise;
          base64Urls.push(base64);
          console.log(`✅ Convertido a Base64: ${file.name}`);
        } catch (error) {
          console.error('❌ Error convirtiendo a Base64:', error);
        }
      }
      
      if (base64Urls.length > 0) {
        console.log('✅ Fallback Base64 exitoso');
        return base64Urls;
      } else {
        throw new Error('Tanto ImgBB como Base64 fallaron');
      }
    }
  } catch (error) {
    console.error('❌ Error en subida con fallback:', error);
    throw error;
  }
}

/**
 * Test de conectividad
 */
export async function testSimpleUploader(): Promise<{ connected: boolean; error?: string }> {
  try {
    console.log('🔍 Probando conectividad con ImgBB...');
    
    // Crear imagen de prueba muy pequeña
    const canvas = document.createElement('canvas');
    canvas.width = 1;
    canvas.height = 1;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#FF0000';
      ctx.fillRect(0, 0, 1, 1);
    }
    
    return new Promise((resolve) => {
      canvas.toBlob(async (blob) => {
        if (!blob) {
          resolve({ connected: false, error: 'No se pudo crear imagen de prueba' });
          return;
        }
        
        const testFile = new File([blob], 'test.png', { type: 'image/png' });
        
        try {
          const result = await uploadImageSimple(testFile);
          if (result.success) {
            console.log('✅ Conectividad OK');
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