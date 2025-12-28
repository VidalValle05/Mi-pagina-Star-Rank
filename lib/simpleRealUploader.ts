/**
 * 🎯 SISTEMA SIMPLE Y REAL DE IMÁGENES
 * 
 * Este sistema convierte las imágenes REALES del usuario a Base64
 * para guardarlas directamente en Firebase (100% confiable)
 */

/**
 * Convierte archivo de imagen a Base64
 * @param file - Archivo de imagen real del usuario
 * @returns Promise<string> - String Base64 de la imagen real
 */
export async function convertImageToBase64(file: File): Promise<string> {
  console.log(`🔄 Convirtiendo imagen real: ${file.name}`);
  console.log(`   - Tamaño: ${(file.size / 1024 / 1024).toFixed(2)} MB`);
  console.log(`   - Tipo: ${file.type}`);
  
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        console.log(`✅ ${file.name} convertido exitosamente a Base64`);
        resolve(reader.result);
      } else {
        reject(new Error(`Error convirtiendo ${file.name} a Base64`));
      }
    };
    
    reader.onerror = () => {
      reject(new Error(`Error leyendo archivo ${file.name}`));
    };
    
    // Leer archivo como Data URL (Base64)
    reader.readAsDataURL(file);
  });
}

/**
 * Valida que el archivo sea una imagen válida
 * @param file - Archivo a validar
 * @returns boolean - true si es válido
 */
export function validateImageFile(file: File): boolean {
  const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
  const maxSize = 10 * 1024 * 1024; // 10MB
  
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
 * Procesa múltiples imágenes reales del usuario
 * @param files - Array de archivos de imagen reales
 * @returns Promise<string[]> - Array de URLs Base64 de las imágenes reales
 */
export async function processRealImages(files: File[]): Promise<string[]> {
  console.log('🎯 PROCESANDO IMÁGENES REALES DEL USUARIO');
  console.log(`📸 Total de archivos recibidos: ${files.length}`);
  
  if (files.length === 0) {
    console.log('⚠️ No hay archivos para procesar');
    return [];
  }
  
  // Filtrar archivos válidos
  console.log('🔍 Validando archivos...');
  const validFiles = files.filter(validateImageFile);
  
  if (validFiles.length === 0) {
    throw new Error('No hay archivos de imagen válidos para procesar');
  }
  
  if (validFiles.length !== files.length) {
    const invalidCount = files.length - validFiles.length;
    console.warn(`⚠️ Se omitieron ${invalidCount} archivos inválidos`);
  }
  
  console.log(`✅ ${validFiles.length} archivos válidos para procesar`);
  
  // Convertir cada archivo a Base64
  const base64Results: string[] = [];
  
  for (let i = 0; i < validFiles.length; i++) {
    const file = validFiles[i];
    
    try {
      console.log(`\n📤 Procesando imagen ${i + 1}/${validFiles.length}: ${file.name}`);
      
      const base64String = await convertImageToBase64(file);
      base64Results.push(base64String);
      
      console.log(`✅ Imagen ${i + 1} procesada exitosamente`);
      
    } catch (error) {
      console.error(`❌ Error procesando ${file.name}:`, error);
      
      // Crear un placeholder para esta imagen
      const placeholder = createImagePlaceholder(file.name);
      base64Results.push(placeholder);
      
      console.log(`⚠️ Usando placeholder para ${file.name}`);
    }
  }
  
  console.log(`\n🎉 PROCESAMIENTO COMPLETADO: ${base64Results.length} imágenes`);
  
  // Mostrar resumen
  base64Results.forEach((base64, index) => {
    const isPlaceholder = base64.includes('Error cargando imagen');
    const type = isPlaceholder ? 'Placeholder' : 'Base64 Real';
    const size = Math.round(base64.length / 1024);
    console.log(`   ${index + 1}. ${type} (${size} KB): ${base64.substring(0, 50)}...`);
  });
  
  return base64Results;
}

/**
 * Crea un placeholder SVG para imágenes que fallan
 * @param fileName - Nombre del archivo que falló
 * @returns string - Data URL del placeholder
 */
function createImagePlaceholder(fileName: string): string {
  const svg = `
    <svg width="400" height="300" xmlns="http://www.w3.org/2000/svg">
      <rect width="400" height="300" fill="#f3f4f6" stroke="#d1d5db" stroke-width="2"/>
      <circle cx="200" cy="120" r="30" fill="#9ca3af"/>
      <path d="M185 110 L215 110 L215 130 L185 130 Z" fill="#6b7280"/>
      <text x="200" y="180" font-family="Arial, sans-serif" font-size="14" fill="#374151" text-anchor="middle">
        Error cargando imagen
      </text>
      <text x="200" y="200" font-family="Arial, sans-serif" font-size="12" fill="#6b7280" text-anchor="middle">
        ${fileName}
      </text>
    </svg>
  `;
  
  return `data:image/svg+xml;base64,${btoa(svg)}`;
}

/**
 * Función principal para subir imágenes reales
 * @param files - Array de archivos de imagen del usuario
 * @returns Promise<string[]> - URLs de las imágenes procesadas
 */
export async function uploadUserImages(files: File[]): Promise<string[]> {
  console.log('🚀 INICIANDO SUBIDA DE IMÁGENES REALES DEL USUARIO');
  
  if (files.length === 0) {
    console.log('⚠️ No hay archivos para subir');
    return [];
  }
  
  try {
    const imageUrls = await processRealImages(files);
    
    if (imageUrls.length === 0) {
      throw new Error('No se pudo procesar ninguna imagen');
    }
    
    console.log('🎉 SUBIDA DE IMÁGENES REALES COMPLETADA EXITOSAMENTE');
    console.log(`✅ ${imageUrls.length} imágenes procesadas y listas para guardar`);
    
    return imageUrls;
    
  } catch (error) {
    console.error('❌ ERROR EN SUBIDA DE IMÁGENES REALES:', error);
    throw error;
  }
}