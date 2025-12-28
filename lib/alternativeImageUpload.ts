// Alternativa temporal para subida de imágenes
// Convierte imágenes a base64 o usa URLs de ejemplo

/**
 * Convierte un archivo a base64 (para pruebas locales)
 */
export async function convertToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

/**
 * Genera URLs de imágenes reales de restaurantes (Imgur)
 */
export function generateRealImageUrls(count: number): string[] {
  const realUrls = [
    'https://i.imgur.com/w7o2D0k.jpeg', // Restaurante real 1
    'https://i.imgur.com/2s7OZ23.jpeg', // Restaurante real 2
    'https://i.imgur.com/WVmlZf.jpeg',  // Restaurante real 3
    'https://i.imgur.com/dFfkhE6.jpeg', // Restaurante real 4
    'https://i.imgur.com/cBAeR1X.jpeg', // Restaurante real 5
    'https://i.imgur.com/3WCaDtO.jpeg', // Restaurante real 6
    'https://i.imgur.com/JzDCHJK.jpeg', // Restaurante real 7
    'https://i.imgur.com/lMvdO0H.jpeg', // Restaurante real 8
  ];
  
  return realUrls.slice(0, count);
}

/**
 * Alternativa de subida que usa URLs reales de Imgur
 */
export async function uploadImagesAlternative(files: File[]): Promise<string[]> {
  console.log('🔄 Usando método alternativo con imágenes reales...');
  
  // Simular delay de subida
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Usar URLs reales de Imgur en lugar de Unsplash
  const urls = generateRealImageUrls(files.length);
  
  console.log('✅ URLs reales de Imgur generadas:', urls);
  
  return urls;
}

/**
 * Función principal que intenta Imgur - SIN FALLBACK AUTOMÁTICO
 */
export async function uploadImagesWithFallback(files: File[]): Promise<string[]> {
  try {
    console.log('🎯 Intentando subida a Imgur...');
    
    // Importar dinámicamente para evitar errores de compilación
    const { uploadMultipleImagesToImgur } = await import('./imgurUploader');
    
    const urls = await uploadMultipleImagesToImgur(files);
    console.log('✅ Subida a Imgur exitosa');
    return urls;
    
  } catch (error) {
    console.error('❌ Error subiendo a Imgur:', error.message);
    
    // NO usar método alternativo automáticamente
    // Lanzar error para que el usuario sepa que falló
    throw new Error(`Error subiendo imágenes: ${error.message}. Por favor, intenta de nuevo.`);
  }
}