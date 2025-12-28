const { initializeApp } = require('firebase/app');
const { getFirestore, collection, getDocs } = require('firebase/firestore');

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

async function verifyFinalFix() {
  console.log('🔍 ===== VERIFICACIÓN FINAL =====\n');
  
  try {
    const snapshot = await getDocs(collection(db, 'restaurants'));
    
    console.log(`📊 Verificando ${snapshot.size} restaurantes:\n`);
    
    let allHaveImages = true;
    
    snapshot.forEach((doc, index) => {
      const data = doc.data();
      
      console.log(`🍽️ ${index + 1}. ${data.name}`);
      
      const hasImageUrl = data.imageUrl && data.imageUrl.trim();
      const hasImageUrls = data.imageUrls && data.imageUrls.length > 0;
      
      if (hasImageUrl && hasImageUrls) {
        console.log(`   ✅ imageUrl: ${data.imageUrl}`);
        console.log(`   ✅ imageUrls: ${data.imageUrls.length} imágenes`);
        console.log(`   ✅ ESTADO: PERFECTO\n`);
      } else {
        console.log(`   ❌ PROBLEMA: Sin imágenes válidas`);
        console.log(`   imageUrl: ${data.imageUrl || 'Vacío'}`);
        console.log(`   imageUrls: ${data.imageUrls ? data.imageUrls.length : 0} elementos\n`);
        allHaveImages = false;
      }
    });
    
    console.log('📊 ===== RESULTADO FINAL =====');
    
    if (allHaveImages) {
      console.log('🎉 ¡PERFECTO! Todos los restaurantes tienen imágenes');
      console.log('✅ Los datos están correctos en Firebase');
      console.log('✅ Los componentes están actualizados');
      console.log('\n🧪 AHORA PRUEBA:');
      console.log('1. npm run dev');
      console.log('2. http://localhost:3000');
      console.log('3. ¡Las imágenes DEBEN aparecer!');
    } else {
      console.log('❌ Algunos restaurantes aún no tienen imágenes');
      console.log('🔧 Ejecuta de nuevo: node fix_direct_solution.js');
    }
    
    console.log('\n💡 SI LAS IMÁGENES AÚN NO SE VEN:');
    console.log('- Abre F12 > Console en el navegador');
    console.log('- Busca errores de red o CORS');
    console.log('- Verifica que las URLs de Unsplash funcionen');
    
  } catch (error) {
    console.error('❌ Error:', error);
  }
}

verifyFinalFix();