const { initializeApp } = require('firebase/app');
const { getFirestore, collection, getDocs, query, orderBy } = require('firebase/firestore');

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

async function diagnosticoCompleto() {
  console.log('🔍 ===== DIAGNÓSTICO COMPLETO DEL PROBLEMA =====\n');
  
  try {
    // 1. Verificar conexión a Firebase
    console.log('1. 🔥 Verificando conexión a Firebase...');
    const testQuery = query(collection(db, 'restaurants'), orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(testQuery);
    console.log(`   ✅ Conexión exitosa - ${snapshot.size} restaurantes encontrados\n`);
    
    // 2. Análisis detallado de cada restaurante
    console.log('2. 📊 Análisis detallado de restaurantes:');
    
    let totalRestaurants = 0;
    let withValidImages = 0;
    let withInvalidImages = 0;
    let withoutImages = 0;
    let problematicRestaurants = [];
    
    snapshot.forEach((doc, index) => {
      const data = doc.data();
      totalRestaurants++;
      
      console.log(`\n   🍽️ ${index + 1}. ${data.name || 'Sin nombre'}`);
      console.log(`      🆔 ID: ${doc.id}`);
      console.log(`      📅 Creado: ${data.createdAt || 'Sin fecha'}`);
      
      // Analizar imageUrl
      const hasImageUrl = data.imageUrl && typeof data.imageUrl === 'string' && data.imageUrl.trim();
      const imageUrlValid = hasImageUrl && (data.imageUrl.startsWith('http://') || data.imageUrl.startsWith('https://'));
      
      console.log(`      🖼️ imageUrl: ${hasImageUrl ? (imageUrlValid ? '✅' : '⚠️') : '❌'} ${data.imageUrl || 'Vacío'}`);
      
      // Analizar imageUrls
      const hasImageUrls = data.imageUrls && Array.isArray(data.imageUrls) && data.imageUrls.length > 0;
      let validUrlsCount = 0;
      
      if (hasImageUrls) {
        console.log(`      🖼️ imageUrls: Array con ${data.imageUrls.length} elementos:`);
        data.imageUrls.forEach((url, urlIndex) => {
          const isValidUrl = url && typeof url === 'string' && url.trim() && (url.startsWith('http://') || url.startsWith('https://'));
          if (isValidUrl) validUrlsCount++;
          console.log(`         ${urlIndex + 1}. ${isValidUrl ? '✅' : '❌'} ${url || 'URL vacía'}`);
        });
      } else {
        console.log(`      🖼️ imageUrls: ❌ ${data.imageUrls ? 'Array vacío' : 'No existe'}`);
      }
      
      // Clasificar restaurante
      const hasAnyValidImage = imageUrlValid || validUrlsCount > 0;
      
      if (hasAnyValidImage) {
        withValidImages++;
        console.log(`      ✅ Estado: TIENE IMÁGENES VÁLIDAS`);
      } else if (hasImageUrl || hasImageUrls) {
        withInvalidImages++;
        console.log(`      ⚠️ Estado: TIENE IMÁGENES PERO INVÁLIDAS`);
        problematicRestaurants.push({
          id: doc.id,
          name: data.name,
          imageUrl: data.imageUrl,
          imageUrls: data.imageUrls,
          issue: 'URLs inválidas'
        });
      } else {
        withoutImages++;
        console.log(`      ❌ Estado: SIN IMÁGENES`);
        problematicRestaurants.push({
          id: doc.id,
          name: data.name,
          imageUrl: data.imageUrl,
          imageUrls: data.imageUrls,
          issue: 'Sin imágenes'
        });
      }
      
      // Información adicional
      console.log(`      📍 Ubicación: ${data.city || 'Sin ciudad'}, ${data.department || 'Sin departamento'}`);
      console.log(`      ⭐ Rating: ${data.rating || 0}`);
      console.log(`      ✅ Activo: ${data.isActive !== false ? 'Sí' : 'No'}`);
    });
    
    // 3. Resumen del análisis
    console.log('\n\n3. 📊 RESUMEN DEL ANÁLISIS:');
    console.log(`   📊 Total restaurantes: ${totalRestaurants}`);
    console.log(`   ✅ Con imágenes válidas: ${withValidImages} (${((withValidImages/totalRestaurants)*100).toFixed(1)}%)`);
    console.log(`   ⚠️ Con imágenes inválidas: ${withInvalidImages} (${((withInvalidImages/totalRestaurants)*100).toFixed(1)}%)`);
    console.log(`   ❌ Sin imágenes: ${withoutImages} (${((withoutImages/totalRestaurants)*100).toFixed(1)}%)`);
    
    // 4. Problemas identificados
    if (problematicRestaurants.length > 0) {
      console.log('\n4. 🚨 RESTAURANTES PROBLEMÁTICOS:');
      problematicRestaurants.forEach((restaurant, index) => {
        console.log(`\n   ${index + 1}. ${restaurant.name}`);
        console.log(`      🆔 ID: ${restaurant.id}`);
        console.log(`      🚨 Problema: ${restaurant.issue}`);
        console.log(`      🖼️ imageUrl: ${restaurant.imageUrl || 'Vacío'}`);
        console.log(`      🖼️ imageUrls: ${restaurant.imageUrls ? JSON.stringify(restaurant.imageUrls) : 'Vacío'}`);
      });
    }
    
    // 5. Probar accesibilidad de URLs (muestra)
    console.log('\n5. 🌐 PROBANDO ACCESIBILIDAD DE URLs (muestra):');
    
    let testedUrls = 0;
    let accessibleUrls = 0;
    
    for (const doc of snapshot.docs.slice(0, 3)) {
      const data = doc.data();
      
      // Probar imageUrl
      if (data.imageUrl && data.imageUrl.startsWith('http')) {
        testedUrls++;
        try {
          const response = await fetch(data.imageUrl, { 
            method: 'HEAD', 
            signal: AbortSignal.timeout(5000) 
          });
          if (response.ok) {
            accessibleUrls++;
            console.log(`   ✅ ${data.imageUrl} - Status: ${response.status}`);
          } else {
            console.log(`   ❌ ${data.imageUrl} - Status: ${response.status}`);
          }
        } catch (error) {
          console.log(`   ❌ ${data.imageUrl} - Error: ${error.message}`);
        }
      }
      
      // Probar primera imageUrl del array
      if (data.imageUrls && data.imageUrls.length > 0 && data.imageUrls[0] && data.imageUrls[0].startsWith('http')) {
        testedUrls++;
        try {
          const response = await fetch(data.imageUrls[0], { 
            method: 'HEAD', 
            signal: AbortSignal.timeout(5000) 
          });
          if (response.ok) {
            accessibleUrls++;
            console.log(`   ✅ ${data.imageUrls[0]} - Status: ${response.status}`);
          } else {
            console.log(`   ❌ ${data.imageUrls[0]} - Status: ${response.status}`);
          }
        } catch (error) {
          console.log(`   ❌ ${data.imageUrls[0]} - Error: ${error.message}`);
        }
      }
    }
    
    console.log(`\n   📊 URLs probadas: ${testedUrls}`);
    console.log(`   ✅ URLs accesibles: ${accessibleUrls}`);
    console.log(`   📊 Tasa de éxito: ${testedUrls > 0 ? ((accessibleUrls/testedUrls)*100).toFixed(1) : 0}%`);
    
    // 6. Diagnóstico final
    console.log('\n6. 🎯 DIAGNÓSTICO FINAL:');
    
    if (withValidImages === totalRestaurants) {
      console.log('   🎉 ¡PERFECTO! Todos los restaurantes tienen imágenes válidas');
      console.log('   💡 Si no se ven en la web, el problema está en el frontend');
    } else if (withValidImages > 0) {
      console.log(`   ⚠️ PROBLEMA PARCIAL: ${totalRestaurants - withValidImages} restaurantes necesitan imágenes`);
      console.log('   💡 Algunos restaurantes deberían mostrar imágenes, otros no');
    } else {
      console.log('   🚨 PROBLEMA GRAVE: Ningún restaurante tiene imágenes válidas');
      console.log('   💡 Necesitas arreglar las URLs de imágenes en la base de datos');
    }
    
    // 7. Recomendaciones
    console.log('\n7. 💡 RECOMENDACIONES:');
    
    if (problematicRestaurants.length > 0) {
      console.log('   🔧 Para arreglar restaurantes problemáticos:');
      console.log('      1. Ejecuta: node fix_images_complete.js');
      console.log('      2. O asigna imágenes manualmente desde el panel admin');
    }
    
    if (withValidImages > 0 && withValidImages < totalRestaurants) {
      console.log('   🔧 Para verificar el frontend:');
      console.log('      1. Abre la consola del navegador (F12)');
      console.log('      2. Busca mensajes de WorkingImage');
      console.log('      3. Verifica errores de CORS o carga de imágenes');
    }
    
    console.log('   🧪 Para probar la aplicación:');
    console.log('      1. npm run dev');
    console.log('      2. http://localhost:3000');
    console.log('      3. Verifica que las imágenes se muestren');
    
  } catch (error) {
    console.error('❌ Error en diagnóstico:', error);
  }
}

diagnosticoCompleto();