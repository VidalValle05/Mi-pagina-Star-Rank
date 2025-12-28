const { initializeApp } = require('firebase/app');
const { getFirestore, doc, updateDoc } = require('firebase/firestore');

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

async function fixPruebaRestaurant() {
  console.log('🔧 ===== ARREGLANDO RESTAURANTE "PRUEBA" =====\n');
  
  try {
    const restaurantId = 'wE9561L91WQDgpLneLRS'; // ID del restaurante "prueba"
    
    // Datos de imágenes para agregar
    const imageData = {
      imageUrl: 'https://i.imgur.com/cBAeR1X.jpeg',
      imageUrls: [
        'https://i.imgur.com/cBAeR1X.jpeg',
        'https://i.imgur.com/lMvdO0H.jpeg',
        'https://i.imgur.com/xiG2kC0.jpeg'
      ],
      updatedAt: new Date().toISOString()
    };

    console.log('📋 Agregando imágenes al restaurante "prueba":');
    console.log(`🆔 ID: ${restaurantId}`);
    console.log(`🖼️ imageUrl: ${imageData.imageUrl}`);
    console.log(`🖼️ imageUrls: ${JSON.stringify(imageData.imageUrls, null, 2)}`);
    
    console.log('\n💾 Actualizando en Firebase...');
    
    // Actualizar el documento
    await updateDoc(doc(db, 'restaurants', restaurantId), imageData);
    
    console.log('✅ Restaurante "prueba" actualizado exitosamente!');
    console.log('🎉 Ahora debería aparecer con imágenes en la web');
    
  } catch (error) {
    console.error('❌ Error actualizando restaurante:', error);
  }
}

fixPruebaRestaurant();