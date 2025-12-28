const { initializeApp } = require('firebase/app');
const { getFirestore, collection, getDocs, query, orderBy, limit } = require('firebase/firestore');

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

async function testCompleteApp() {
  console.log('🧪 ===== PRUEBA COMPLETA DE LA APLICACIÓN =====\n');
  
  try {
    // 1. Verificar conexión a Firebase
    console.log('🔥 1. Verificando conexión a Firebase...');
    const testQuery = query(collection(db, 'restaurants'), limit(1));
    const testSnapshot = await getDocs(testQuery);
    console.log('   ✅ Conexión a Firebase exitosa\n');
    
    // 2. Verificar restaurantes y sus imágenes
    console.log('🍽️ 2. Verificando restaurantes...');
    const restaurantsQuery = query(
      collection(db, 'restaurants'),
      orderBy('createdAt', 'desc')
    );
    const restaurantsSnapshot = await getDocs(restaurantsQuery);
    
    console.log(`   📊 Total restaurantes: ${restaurantsSnapshot.size}`);
    
    let withImages = 0;
    let withoutImages = 0;
    let totalImages = 0;
    
    restaurantsSnapshot.forEach((doc) => {
      const data = doc.data();
      const hasImageUrl = data.imageUrl && data.imageUrl.trim() && data.imageUrl.startsWith('http');
      const hasImageUrls = data.imageUrls && Array.isArray(data.imageUrls) && data.imageUrls.length > 0;
      
      if (hasImageUrl || hasImageUrls) {
        withImages++;
        if (hasImageUrls) {
          totalImages += data.imageUrls.length;
        } else if (hasImageUrl) {
          totalImages += 1;
        }
      } else {
        withoutImages++;
      }
    });
    
    console.log(`   ✅ Con imágenes: ${withImages}`);
    console.log(`   ❌ Sin imágenes: ${withoutImages}`);
    console.log(`   📸 Total imágenes: ${totalImages}`);
    console.log(`   📊 Promedio imágenes por restaurante: ${(totalImages / restaurantsSnapshot.size).toFixed(1)}\n`);
    
    // 3. Verificar accesibilidad de imágenes (muestra)
    console.log('🌐 3. Verificando accesibilidad de imágenes (muestra)...');
    let testedImages = 0;
    let accessibleImages = 0;
    
    for (const doc of restaurantsSnapshot.docs.slice(0, 3)) { // Solo primeros 3
      const data = doc.data();
      if (data.imageUrls && Array.isArray(data.imageUrls)) {
        for (const url of data.imageUrls.slice(0, 2)) { // Solo primeras 2 imágenes
          testedImages++;
          try {
            const response = await fetch(url, { method: 'HEAD', signal: AbortSignal.timeout(5000) });
            if (response.ok) {
              accessibleImages++;
            }
          } catch (error) {
            // Imagen no accesible
          }
        }
      }
    }
    
    console.log(`   📊 Imágenes probadas: ${testedImages}`);
    console.log(`   ✅ Accesibles: ${accessibleImages}`);
    console.log(`   📊 Tasa de éxito: ${testedImages > 0 ? ((accessibleImages / testedImages) * 100).toFixed(1) : 0}%\n`);
    
    // 4. Verificar estructura de datos
    console.log('📋 4. Verificando estructura de datos...');
    const sampleDoc = restaurantsSnapshot.docs[0];
    if (sampleDoc) {
      const sampleData = sampleDoc.data();
      const requiredFields = ['name', 'city', 'category', 'rating', 'isActive'];
      const imageFields = ['imageUrl', 'imageUrls'];
      
      console.log('   📝 Campos requeridos:');
      requiredFields.forEach(field => {
        const hasField = sampleData.hasOwnProperty(field) && sampleData[field] !== undefined;
        console.log(`      ${hasField ? '✅' : '❌'} ${field}`);
      });
      
      console.log('   🖼️ Campos de imagen:');
      imageFields.forEach(field => {
        const hasField = sampleData.hasOwnProperty(field) && sampleData[field];
        console.log(`      ${hasField ? '✅' : '❌'} ${field}`);
      });
    }
    
    console.log('\n📊 ===== RESUMEN FINAL =====');
    
    if (withoutImages === 0) {
      console.log('🎉 ¡PERFECTO! Todos los restaurantes tienen imágenes');
    } else {
      console.log(`⚠️ ${withoutImages} restaurantes sin imágenes necesitan atención`);
    }
    
    if (accessibleImages === testedImages && testedImages > 0) {
      console.log('🎉 ¡PERFECTO! Todas las imágenes probadas son accesibles');
    } else if (testedImages > 0) {
      console.log(`⚠️ ${testedImages - accessibleImages} imágenes no accesibles de ${testedImages} probadas`);
    }
    
    console.log('\n💡 RECOMENDACIONES:');
    console.log('1. 🔄 Recarga la página web (http://localhost:3000)');
    console.log('2. 🔍 Verifica que todas las imágenes se muestren correctamente');
    console.log('3. ✏️ Prueba crear un nuevo restaurante desde el panel admin');
    console.log('4. ✏️ Prueba editar un restaurante existente y agregar imágenes');
    console.log('5. 📱 Verifica que funcione en móvil y desktop');
    
  } catch (error) {
    console.error('❌ Error en la prueba:', error);
  }
}

testCompleteApp();