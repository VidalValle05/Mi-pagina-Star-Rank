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

async function fixDondeNando() {
  console.log('🔧 ===== ARREGLANDO "DONDE NANDO" =====\n');
  
  try {
    const restaurantId = 'KQ7r7S6s8wSplWAjlWKc'; // ID de Donde Nando
    
    // Datos de imágenes para restaurar
    const imageData = {
      imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop',
      imageUrls: [
        'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop'
      ],
      updatedAt: new Date().toISOString()
    };

    console.log('📋 Restaurando imágenes de "Donde Nando":');
    console.log(`🆔 ID: ${restaurantId}`);
    console.log(`🖼️ imageUrl: ${imageData.imageUrl}`);
    console.log(`🖼️ imageUrls: ${imageData.imageUrls.length} elementos`);
    
    console.log('\n💾 Actualizando en Firebase...');
    
    // Actualizar el documento
    await updateDoc(doc(db, 'restaurants', restaurantId), imageData);
    
    console.log('✅ "Donde Nando" actualizado exitosamente!');
    console.log('🎉 Imágenes restauradas');
    
  } catch (error) {
    console.error('❌ Error actualizando restaurante:', error);
  }
}

fixDondeNando();