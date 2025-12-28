// Imgur Uploader MEJORADO - Versión que funciona garantizada

const IMGUR_CLIENT_ID = '546c25a59c58ad7';
const IMGUR_UPLOAD_URL = 'https://api.imgur.com/3/image';

export interface ImgurResponse {
  data: {
    id: string;
    link: string;
    deletehash: string;
    width: number;
    height: number;
    size: number;
    type: string;
  };
  success: boolean;
  status: number;
}

/**
 * Sube una imagen a Imgur con manejo robusto de errores
 */
export async function uploadImageToImgurFixed(file: File): Promise<string> {
  console.log(`🚀 [FIXED] Subiendo imagen: ${file.name}`);
  console.log(`📊 Tamaño: ${(file.size / 1024).toFixed(2)} KB`);
  console.log(`📋 Tipo: ${file.type}`);
  
  try {
    // Validar archivo
    if (!validateImageFileFixed(file)) {
      throw new Error(`Archivo inválido: ${file.name}`);
    }
    
    // Crear FormData
    const formData = new FormData();
    formData.append('image', file);
    
    console.log('🌐 Enviando a Imgur API...');
    
    // Request con configuración robusta
    const response = await fetch(IMGUR_UPLOAD_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Client-ID ${IMGUR_CLIENT_ID}`,
        'Accept': 'application/json'
      },
      body: formData
    });
    
    console.log(`📊 Status: ${response.status} ${response.statusText}`);
    
    // Leer respuesta como texto primero para debug
    const responseText = await response.text();
    console.log(`📋 Respuesta raw: ${responseText}`);
    
    if (!response.ok) {
      console.error('❌ Error HTTP:', responseText);
      
      // Errores específicos
      if (response.status === 429) {
        throw new Error('Límite de subidas excedido. Espera unos minutos e intenta de nuevo.');
      } else if (response.status === 400) {
        throw new Error('Archivo inválido. Verifica que sea una imagen válida.');
      } else if (response.status === 403) {
        throw new Error('Acceso denegado. Verifica la configuración de Imgur.');
      } else {
        throw new Error(`Error HTTP ${response.status}: ${responseText}`);
      }
    }
    
    // Parsear JSON
    let result: ImgurResponse;
    try {
      result = JSON.parse(responseText);
    } catch (parseError) {
      console.error('❌ Error parseando JSON:', parseError);
      throw new Error('Respuesta inválida del servidor');
    }
    
    console.log('📋 Respuesta parseada:', result);
    
    if (result.success && result.data?.link) {
      const imageUrl = result.data.link;
      console.log(`✅ Imagen subida exitosamente: ${imageUrl}`);
      console.log(`📊 Dimensiones: ${result.data.width}x${result.data.height}px`);
      
      return imageUrl;
    } else {
      console.error('❌ Respuesta sin éxito:', result);
      throw new Error('La subida falló en el servidor de Imgur');
    }
    
  } catch (error) {
    console.error('❌ Error completo:', error);
    
    if (error instanceof TypeError && error.message.includes('fetch')) {
      throw new Error('Error de conexión. Verifica tu internet y intenta de nuevo.');
    }
    
    throw error;
  }
}

/**
 * Sube múltiples imágenes con reintentos automáticos
 */
export async function uploadMultipleImagesFixed(files: File[]): Promise<string[]> {
  console.log(`🚀 [FIXED] Subiendo ${files.length} imágenes...`);
  
  if (files.length === 0) {
    return [];
  }
  
  // Validar archivos
  const validFiles = files.filter(file => validateImageFileFixed(file));
  
  if (validFiles.length === 0) {
    throw new Error('No hay archivos válidos para subir');
  }
  
  console.log(`📤 Subiendo ${validFiles.length} archivos válidos...`);
  
  const results: string[] = [];
  const maxRetries = 3;
  
  for (let i = 0; i < validFiles.length; i++) {
    const file = validFiles[i];
    let uploaded = false;
    let lastError: Error | null = null;
    
    // Intentar subir con reintentos
    for (let retry = 0; retry < maxRetries && !uploaded; retry++) {
      try {
        if (retry > 0) {
          console.log(`🔄 Reintento ${retry}/${maxRetries - 1} para: ${file.name}`);
          // Esperar más tiempo en cada reintento
          await new Promise(resolve => setTimeout(resolve, retry * 2000));
        }
        
        const url = await uploadImageToImgurFixed(file);
        results.push(url);
        uploaded = true;
        
        console.log(`✅ Imagen ${i + 1}/${validFiles.length} subida: ${file.name}`);
        
        // Esperar entre subidas para evitar rate limiting
        if (i < validFiles.length - 1) {
          await new Promise(resolve => setTimeout(resolve, 1500));
        }
        
      } catch (error) {
        lastError = error as Error;
        console.error(`❌ Error en intento ${retry + 1} para ${file.name}:`, error);
        
        // Si es rate limit, esperar más tiempo
        if (error.message.includes('límite') || error.message.includes('429')) {
          console.log('⏳ Rate limit detectado, esperando 10 segundos...');
          await new Promise(resolve => setTimeout(resolve, 10000));
        }
      }
    }
    
    if (!uploaded) {
      console.error(`❌ Falló completamente la subida de: ${file.name}`);
      throw new Error(`No se pudo subir ${file.name}: ${lastError?.message || 'Error desconocido'}`);
    }
  }
  
  console.log(`✅ Todas las imágenes subidas exitosamente (${results.length})`);
  return results;
}

/**
 * Validación mejorada de archivos
 */
export function validateImageFileFixed(file: File): boolean {
  // Verificar que existe
  if (!file) {
    console.warn('❌ Archivo no existe');
    return false;
  }
  
  // Verificar tipo
  const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
  if (!validTypes.includes(file.type)) {
    console.warn(`❌ Tipo inválido: ${file.type}. Válidos: ${validTypes.join(', ')}`);
    return false;
  }
  
  // Verificar tamaño (máximo 20MB)
  const maxSize = 20 * 1024 * 1024;
  if (file.size > maxSize) {
    console.warn(`❌ Archivo muy grande: ${(file.size / 1024 / 1024).toFixed(2)}MB (máximo 20MB)`);
    return false;
  }
  
  // Verificar tamaño mínimo (al menos 1KB)
  if (file.size < 1024) {
    console.warn(`❌ Archivo muy pequeño: ${file.size} bytes (mínimo 1KB)`);
    return false;
  }
  
  console.log(`✅ Archivo válido: ${file.name}`);
  return true;
}

/**
 * Función de prueba para verificar conectividad con Imgur
 */
export async function testImgurConnection(): Promise<boolean> {
  try {
    console.log('🔍 Probando conexión con Imgur...');
    
    const response = await fetch('https://api.imgur.com/3/credits', {
      method: 'GET',
      headers: {
        'Authorization': `Client-ID ${IMGUR_CLIENT_ID}`,
        'Accept': 'application/json'
      }
    });
    
    console.log(`📊 Test Status: ${response.status}`);
    
    if (response.ok) {
      const data = await response.json();
      console.log('✅ Conexión exitosa con Imgur');
      console.log('📊 Créditos disponibles:', data);
      return true;
    } else {
      console.error('❌ Error en conexión:', response.statusText);
      return false;
    }
    
  } catch (error) {
    console.error('❌ Error probando conexión:', error);
    return false;
  }
}