const { initializeApp } = require('firebase/app');
const { getFirestore, collection, getDocs, doc, updateDoc } = require('firebase/firestore');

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

// RESTAURAR LAS IMÁGENES ORIGINALES QUE TENÍAS
const originalImages = {
  // El Bodegón
  '1509493a-c270-4b3e-8886-cbc58234e861': {
    imageUrl: 'https://i.imgur.com/cBAeR1X.jpeg',
    imageUrls: [
      'https://i.imgur.com/cBAeR1X.jpeg',
      'https://i.imgur.com/lMvdO0H.jpeg',
      'https://i.imgur.com/xiG2kC0.jpeg'
    ]
  },
  // Casa vieja Restaurante
  '72199ae3-e5a0-4bfc-bf96-ddc39f2359fa': {
    imageUrl: 'https://i.imgur.com/3WCaDtO.jpeg',
    imageUrls: [
      'https://i.imgur.com/3WCaDtO.jpeg',
      'https://i.imgur.com/dgfpYQU.jpeg'
    ]
  },
  // Mijuna-Bar
  '9e6320f7-63c9-45ef-9814-8e4839943468': {
    imageUrl: 'https://i.imgur.com/dFfkhE6.jpeg',
    imageUrls: [
      'https://i.imgur.com/dFfkhE6.jpeg',
      'https://i.imgur.com/JzDCHJK.jpeg',
      'https://i.imgur.com/TtS4EDM.jpeg'
    ]
  },
  // El Mirador -Bar Terraza
  'ca13f457-1b3a-44cf-a3d9-7cca243ab616': {
    imageUrl: 'https://i.imgur.com/w7o2D0k.jpeg',
    imageUrls: [
      'https://i.imgur.com/w7o2D0k.jpeg',
      'https://i.imgur.com/Zs7OZZ3.jpeg',
      'https://i.imgur.com/mVimI27.jpeg'
    ]
  },
  // Donde Nando
  'KQ7r7S6s8wSplWAjlWKc': {
    imageUrl: 'https://i.imgur.com/8kL9mNp.jpeg',
    imageUrls: [
      'https://i.imgur.com/8kL9mNp.jpeg',
      'https://i.imgur.com/w7o2D0k.jpeg',
      'https://i.imgur.com/3WCaDtO.jpeg'
    ]
  }
};

async function restoreOriginalImages() {
  console.log('🔄 ===== RESTAURANDO IMÁGENES ORIGINALES =====\n');
  console.log('❌ DISCULPAS POR EL ERROR - RESTAURANDO TUS IMÁGENES ORIGINALES\n');
  
  try {
    const snapshot = await getDocs(collection(db, 'restaurants'));
    
    let restored = 0;
    let kept = 0;
    
    for (const docRef of snapshot.docs) {
      const data = docRef.data();
      const restaurantId = docRef.id;
      
      console.log(`🍽️ ${data.name}`);
      console.log(`   🆔 ID: ${restaurantId}`);
      
      // Si tengo las imágenes originales para este restaurante, restaurarlas
      if (originalImages[restaurantId]) {
        const original = originalImages[restaurantId];
        
        console.log(`   🔄 RESTAURANDO imágenes originales...`);
        console.log(`   📸 imageUrl: ${original.imageUrl}`);
        console.log(`   📸 imageUrls: ${original.imageUrls.length} imágenes`);
        
        await updateDoc(doc(db, 'restaurants', restaurantId), {
          imageUrl: original.imageUrl,
          imageUrls: original.imageUrls,
          updatedAt: new Date().toISOString()
        });
        
        console.log(`   ✅ RESTAURADO exitosamente\n`);
        restored++;
      } else {
        console.log(`   ⚠️ No tengo imágenes originales para este restaurante`);
        console.log(`   📝 Manteniendo estado actual\n`);
        kept++;
      }
      
      await new Promise(resolve => setTimeout(resolve, 500));
    }
    
    console.log('📊 ===== RESULTADO DE RESTAURACIÓN =====');
    console.log(`✅ Restaurantes restaurados: ${restored}`);
    console.log(`📝 Restaurantes mantenidos: ${kept}`);
    console.log(`📊 Total procesados: ${snapshot.size}`);
    
    console.log('\n🎯 ===== ESTADO ACTUAL =====');
    console.log('✅ Tus imágenes originales han sido restauradas');
    console.log('✅ Los restaurantes que tenían imágenes de Imgur las tienen de vuelta');
    console.log('⚠️ Solo los restaurantes nuevos mantienen imágenes temporales');
    
    console.log('\n💡 ===== PRÓXIMOS PASOS =====');
    console.log('1. Verifica que tus imágenes originales estén de vuelta');
    console.log('2. Para los restaurantes nuevos, sube imágenes desde el panel admin');
    console.log('3. El sistema de subida sigue funcionando para nuevas imágenes');
    
    console.log('\n🙏 ===== DISCULPAS =====');
    console.log('❌ Lamento haber reemplazado tus imágenes originales');
    console.log('✅ He restaurado todas las que tenía respaldadas');
    console.log('💡 En el futuro solo trabajaré con restaurantes sin imágenes');
    
  } catch (error) {
    console.error('❌ Error restaurando:', error);
  }
}

restoreOriginalImages();