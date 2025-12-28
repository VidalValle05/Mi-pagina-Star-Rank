const { initializeApp } = require('firebase/app');
const { getFirestore, collection, addDoc } = require('firebase/firestore');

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

async function createTestRestaurant() {
  console.log('🍽️ ===== CREANDO RESTAURANTE DE PRUEBA =====\n');
  
  try {
    // Datos del restaurante de prueba con imágenes reales
    const testRestaurant = {
      name: 'Restaurante Prueba Completo',
      address: 'Calle Principal #123, Managua',
      phone: '+505 2222-3333',
      city: 'Managua',
      department: 'Managua',
      category: 'Restaurante',
      type: 'Restaurante',
      description: 'Restaurante de prueba con imágenes reales para verificar funcionamiento',
      rating: 4.5,
      priceRange: '$$',
      openingHours: 'Lunes a Domingo: 11:00 - 22:00',
      websiteUrl: 'https://ejemplo.com',
      hasReservations: true,
      hasDelivery: true,
      hasWifi: true,
      hasParking: true,
      
      // Imágenes reales de Imgur que sabemos que funcionan
      imageUrl: 'https://i.imgur.com/w7o2D0k.jpeg',
      imageUrls: [
        'https://i.imgur.com/w7o2D0k.jpeg',
        'https://i.imgur.com/dFfkhE6.jpeg',
        'https://i.imgur.com/3WCaDtO.jpeg'
      ],
      
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      mapsQuery: 'Calle Principal #123, Managua'
    };

    console.log('📋 Datos del restaurante:');
    console.log(JSON.stringify(testRestaurant, null, 2));
    
    console.log('\n💾 Guardando en Firebase...');
    
    // Guardar en Firestore
    const docRef = await addDoc(collection(db, 'restaurants'), testRestaurant);
    
    console.log('✅ Restaurante creado exitosamente!');
    console.log(`🆔 ID del documento: ${docRef.id}`);
    
    console.log('\n🔍 Verificando imágenes:');
    testRestaurant.imageUrls.forEach((url, index) => {
      console.log(`   ${index + 1}. ${url}`);
    });
    
    console.log('\n🎉 ===== PROCESO COMPLETADO =====');
    console.log('Ahora verifica en la web si aparece el restaurante con imágenes');
    
  } catch (error) {
    console.error('❌ Error creando restaurante:', error);
  }
}

createTestRestaurant();