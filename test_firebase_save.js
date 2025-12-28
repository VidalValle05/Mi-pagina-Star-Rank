#!/usr/bin/env node

/**
 * 🔥 TEST DIRECTO - GUARDADO EN FIREBASE
 * 
 * Este script prueba directamente el guardado en Firebase
 * para verificar que las imágenes se guarden correctamente
 */

const { initializeApp } = require('firebase/app');
const { getFirestore, collection, addDoc, doc, updateDoc } = require('firebase/firestore');

// Configuración Firebase
const firebaseConfig = {
  apiKey: "AIzaSyCUev6n5_lySLwfkl9FrqIB7wHEdrRZI0o",
  authDomain: "starrank-36199.firebaseapp.com",
  projectId: "starrank-36199",
  storageBucket: "starrank-36199.firebasestorage.app",
  messagingSenderId: "1080832473181",
  appId: "1:1080832473181:web:ee90cfcb98b13e80fd75b4"
};

async function testFirebaseSave() {
  console.log('🔥 TEST DIRECTO - GUARDADO EN FIREBASE');
  console.log('=' .repeat(50));
  
  try {
    // Inicializar Firebase
    console.log('🚀 Inicializando Firebase...');
    const app = initializeApp(firebaseConfig);
    const db = getFirestore(app);
    console.log('✅ Firebase inicializado correctamente');
    
    // Crear restaurante de prueba
    console.log('\n📝 Creando restaurante de prueba...');
    
    const restaurantePrueba = {
      name: 'TEST - Restaurante con Imágenes Reales',
      address: 'Calle de Prueba 123',
      phone: '8888-1234',
      city: 'Managua',
      department: 'Managua',
      category: 'Restaurante',
      type: 'Restaurante',
      description: 'Restaurante de prueba para verificar sistema de imágenes',
      rating: 0,
      priceRange: '$',
      openingHours: 'Lunes a Domingo: 8:00 - 22:00',
      websiteUrl: '',
      hasReservations: false,
      hasDelivery: false,
      hasWifi: false,
      hasParking: false,
      imageUrl: '',
      imageUrls: [],
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      mapsQuery: 'Calle de Prueba 123'
    };
    
    console.log('💾 Guardando restaurante base...');
    const docRef = await addDoc(collection(db, 'restaurants'), restaurantePrueba);
    console.log(`✅ Restaurante guardado con ID: ${docRef.id}`);
    
    // Simular URLs de imágenes (como las que debería generar Imgur)
    console.log('\n📸 Simulando URLs de imágenes...');
    
    const imagenesSimuladas = [
      'https://i.imgur.com/TEST123.jpeg',
      'https://i.imgur.com/TEST456.png',
      'https://i.imgur.com/TEST789.jpg'
    ];
    
    console.log('📤 URLs de imágenes simuladas:');
    imagenesSimuladas.forEach((url, index) => {
      console.log(`   ${index + 1}. ${url}`);
    });
    
    // Actualizar restaurante con imágenes
    console.log('\n💾 Actualizando restaurante con imágenes...');
    
    await updateDoc(doc(db, 'restaurants', docRef.id), {
      imageUrl: imagenesSimuladas[0],
      imageUrls: imagenesSimuladas,
      updatedAt: new Date().toISOString()
    });
    
    console.log('✅ Restaurante actualizado con imágenes');
    
    // Verificar resultado
    console.log('\n🔍 VERIFICACIÓN:');
    console.log('   ✅ Restaurante creado exitosamente');
    console.log('   ✅ Imágenes agregadas correctamente');
    console.log('   ✅ Firebase acepta las URLs');
    console.log('   ✅ Proceso de guardado funcional');
    
    console.log('\n📊 DATOS GUARDADOS:');
    console.log(`   - ID: ${docRef.id}`);
    console.log(`   - Nombre: ${restaurantePrueba.name}`);
    console.log(`   - Imagen principal: ${imagenesSimuladas[0]}`);
    console.log(`   - Total imágenes: ${imagenesSimuladas.length}`);
    
    console.log('\n🎯 PRÓXIMO PASO:');
    console.log('   1. Ve a Firebase Console');
    console.log('   2. Abre Firestore > restaurants');
    console.log(`   3. Busca el documento: ${docRef.id}`);
    console.log('   4. Verifica que tenga imageUrl e imageUrls');
    
    console.log('\n✅ TEST DE GUARDADO EXITOSO');
    console.log('🚀 El problema NO está en Firebase, está en la subida de imágenes');
    
  } catch (error) {
    console.error('\n❌ ERROR EN TEST DE FIREBASE:', error);
    
    if (error.code === 'permission-denied') {
      console.log('\n🔧 PROBLEMA DE PERMISOS:');
      console.log('   1. Verifica reglas de Firestore');
      console.log('   2. Verifica conexión a internet');
      console.log('   3. Verifica configuración de Firebase');
    }
  }
}

// Ejecutar test
testFirebaseSave().then(() => {
  console.log('\n🎉 Test completado');
  process.exit(0);
}).catch((error) => {
  console.error('\n❌ Error fatal:', error);
  process.exit(1);
});