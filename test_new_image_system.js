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

// URLs de prueba del nuevo sistema (ImgBB)
const testImageUrls = [
  'https://i.ibb.co/sample1.jpg', // Estas se generarán cuando subas imágenes reales
  'https://i.ibb.co/sample2.jpg',
  'https://i.ibb.co/sample3.jpg'
];

async function testNewImageSystem() {
  console.log('🧪 ===== PRUEBA DEL NUEVO SISTEMA DE IMÁGENES =====\n');
  
  try {
    console.log('📝 1. Creando restaurante de prueba con nuevo sistema...');
    
    // Datos del restaurante de prueba
    const restaurantData = {
      name: 'Restaurante Nuevo Sistema',
      address: 'Avenida Central, Managua',
      phone: '8888-7777',
      city: 'Managua',
      department: 'Managua',
      category: 'Restaurante',
      type: 'Restaurante',
      description: 'Restaurante de prueba para el nuevo sistema de imágenes ImgBB',
      rating: 4.8,
      priceRange: '$$',
      openingHours: 'Lunes a Domingo: 9:00 - 23:00',
      websiteUrl: 'https://www.nuevo-sistema.com',
      hasReservations: true,
      hasDelivery: true,
      hasWifi: true,
      hasParking: true,
      imageUrl: '', // Se llenará cuando subas imágenes reales
      imageUrls: [], // Se llenará cuando subas imágenes reales
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      mapsQuery: 'Avenida Central, Managua',
      uploadSystem: 'imgbb' // Marcador del nuevo sistema
    };
    
    console.log(`   📛 Nombre: ${restaurantData.name}`);
    console.log(`   📍 Ubicación: ${restaurantData.city}, ${restaurantData.department}`);
    console.log(`   🔧 Sistema: ImgBB (nuevo)`);
    
    // Crear el documento en Firestore
    const docRef = await addDoc(collection(db, 'restaurants'), restaurantData);
    
    console.log(`✅ Restaurante creado exitosamente con ID: ${docRef.id}`);
    
    console.log('\n🎯 2. Próximos pasos para completar la prueba:');
    
    console.log('   1. 🚀 Ejecuta la aplicación:');
    console.log('      npm run dev');
    
    console.log('\n   2. 🌐 Ve al panel admin:');
    console.log('      http://localhost:3000/admin');
    
    console.log('\n   3. 🔑 Inicia sesión:');
    console.log('      Email: angelvidal878@gmail.com');
    console.log('      Contraseña: admin123');
    
    console.log('\n   4. ✏️ Edita el restaurante recién creado:');
    console.log(`      - Busca: "${restaurantData.name}"`);
    console.log('      - Haz clic en el botón de editar');
    console.log('      - Sube imágenes desde tu computadora');
    console.log('      - Guarda los cambios');
    
    console.log('\n   5. 🔍 Verifica el resultado:');
    console.log('      - Ve a la página principal: http://localhost:3000');
    console.log('      - Busca el restaurante en la lista');
    console.log('      - Verifica que las imágenes se muestren correctamente');
    
    console.log('\n✅ 3. Qué esperar:');
    
    const expectations = [
      '✅ Subida de imágenes sin errores',
      '✅ URLs de ImgBB generadas automáticamente',
      '✅ Imágenes visibles inmediatamente',
      '✅ Fallback a Base64 si ImgBB falla',
      '✅ Modo editar funcionando perfectamente',
      '✅ Sin necesidad de configuración externa'
    ];
    
    expectations.forEach(expectation => {
      console.log(`   ${expectation}`);
    });
    
    console.log('\n🔧 4. Si hay problemas:');
    
    console.log('   📊 Revisa la consola del navegador:');
    console.log('      - F12 > Console');
    console.log('      - Busca mensajes de [SIMPLE] o errores');
    
    console.log('\n   🔄 El sistema tiene fallbacks automáticos:');
    console.log('      - Si ImgBB falla → usa Base64');
    console.log('      - Si Base64 falla → muestra error claro');
    console.log('      - Siempre intenta guardar el restaurante');
    
    console.log('\n🎉 5. Ventajas del nuevo sistema:');
    
    const advantages = [
      '🚀 Funciona inmediatamente (sin registro)',
      '⚡ Más rápido que Imgur',
      '🔒 Más confiable (menos límites)',
      '🌐 CDN global incluido',
      '💾 Fallback automático',
      '🛠️ Sin configuración necesaria'
    ];
    
    advantages.forEach(advantage => {
      console.log(`   ${advantage}`);
    });
    
    console.log(`\n🆔 ID del restaurante de prueba: ${docRef.id}`);
    console.log('📝 Usa este ID para identificar el restaurante en el panel admin.');
    
  } catch (error) {
    console.error('❌ Error en la prueba:', error);
  }
}

testNewImageSystem();