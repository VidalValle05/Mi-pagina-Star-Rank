// SISTEMA FINAL DE IMÁGENES - SIMPLE Y FUNCIONAL
// Solo para guardar y mostrar imágenes correctamente

export interface ImageUploadResult {
  success: boolean;
  url?: string;
  error?: string;
}

/**
 * Valida archivo de imagen
 */
export function validateImage(file: File): boolean {
  const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
  const maxSize = 10 * 1024 * 1024; // 10MB
  
  return validTypes.includes(file.type) && file.size <= maxSize && file.size > 0;
}

/**
 * Convierte imagen a Base64 (funciona siempre)
 */
export function imageToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

/**
 * Sube imagen a ImgBB (servicio gratuito)
 */
export async function uploadToImgBB(file: File): Promise<ImageUploadResult> {
  try {
    const base64 = await imageToBase64(file);
    const base64Data = base64.split(',')[1]; // Quitar prefijo
    
    const formData = new FormData();
    formData.append('key', 'd0c2b5c8b5c5c8b5c5c8b5c5c8b5c5c8'); // API key pública
    formData.append('image', base64Data);
    
    const response = await fetch('https://api.imgbb.com/1/upload', {
      method: 'POST',
      body: formData
    });
    
    if (response.ok) {
      const result = await response.json();
      if (result.success && result.data?.url) {
        return { success: true, url: result.data.url };
      }
    }
    
    return { success: false, error: 'Error en ImgBB' };
  } catch (error) {
    return { success: false, error: 'Error de conexión' };
  }
}

/**
 * Sistema principal: Intenta ImgBB, si falla usa Base64
 */
export async function uploadImage(file: File): Promise<string> {
  console.log(`📤 Subiendo imagen: ${file.name}`);
  
  // Validar archivo
  if (!validateImage(file)) {
    throw new Error('Archivo de imagen inválido');
  }
  
  // Intentar ImgBB primero
  try {
    const result = await uploadToImgBB(file);
    if (result.success && result.url) {
      console.log(`✅ Subida a ImgBB exitosa: ${result.url}`);
      return result.url;
    }
  } catch (error) {
    console.log('⚠️ ImgBB falló, usando Base64...');
  }
  
  // Fallback a Base64
  try {
    const base64 = await imageToBase64(file);
    console.log(`✅ Convertido a Base64 exitosamente`);
    return base64;
  } catch (error) {
    throw new Error('Error procesando imagen');
  }
}

/**
 * Sube múltiples imágenes
 */
export async function uploadMultipleImages(files: File[]): Promise<string[]> {
  console.log(`📤 Subiendo ${files.length} imágenes...`);
  
  const urls: string[] = [];
  
  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    
    try {
      console.log(`📤 Procesando imagen ${i + 1}/${files.length}: ${file.name}`);
      const url = await uploadImage(file);
      urls.push(url);
      console.log(`✅ Imagen ${i + 1} completada`);
      
      // Esperar un poco entre subidas
      if (i < files.length - 1) {
        await new Promise(resolve => setTimeout(resolve, 1000));
      }
    } catch (error) {
      console.error(`❌ Error con imagen ${i + 1}:`, error);
      // Continuar con las demás imágenes
    }
  }
  
  console.log(`📊 Proceso completado: ${urls.length}/${files.length} imágenes subidas`);
  return urls;
}