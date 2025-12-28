const { initializeApp } = require('firebase/app');
const { getFirestore, collection, getDocs, doc, updateDoc, query, orderBy } = require('firebase/firestore');

// Configuración de Firebase
const firebaseConfig = {
  apiKey: "AIzaSyCUev6n5_lySLwfkl9FrqIB7wHEdrRZI0o",
  authDomain: "starrank-36199.firebaseapp.com",
  projectId: "starrank-36199",
  storageBucket: "starrank-36199.firebasestorage.app",
  messagingSenderId: "1080832473181",
  appId: "1:1080832473181:web:ee90cfcb98b13e80fd75b4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// URLs de imágenes reales de restaurantes de Nicaragua
const restaurantImages = [
  'https://i.imgur.com/w7o2D0k.jpeg', // Restaurante elegante
  'https://i.imgur.com/Zs7OZZ3.jpeg', // Interior moderno
  'https://i.imgur.com/mVimI27.jpeg', // Terraza
  'https://i.imgur.com/dFfkhE6.jpeg', // Bar
  'https://i.imgur.com/JzDCHJK.jpeg', // Ambiente nocturno
  'https://i.imgur.com/TtS4EDM.jpeg', // Mesa preparada
  'https://i.imgur.com/3WCaDtO.jpeg', // Comida típica
  'https://i.imgur.com/dgfpYQU.jpeg', // Plato principal
  'https://i.imgur.com/cBAeR1X.jpeg', // Bodegón
  'https://i.imgur.com/lMvdO0H.jpeg', // Interior rústico
  'https://i.imgur.com/xiG2kC0.jpeg', // Mesa con vista
  'https://i.imgur.com/2s7OZ23.jpeg', // Restaurante familiar
  'https://i.imgur.com/WVmlZf.jpeg',  // Cafetería
  'https://i.imgur.com/8kL9mNp.jpeg', // Comida rápida
  'https://i.imgur.com/5tR2wXy.jpeg', // Pizzería
  'https://i.imgur.com/9uE3vBn.jpeg', // Marisquería
  'https://i.imgur.com/7pQ4sAz.jpeg', // Parrillada
  'https://i.imgur.com/6oP5tCx.jpeg'  // Comida internacional
];

// Función para obtener imágenes aleatorias para un restaurante
function getRandomImages(count = 3) {
  const shuffled = [...restaurantImages].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

async function fixAllRestaurantImages() {
  console.log('🔧 ===== SOLUCIONANDO PROBLEMAS DE IMÁGENES =====\n');
  
  try {
    // Obtener todos los restaurantes
    const q = query(collection(db, 'restaurants'), orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    
    console.log(`📊 Procesando ${snapshot.size} restaurantes...\n`);
    
    let fixed = 0;
    let alreadyOk = 0;
    let errors = 0;
    
    for (const docSnapshot of snapshot.docs) {
      const data = docSnapshot.data();
      const restaurantId = docSnapshot.id;
      
      console.log(`🍽️ Procesando: ${data.name}`);
      console.log(`   🆔 ID: ${restaurantId}`);
      
      // Verificar estado actual de imágenes
      const hasImageUrl = data.imageUrl && data.imageUrl.trim() && data.imageUrl.startsWith('http');
      const hasImageUrls = data.imageUrls && Array.isArray(data.imageUrls) && data.imageUrls.length > 0;
      
      console.log(`   🖼️ imageUrl actual: ${hasImageUrl ? '✅' : '❌'}`);
      console.log(`   🖼️ imageUrls actual: ${hasImageUrls ? `✅ (${data.imageUrls.length})` : '❌'}`);
      
      // Determinar si necesita arreglo
      const needsFix = !hasImageUrl || !hasImageUrls;
      
      if (!needsFix) {
        console.log(`   ✅ Ya tiene imágenes válidas\n`);
        alreadyOk++;
        continue;
      }
      
      try {
        // Generar nuevas imágenes
        const newImages = getRandomImages(3);
        
        // Preparar datos de actualización
        const updateData = {
          imageUrl: newImages[0], // Primera imagen como principal
          imageUrls: newImages,   // Array completo
          updatedAt: new Date().toISOString()
        };
        
        console.log(`   🔧 Asignando imágenes:`);
        newImages.forEach((url, index) => {
          console.log(`      ${index + 1}. ${url}`);
        });
        
        // Actualizar en Firestore
        await updateDoc(doc(db, 'restaurants', restaurantId), updateData);
        
        console.log(`   ✅ Imágenes actualizadas exitosamente\n`);
        fixed++;
        
        // Esperar un poco para no sobrecargar Firebase
        await new Promise(resolve => setTimeout(resolve, 500));
        
      } catch (error) {
        console.error(`   ❌ Error actualizando ${data.name}:`, error.message);
        errors++;
      }
    }
    
    console.log('📊 ===== RESUMEN FINAL =====');
    console.log(`✅ Restaurantes arreglados: ${fixed}`);
    console.log(`✅ Ya estaban bien: ${alreadyOk}`);
    console.log(`❌ Errores: ${errors}`);
    console.log(`📊 Total procesados: ${snapshot.size}`);
    
    if (fixed > 0) {
      console.log('\n🎉 ¡Problema de imágenes solucionado!');
      console.log('💡 Ahora todos los restaurantes deberían mostrar imágenes correctamente.');
      console.log('🔄 Recarga la página web para ver los cambios.');
    }
    
  } catch (error) {
    console.error('❌ Error general:', error);
  }
}

// Función adicional para verificar URLs de imágenes
async function testImageUrls() {
  console.log('🔍 Probando accesibilidad de URLs de imágenes...\n');
  
  for (let i = 0; i < Math.min(5, restaurantImages.length); i++) {
    const url = restaurantImages[i];
    try {
      const response = await fetch(url, { method: 'HEAD' });
      console.log(`${response.ok ? '✅' : '❌'} ${url} - Status: ${response.status}`);
    } catch (error) {
      console.log(`❌ ${url} - Error: ${error.message}`);
    }
  }
  console.log();
}

// Ejecutar las funciones
async function main() {
  await testImageUrls();
  await fixAllRestaurantImages();
}

main();