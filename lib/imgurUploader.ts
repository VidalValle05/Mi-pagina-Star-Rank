/**
 * 🎯 SISTEMA IMGUR - IGUAL QUE LA APP MÓVIL
 * 
 * Este sistema sube imágenes reales a Imgur y devuelve URLs como:
 * https://i.imgur.com/cBAeR1X.jpeg
 * 
 * EXACTAMENTE igual que funciona en tu app móvil
 */

/**
 * Sube imagen real a Imgur (mismo sistema que la app móvil)
 * @param file - Archivo de imagen real del usuario
 * @returns Promise<string> - URL de Imgur (https://i.imgur.com/...)
 */
async function uploadToImgur(file: File): Promise<string> {
  console.log(`📤 Subiendo ${file.name} a Imgur (como en la app móvil)...`);
  
  try {
    // Convertir archivo a Base64 (igual que la app móvil)
    const base64 = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          // Remover el prefijo "data:image/...;base64,"
          const base64Data = reader.result.split(',')[1];
          resolve(base64Data);
        } else {
          reject(new Error('Error leyendo archivo'));
        }
      };
      reader.onerror = () => reject(new Error('Error leyendo archivo'));
      reader.readAsDataURL(file);
    });
    
    console.log(`   - Archivo convertido a Base64: ${file.name}`);
    
    // Subir a Imgur usando API pública (igual que la app móvil)
    const formData = new FormData();
    formData.append('image', base64);
    formData.append('type', 'base64');
    
    console.log(`   - Enviando a Imgur...`);
    
    const response = await fetch('https://api.imgur.com/3/image', {
      method: 'POST',
      headers: {
        'Authorization': 'Client-ID 546c25a59c58ad7', // Client ID público
      },
      body: formData
    });
    
    if (!response.ok) {
      throw new Error(`Imgur API error: ${response.status}`);
    }
    
    const data = await response.json();
    
    if (!data.success) {
      throw new Error('Imgur upload failed');
    }
    
    // Obtener URL directa de la imagen (igual que la app móvil)
    const imgurUrl = data.data.link;
    console.log(`✅ Subida exitosa a Imgur: ${imgurUrl}`);
    
    return imgurUrl;
    
  } catch (error) {
    console.error(`❌ Error subiendo ${file.name} a Imgur:`, error);
    throw error;
  }
}

/**
 * Valida que el archivo sea una imagen válida
 * @param file - Archivo a validar
 * @returns boolean - true si es válido
 */
export function validateImageFile(file: File): boolean {
  const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
  const maxSize = 10 * 1024 * 1024; // 10MB (límite de Imgur)
  
  // Verificar tipo
  if (!validTypes.includes(file.type)) {
    console.warn(`❌ Tipo inválido: ${file.name} (${file.type})`);
    return false;
  }
  
  // Verificar tamaño
  if (file.size > maxSize) {
    console.warn(`❌ Archivo muy grande: ${file.name} (${(file.size / 1024 / 1024).toFixed(2)} MB)`);
    return false;
  }
  
  console.log(`✅ Archivo válido: ${file.name}`);
  return true;
}

/**
 * Procesa múltiples imágenes reales y las sube a Imgur
 * @param files - Array de archivos de imagen reales
 * @returns Promise<string[]> - Array de URLs de Imgur
 */
export async function uploadImagesToImgur(files: File[]): Promise<string[]> {
  console.log('🎯 SUBIENDO IMÁGENES REALES A IMGUR (COMO EN LA APP MÓVIL)');
  console.log(`📸 Total de archivos recibidos: ${files.length}`);
  
  if (files.length === 0) {
    console.log('⚠️ No hay archivos para procesar');
    return [];
  }
  
  // Filtrar archivos válidos
  console.log('🔍 Validando archivos...');
  const validFiles = files.filter(validateImageFile);
  
  if (validFiles.length === 0) {
    throw new Error('No hay archivos de imagen válidos para subir a Imgur');
  }
  
  if (validFiles.length !== files.length) {
    const invalidCount = files.length - validFiles.length;
    console.warn(`⚠️ Se omitieron ${invalidCount} archivos inválidos`);
  }
  
  console.log(`✅ ${validFiles.length} archivos válidos para subir a Imgur`);
  
  // Subir cada archivo a Imgur
  const imgurUrls: string[] = [];
  
  for (let i = 0; i < validFiles.length; i++) {
    const file = validFiles[i];
    
    try {
      console.log(`\n📤 Subiendo imagen ${i + 1}/${validFiles.length}: ${file.name}`);
      console.log(`   - Tamaño: ${(file.size / 1024 / 1024).toFixed(2)} MB`);
      console.log(`   - Tipo: ${file.type}`);
      
      const imgurUrl = await uploadToImgur(file);
      imgurUrls.push(imgurUrl);
      
      console.log(`✅ Imagen ${i + 1} subida exitosamente a Imgur`);
      
    } catch (error) {
      console.error(`❌ Error subiendo ${file.name}:`, error);
      
      // Si falla una imagen, continuar con las demás
      console.log(`⚠️ Continuando con la siguiente imagen...`);
    }
  }
  
  if (imgurUrls.length === 0) {
    throw new Error('No se pudo subir ninguna imagen a Imgur');
  }
  
  console.log(`\n🎉 SUBIDA A IMGUR COMPLETADA: ${imgurUrls.length}/${validFiles.length} imágenes exitosas`);
  
  // Mostrar resumen
  imgurUrls.forEach((url, index) => {
    console.log(`   ${index + 1}. ${url}`);
  });
  
  return imgurUrls;
}

/**
 * Sistema con fallback: Imgur primero, Base64 si falla
 * @param files - Array de archivos de imagen del usuario
 * @returns Promise<string[]> - URLs de Imgur o Base64
 */
export async function uploadImagesWithImgurFallback(files: File[]): Promise<string[]> {
  console.log('🚀 SISTEMA IMGUR CON FALLBACK (COMO LA APP MÓVIL)');
  
  if (files.length === 0) {
    console.log('⚠️ No hay archivos para subir');
    return [];
  }
  
  try {
    // Intentar subir a Imgur primero (como la app móvil)
    console.log('📤 Intentando subida a Imgur...');
    const imgurUrls = await uploadImagesToImgur(files);
    
    if (imgurUrls.length > 0) {
      console.log('✅ Subida a Imgur exitosa (como en la app móvil)');
      return imgurUrls;
    }
    
  } catch (imgurError) {
    console.warn('⚠️ Imgur falló, usando fallback Base64:', imgurError);
  }
  
  // Fallback: Convertir a Base64
  console.log('🔄 Usando fallback Base64...');
  const base64Urls: string[] = [];
  
  for (const file of files) {
    if (!validateImageFile(file)) continue;
    
    try {
      const base64 = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
          if (typeof reader.result === 'string') {
            resolve(reader.result);
          } else {
            reject(new Error('Error convirtiendo a Base64'));
          }
        };
        reader.onerror = () => reject(new Error('Error leyendo archivo'));
        reader.readAsDataURL(file);
      });
      
      base64Urls.push(base64);
      console.log(`✅ ${file.name} convertido a Base64`);
      
    } catch (base64Error) {
      console.error(`❌ Error con ${file.name}:`, base64Error);
    }
  }
  
  if (base64Urls.length === 0) {
    throw new Error('No se pudo procesar ninguna imagen');
  }
  
  console.log(`✅ Fallback Base64 completado: ${base64Urls.length} imágenes`);
  return base64Urls;
}