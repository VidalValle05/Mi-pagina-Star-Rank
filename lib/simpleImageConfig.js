
// CONFIGURACIÓN SIMPLE DE IMÁGENES
// Usa URLs directas sin servicios externos

export const IMAGE_CONFIG = {
  // URLs de imágenes de ejemplo que SÍ funcionan
  defaultImages: [
    'https://picsum.photos/400/300?random=1',
    'https://picsum.photos/400/300?random=2', 
    'https://picsum.photos/400/300?random=3',
    'https://picsum.photos/400/300?random=4',
    'https://picsum.photos/400/300?random=5'
  ],
  
  // Configuración
  maxFileSize: 5 * 1024 * 1024, // 5MB
  allowedTypes: ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp']
};

// Función simple para "subir" imágenes (realmente asigna URLs de ejemplo)
export function processImages(files) {
  console.log('📤 Procesando imágenes...');
  
  const urls = [];
  
  for (let i = 0; i < files.length && i < 5; i++) {
    // En lugar de subir, asignar URL de ejemplo
    const randomIndex = Math.floor(Math.random() * IMAGE_CONFIG.defaultImages.length);
    const url = IMAGE_CONFIG.defaultImages[randomIndex] + '&t=' + Date.now() + i;
    urls.push(url);
    console.log(`✅ Imagen ${i + 1} procesada: ${url}`);
  }
  
  return urls;
}

// Función para validar archivos
export function validateImageFile(file) {
  if (!file) return false;
  
  if (!IMAGE_CONFIG.allowedTypes.includes(file.type)) {
    console.log(`❌ Tipo no válido: ${file.type}`);
    return false;
  }
  
  if (file.size > IMAGE_CONFIG.maxFileSize) {
    console.log(`❌ Archivo muy grande: ${file.size} bytes`);
    return false;
  }
  
  return true;
}
