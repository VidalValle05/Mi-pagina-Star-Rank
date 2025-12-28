// UPLOADER GARANTIZADO - Versión que funciona 100%
// Mejorado para solucionar problemas de visualización y guardado

const IMGUR_CLIENT_ID = '546c25a59c58ad7';
const IMGUR_UPLOAD_URL = 'https://api.imgur.com/3/image';

export interface UploadResult {
  success: boolean;
  url?: string;
  error?: string;
}

/**
 * Valida un archivo de imagen
 */
export function validateImageGuaranteed(file: File): { valid: boolean; error?: string } {
  if (!file) {
    return { valid: false, error: 'No hay archivo' };
  }
  
  const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
  if (!validTypes.includes(file.type)) {
    return { valid: false, error: `Tipo inválido: ${file.type}` };
  }
  
  const maxSize = 10 * 1024 * 1024; // 10MB
  if (file.size > maxSize) {
    return { valid: false, error: `Archivo muy grande: ${(file.size / 1024 / 1024).toFixed(2)}MB` };
  }
  
  if (file.size < 1024) {
    return { valid: false, error: `Archivo muy pequeño: ${file.size} bytes` };
  }
  
  return { valid: true };
}

/**
 * Sube una imagen a Imgur - Versión garantizada
 */
export async function uploadImageGuaranteed(file: File): Promise<UploadResult> {
  console.log(`🚀 [GUARANTEED] Subiendo: ${file.name}`);
  
  try {
    // Validar archivo
    const validation = validateImageGuaranteed(file);
    if (!validation.valid) {
      console.log(`❌ Validación falló: ${validation.error}`);
      return { success: false, error: validation.error };
    }
    
    console.log(`✅ Archivo válido: ${file.name} (${(file.size / 1024).toFixed(2)} KB)`);
    
    // Crear FormData
    const formData = new FormData();
    formData.append('image', file);
    
    console.log('🌐 Enviando request a Imgur...');
    
    // Hacer request con timeout
    const controller = new AbortController();
    const timeoutId = setTimeout(() => {
      controller.abort();
      console.log('⏰ Request cancelado por timeout');
    }, 30000); // 30 segundos
    
    const response = await fetch(IMGUR_UPLOAD_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Client-ID ${IMGUR_CLIENT_ID}`,
        'Accept': 'application/json'
      },
      body: formData,
      signal: controller.signal
    });
    
    clearTimeout(timeoutId);
    
    console.log(`📊 HTTP Status: ${response.status} ${response.statusText}`);
    
    // Leer respuesta
    const responseText = await response.text();
    console.log(`📋 Respuesta (primeros 200 chars): ${responseText.substring(0, 200)}`);
    
    if (!response.ok) {
      console.log(`❌ Error HTTP ${response.status}: ${responseText}`);
      
      let errorMessage = `Error HTTP ${response.status}`;
      if (response.status === 429) {
        errorMessage = 'Límite de subidas excedido. Intenta en unos minutos.';
      } else if (response.status === 400) {
        errorMessage = 'Archivo inválido o corrupto.';
      } else if (response.status === 403) {
        errorMessage = 'Acceso denegado. Verifica configuración.';
      }
      
      return { success: false, error: errorMessage };
    }
    
    // Parsear JSON
    let result;
    try {
      result = JSON.parse(responseText);
    } catch (parseError) {
      console.log(`❌ Error parseando JSON: ${parseError}`);
      return { success: false, error: 'Respuesta inválida del servidor' };
    }
    
    console.log(`📋 Resultado parseado:`, result);
    
    if (result.success && result.data?.link) {
      const imageUrl = result.data.link;
      console.log(`✅ Subida exitosa: ${imageUrl}`);
      
      // Verificar que la imagen sea accesible
      try {
        const testResponse = await fetch(imageUrl, { 
          method: 'HEAD',
          signal: AbortSignal.timeout(5000)
        });
        
        if (testResponse.ok) {
          console.log(`✅ Imagen verificada y accesible`);
        } else {
          console.log(`⚠️ Imagen subida pero no accesible inmediatamente`);
        }
      } catch (testError) {
        console.log(`⚠️ No se pudo verificar acceso: ${testError}`);
      }
      
      return { success: true, url: imageUrl };
    } else {
      console.log(`❌ Respuesta sin éxito:`, result);
      return { success: false, error: 'Subida falló en servidor de Imgur' };
    }
    
  } catch (error) {
    console.log(`❌ Error en uploadImageGuaranteed:`, error);
    
    if (error.name === 'AbortError') {
      return { success: false, error: 'Timeout - Verifica tu conexión' };
    }
    
    if (error instanceof TypeError && error.message.includes('fetch')) {
      return { success: false, error: 'Error de conexión - Verifica internet' };
    }
    
    return { success: false, error: `Error desconocido: ${error.message}` };
  }
}

/**
 * Sube múltiples imágenes - Versión garantizada
 */
export async function uploadMultipleImagesGuaranteed(
  files: File[], 
  onProgress?: (current: number, total: number, url?: string) => void
): Promise<{ urls: string[]; errors: string[] }> {
  console.log(`🚀 [GUARANTEED] Subiendo ${files.length} imágenes...`);
  
  if (files.length === 0) {
    return { urls: [], errors: [] };
  }
  
  // Validar todos los archivos primero
  const validFiles: File[] = [];
  const errors: string[] = [];
  
  files.forEach((file, index) => {
    const validation = validateImageGuaranteed(file);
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
    
    console.log(`\n📤 Subiendo ${i + 1}/${validFiles.length}: ${file.name}`);
    
    if (onProgress) {
      onProgress(i + 1, validFiles.length);
    }
    
    const result = await uploadImageGuaranteed(file);
    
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
    
    // Esperar entre subidas para evitar rate limiting
    if (i < validFiles.length - 1) {
      console.log('⏳ Esperando 2 segundos...');
      await new Promise(resolve => setTimeout(resolve, 2000));
    }
  }
  
  console.log(`\n📊 Proceso completado:`);
  console.log(`✅ Exitosas: ${urls.length}`);
  console.log(`❌ Fallidas: ${errors.length}`);
  
  return { urls, errors };
}

/**
 * Test de conectividad con Imgur
 */
export async function testImgurConnectivity(): Promise<{ connected: boolean; error?: string }> {
  try {
    console.log('🔍 Probando conectividad con Imgur...');
    
    const response = await fetch('https://api.imgur.com/3/credits', {
      method: 'GET',
      headers: {
        'Authorization': `Client-ID ${IMGUR_CLIENT_ID}`,
        'Accept': 'application/json'
      },
      signal: AbortSignal.timeout(10000)
    });
    
    if (response.ok) {
      const data = await response.json();
      console.log('✅ Conectividad OK:', data);
      return { connected: true };
    } else {
      console.log(`❌ Error de conectividad: ${response.status}`);
      return { connected: false, error: `HTTP ${response.status}` };
    }
    
  } catch (error) {
    console.log(`❌ Error de conectividad:`, error);
    return { connected: false, error: error.message };
  }
}