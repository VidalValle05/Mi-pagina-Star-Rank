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

async function testFinalSolution() {
  console.log('🎯 ===== PRUEBA DE LA SOLUCIÓN FINAL =====\n');
  
  try {
    // 1. Verificar estado de la base de datos
    console.log('1. 📊 Verificando estado de la base de datos...');
    const q = query(collection(db, 'restaurants'), orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    
    let totalRestaurants = 0;
    let withImages = 0;
    let validUrls = 0;
    
    console.log(`   📊 Total restaurantes: ${snapshot.size}\n`);
    
    for (const doc of snapshot.docs) {
      const data = doc.data();
      totalRestaurants++;
      
      console.log(`   🍽️ ${data.name || 'Sin nombre'}`);
      
      // Verificar imágenes
      const hasImageUrl = data.imageUrl && data.imageUrl.trim() && data.imageUrl.startsWith('http');
      const hasImageUrls = data.imageUrls && Array.isArray(data.imageUrls) && data.imageUrls.length > 0;
      
      if (hasImageUrl || hasImageUrls) {
        withImages++;
        console.log(`      ✅ Tiene imágenes`);
        
        // Probar primera URL
        const testUrl = hasImageUrls ? data.imageUrls[0] : data.imageUrl;
        if (testUrl && testUrl.startsWith('http')) {
          try {
            const response = await fetch(testUrl, { 
              method: 'HEAD', 
              signal: AbortSignal.timeout(3000) 
            });
            if (response.ok) {
              validUrls++;
              console.log(`      ✅ URL accesible: ${response.status}`);
            } else {
              console.log(`      ⚠️ URL no accesible: ${response.status}`);
            }
          } catch (error) {
            console.log(`      ❌ Error de conexión: ${error.message}`);
          }
        }
      } else {
        console.log(`      ❌ Sin imágenes`);
      }
    }
    
    console.log('\n2. 📊 Resumen del estado:');
    console.log(`   📊 Total restaurantes: ${totalRestaurants}`);
    console.log(`   ✅ Con imágenes: ${withImages} (${((withImages/totalRestaurants)*100).toFixed(1)}%)`);
    console.log(`   🌐 URLs accesibles: ${validUrls} (${((validUrls/totalRestaurants)*100).toFixed(1)}%)`);
    
    // 2. Verificar componentes del frontend
    console.log('\n3. 🔧 Verificando componentes del frontend...');
    
    const fs = require('fs');
    const path = require('path');
    
    const componentsToCheck = [
      'components/SimpleImage.tsx',
      'components/WorkingRestaurantCard.tsx',
      'app/page.tsx'
    ];
    
    let allComponentsExist = true;
    
    componentsToCheck.forEach(component => {
      if (fs.existsSync(component)) {
        console.log(`   ✅ ${component} - Existe`);
      } else {
        console.log(`   ❌ ${component} - No encontrado`);
        allComponentsExist = false;
      }
    });
    
    // 3. Evaluación final
    console.log('\n4. 🎯 Evaluación final:');
    
    if (withImages === totalRestaurants && validUrls === totalRestaurants && allComponentsExist) {
      console.log('   🎉 ¡PERFECTO! Todo está configurado correctamente');
      console.log('   ✅ Todos los restaurantes tienen imágenes válidas');
      console.log('   ✅ Todas las URLs son accesibles');
      console.log('   ✅ Todos los componentes existen');
      console.log('\n   💡 Las imágenes DEBERÍAN mostrarse correctamente en la web');
    } else if (withImages >= totalRestaurants * 0.8) {
      console.log('   ✅ BUENO: La mayoría de restaurantes tienen imágenes');
      console.log('   💡 Algunas imágenes deberían mostrarse');
    } else {
      console.log('   ⚠️ PROBLEMA: Pocos restaurantes tienen imágenes válidas');
      console.log('   💡 Necesitas ejecutar el script de reparación');
    }
    
    // 4. Instrucciones de prueba
    console.log('\n5. 🧪 Instrucciones de prueba:');
    
    console.log('   📝 Pasos para verificar:');
    console.log('      1. Ejecuta: npm run dev');
    console.log('      2. Abre: http://localhost:3000');
    console.log('      3. Verifica que las imágenes se muestren');
    console.log('      4. Si no se ven, abre F12 > Console');
    console.log('      5. Busca errores de carga de imágenes');
    
    console.log('\n   🔧 Si las imágenes no se ven:');
    console.log('      - Problema de CORS: Las URLs están bloqueadas');
    console.log('      - Problema de red: Conexión lenta o bloqueada');
    console.log('      - Problema de componente: Error en el código React');
    
    console.log('\n   ✅ Si las imágenes se ven:');
    console.log('      - ¡Problema resuelto completamente!');
    console.log('      - Puedes usar el panel admin normalmente');
    console.log('      - Crear y editar restaurantes con imágenes');
    
    // 5. Próximos pasos
    console.log('\n6. 🚀 Próximos pasos:');
    
    if (withImages === totalRestaurants && validUrls === totalRestaurants) {
      console.log('   🎯 Sistema listo para producción');
      console.log('   📝 Puedes crear nuevos restaurantes');
      console.log('   ✏️ Puedes editar restaurantes existentes');
      console.log('   🖼️ Sistema de imágenes completamente funcional');
    } else {
      console.log('   🔧 Ejecutar reparación: node fix_images_complete.js');
      console.log('   🧪 Volver a probar: node test_final_solution.js');
    }
    
  } catch (error) {
    console.error('❌ Error en la prueba:', error);
  }
}

testFinalSolution();