const { initializeApp } = require('firebase/app');
const { getFirestore, collection, getDocs, query, orderBy, limit, doc, getDoc } = require('firebase/firestore');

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

async function verifyRestaurantImages() {
  console.log('🔍 ===== VERIFICANDO IMÁGENES DE RESTAURANTES =====\n');
  
  try {
    const q = query(
      collection(db, 'restaurants'),
      orderBy('createdAt', 'desc'),
      limit(10)
    );
    const snapshot = await getDocs(q);
    
    console.log(`📊 Verificando ${snapshot.size} restaurantes:\n`);
    
    let withImages = 0;
    let withoutImages = 0;
    
    snapshot.forEach((docSnapshot, index) => {
      const data = docSnapshot.data();
      
      console.log(`🍽️ ${index + 1}. ${data.name}`);
      console.log(`   🆔 ID: ${docSnapshot.id}`);
      console.log(`   📅 Creado: ${data.createdAt}`);
      
      // Verificar imageUrl
      const hasImageUrl = data.imageUrl && data.imageUrl.trim() && data.imageUrl.startsWith('http');
      console.log(`   🖼️ imageUrl: ${hasImageUrl ? '✅ ' + data.imageUrl : '❌ Vacío o inválido'}`);
      
      // Verificar imageUrls
      const hasImageUrls = data.imageUrls && Array.isArray(data.imageUrls) && data.imageUrls.length > 0;
      console.log(`   🖼️ imageUrls: ${hasImageUrls ? `✅ Array con ${data.imageUrls.length} elementos` : '❌ Vacío o no es array'}`);
      
      if (hasImageUrls) {
        data.imageUrls.forEach((url, imgIndex) => {
          const isValid = url && url.trim() && url.startsWith('http');
          console.log(`      ${imgIndex + 1}. ${isValid ? '✅' : '❌'} ${url || 'URL vacía'}`);
        });
      }
      
      // Contar restaurantes con/sin imágenes
      const hasAnyImage = hasImageUrl || hasImageUrls;
      if (hasAnyImage) {
        withImages++;
      } else {
        withoutImages++;
      }
      
      console.log(`   📍 ${data.city}, ${data.department}`);
      console.log(`   ⭐ Rating: ${data.rating || 0}`);
      console.log(`   ✅ Activo: ${data.isActive ? 'Sí' : 'No'}\n`);
    });
    
    console.log('📊 ===== RESUMEN =====');
    console.log(`✅ Restaurantes con imágenes: ${withImages}`);
    console.log(`❌ Restaurantes sin imágenes: ${withoutImages}`);
    console.log(`📊 Total verificados: ${snapshot.size}`);
    
  } catch (error) {
    console.error('❌ Error:', error);
  }
}

verifyRestaurantImages();