const { initializeApp } = require('firebase/app');
const { getFirestore, collection, addDoc, doc, updateDoc } = require('firebase/firestore');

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

// URLs de imágenes de prueba (ya verificadas)
const testImages = [
  'https://i.imgur.com/w7o2D0k.jpeg',
  'https://i.imgur.com/Zs7OZZ3.jpeg',
  'https://i.imgur.com/mVimI27.jpeg'
];

async function testCompleteRestaurantCreation() {
  console.log('🧪 ===== PRUEBA COMPLETA DE CREACIÓN DE RESTAURANTE =====\n');
  
  try {
    // Datos del restaurante de prueba
    const restaurantData = {
      name: 'Restaurante Prueba Completa',
      address: 'Calle Principal, Managua',
      phone: '8888-9999',
      city: 'Managua',
      department: 'Managua',
      category: 'Restaurante',
      type: 'Restaurante',
      description: 'Restaurante de prueba para verificar funcionamiento completo de imágenes',
      rating: 4.5,
      priceRange: '$',
      openingHours: 'Lunes a Domingo: 8:00 - 22:00',
      websiteUrl: 'https://www.ejemplo.com',
      hasReservations: true,
      hasDelivery: true,
      hasWifi: true,
      hasParking: false,
      imageUrl: testImages[0], // Imagen principal
      imageUrls: testImages,   // Array de imágenes
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      mapsQuery: 'Calle Principal, Managua'
    };
    
    console.log('📝 Creando restaurante con datos completos...');
    console.log(`   📛 Nombre: ${restaurantData.name}`);
    console.log(`   📍 Ubicación: ${restaurantData.city}, ${restaurantData.department}`);
    console.log(`   🖼️ Imagen principal: ${restaurantData.imageUrl}`);
    console.log(`   🖼️ Total imágenes: ${restaurantData.imageUrls.length}`);
    
    // Crear el documento en Firestore
    const docRef = await addDoc(collection(db, 'restaurants'), restaurantData);
    
    console.log(`✅ Restaurante creado exitosamente con ID: ${docRef.id}`);
    
    // Verificar que se guardó correctamente
    console.log('\n🔍 Verificando datos guardados...');
    const { getDoc } = require('firebase/firestore');
    const savedDoc = await getDoc(doc(db, 'restaurants', docRef.id));
    
    if (savedDoc.exists()) {
      const savedData = savedDoc.data();
      console.log(`✅ Documento verificado en Firestore`);
      console.log(`   📛 Nombre: ${savedData.name}`);
      console.log(`   🖼️ imageUrl: ${savedData.imageUrl ? '✅' : '❌'} ${savedData.imageUrl}`);
      console.log(`   🖼️ imageUrls: ${savedData.imageUrls && savedData.imageUrls.length > 0 ? '✅' : '❌'} (${savedData.imageUrls?.length || 0} imágenes)`);
      
      if (savedData.imageUrls && savedData.imageUrls.length > 0) {
        savedData.imageUrls.forEach((url, index) => {
          console.log(`      ${index + 1}. ${url}`);
        });
      }
      
      console.log(`   ⭐ Rating: ${savedData.rating}`);
      console.log(`   ✅ Activo: ${savedData.isActive ? 'Sí' : 'No'}`);
    } else {
      console.log('❌ Error: Documento no encontrado después de crearlo');
    }
    
    console.log('\n🎉 ¡Prueba completada exitosamente!');
    console.log('💡 El restaurante debería aparecer en la página web con imágenes.');
    console.log(`🆔 ID del restaurante: ${docRef.id}`);
    
  } catch (error) {
    console.error('❌ Error en la prueba:', error);
  }
}

async function testImageUrlsAccessibility() {
  console.log('🔍 ===== VERIFICANDO ACCESIBILIDAD DE IMÁGENES =====\n');
  
  for (let i = 0; i < testImages.length; i++) {
    const url = testImages[i];
    try {
      console.log(`🌐 Probando imagen ${i + 1}: ${url}`);
      const response = await fetch(url, { method: 'HEAD' });
      
      if (response.ok) {
        console.log(`   ✅ Accesible - Status: ${response.status}`);
        console.log(`   📊 Content-Type: ${response.headers.get('content-type')}`);
        console.log(`   📏 Content-Length: ${response.headers.get('content-length')} bytes`);
      } else {
        console.log(`   ❌ No accesible - Status: ${response.status}`);
      }
    } catch (error) {
      console.log(`   ❌ Error de conexión: ${error.message}`);
    }
    console.log();
  }
}

// Ejecutar las pruebas
async function main() {
  await testImageUrlsAccessibility();
  await testCompleteRestaurantCreation();
}

main();