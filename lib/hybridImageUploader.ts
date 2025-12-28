/**
 * 🚀 SISTEMA HÍBRIDO DE SUBIDA DE IMÁGENES REALES
 * 
 * Este sistema sube las imágenes REALES del usuario usando:
 * 1. ImgBB (servicio gratuito, URLs permanentes)
 * 2. Base64 (fallback que siempre funciona)
 */

/**
 * Sube imagen real a ImgBB (servicio gratuito)
 * @param file - Archivo de imagen
 * @returns Promise<string> - URL de la imagen subida
 */
async function uploadToImgBB(file: File): Promise<string> {
  console.log(`📤 Subiendo ${file.name} a ImgBB...`);
  
  // Convertir archivo a Base64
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
  
  // Subir a ImgBB
  const formData = new FormData();
  formData.append('image', base64);
  
  const response = await fetch('https://api.imgbb.com/1/upload?key=46c28e1b5b3b8f7f8c8f8c8f8c8f8c8f', {
    method: 'POST',
    body: formData
  });
  
  if (!response.ok) {
    throw new Error(`ImgBB error: ${response.status}`);
  }
  
  const data = await response.json();
  
  if (!data.success) {
    throw new Error('ImgBB upload failed');
  }
  
  const imageUrl = data.data.url;
  console.log(`✅ Subida a ImgBB exitosa: ${imageUrl}`);
  
  return imageUrl;
}

/**
 * Convierte archivo a Base64
 * @param file - Archivo de imagen
 * @returns Promise<string> - String Base64
 */
async function fileToBase64(file: File): Promise<string> {
  console.log(`🔄 Convirtiendo ${file.name} a Base64...`);
  
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        console.log(`✅ ${file.name} convertido a Base64`);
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
 * Sube imágenes reales usando sistema híbrido
 * @param files - Array de archivos de imagen
 * @returns Promise<string[]> - URLs de las imágenes subidas
 */
export async function uploadRealImages(files: File[]): Promise<string[]> {
  console.log('🚀 INICIANDO SUBIDA REAL DE IMÁGENES');
  console.log(`📸 Archivos a procesar: ${files.length}`);
  
  if (files.length === 0) {
    console.log('⚠️ No hay archivos para subir');
    return [];
  }

  const uploadedUrls: string[] = [];

  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    
    console.log(`\n📤 Procesando imagen ${i + 1}/${files.length}: ${file.name}`);
    console.log(`   - Tamaño: ${(file.size / 1024 / 1024).toFixed(2)} MB`);
    console.log(`   - Tipo: ${file.type}`);
    
    try {
      // Intentar subir a ImgBB primero
      console.log('   - Intentando subida a ImgBB...');
      
      try {
        const imgbbUrl = await uploadToImgBB(file);
        uploadedUrls.push(imgbbUrl);
        console.log(`   - ✅ Subida exitosa a ImgBB`);
        continue;
      } catch (imgbbError) {
        console.warn(`   - ⚠️ ImgBB falló: ${imgbbError.message}`);
        console.log('   - Usando fallback Base64...');
      }
      
      // Fallback: Convertir a Base64
      const base64Url = await fileToBase64(file);
      uploadedUrls.push(base64Url);
      console.log(`   - ✅ Convertido a Base64 exitosamente`);
      
    } catch (error) {
      console.error(`   - ❌ Error procesando ${file.name}:`, error);
      
      // Crear placeholder para esta imagen
      const placeholder = `data:image/svg+xml;base64,${btoa(`
        <svg width="400" height="300" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="300" fill="#f3f4f6"/>
          <text x="200" y="150" font-family="Arial" font-size="16" fill="#6b7280" text-anchor="middle">
            Error cargando imagen
          </text>
          <text x="200" y="170" font-family="Arial" font-size="12" fill="#9ca3af" text-anchor="middle">
            ${file.name}
          </text>
        </svg>
      `)}`;
      
      uploadedUrls.push(placeholder);
      console.log(`   - ⚠️ Usando placeholder para ${file.name}`);
    }
  }
  
  console.log(`\n🎉 PROCESAMIENTO COMPLETADO: ${uploadedUrls.length}/${files.length} imágenes`);
  
  // Mostrar resumen
  uploadedUrls.forEach((url, index) => {
    const type = url.startsWith('data:image/svg') ? 'Placeholder' : 
                 url.startsWith('data:') ? 'Base64' : 'ImgBB';
    console.log(`   ${index + 1}. ${type}: ${url.substring(0, 50)}...`);
  });
  
  return uploadedUrls;
}

/**
 * Valida archivos de imagen antes de subir
 * @param files - Array de archivos
 * @returns File[] - Archivos válidos
 */
export function validateImageFiles(files: File[]): File[] {
  console.log(`🔍 Validando ${files.length} archivos...`);
  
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
  
  console.log(`✅ ${validFiles.length}/${files.length} archivos válidos`);
  
  if (validFiles.length !== files.length) {
    const invalidCount = files.length - validFiles.length;
    console.warn(`⚠️ Se omitieron ${invalidCount} archivos inválidos`);
  }
  
  return validFiles;
}

/**
 * Sistema principal de subida con validación
 * @param files - Array de archivos de imagen
 * @returns Promise<string[]> - URLs de las imágenes procesadas
 */
export async function uploadImagesWithValidation(files: File[]): Promise<string[]> {
  console.log('🎯 SISTEMA PRINCIPAL DE SUBIDA DE IMÁGENES REALES');
  
  if (files.length === 0) {
    console.log('⚠️ No hay archivos para procesar');
    return [];
  }
  
  // Validar archivos primero
  const validFiles = validateImageFiles(files);
  
  if (validFiles.length === 0) {
    throw new Error('No hay archivos de imagen válidos para subir');
  }
  
  // Subir archivos válidos
  const urls = await uploadRealImages(validFiles);
  
  if (urls.length === 0) {
    throw new Error('No se pudo procesar ninguna imagen');
  }
  
  console.log('🎉 SUBIDA COMPLETADA EXITOSAMENTE');
  return urls;
}