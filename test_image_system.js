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

async function testImageSystem() {
  console.log('🧪 ===== PRUEBA DEL SISTEMA DE IMÁGENES =====\n');
  
  try {
    // Crear restaurante de prueba SIN imágenes (para que pruebes el sistema)
    const testRestaurant = {
      name: 'Restaurante Prueba Sistema',
      address: 'Calle de Prueba, Managua',
      phone: '8888-0000',
      city: 'Managua',
      department: 'Managua',
      category: 'Restaurante',
      type: 'Restaurante',
      description: 'Restaurante para probar el sistema de imágenes',
      rating: 0,
      priceRange: '$',
      openingHours: 'Lunes a Domingo: 9:00 - 21:00',
      websiteUrl: '',
      hasReservations: false,
      hasDelivery: false,
      hasWifi: false,
      hasParking: false,
      imageUrl: '', // VACÍO - para que pruebes el sistema
      imageUrls: [], // VACÍO - para que pruebes el sistema
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      mapsQuery: 'Calle de Prueba, Managua'
    };
    
    console.log('📝 Creando restaurante de prueba SIN imágenes...');
    console.log(`   📛 Nombre: ${testRestaurant.name}`);
    console.log(`   📍 Ubicación: ${testRestaurant.city}`);
    console.log(`   🖼️ Imágenes: NINGUNA (para que pruebes)`);
    
    const docRef = await addDoc(collection(db, 'restaurants'), testRestaurant);
    
    console.log(`✅ Restaurante creado con ID: ${docRef.id}\n`);
    
    console.log('🎯 ===== CÓMO PROBAR EL SISTEMA =====\n');
    
    console.log('1. 🚀 Ejecuta la aplicación:');
    console.log('   npm run dev\n');
    
    console.log('2. 🌐 Ve al panel admin:');
    console.log('   http://localhost:3000/admin\n');
    
    console.log('3. 🔑 Inicia sesión como admin:');
    console.log('   Email: angelvidal878@gmail.com');
    console.log('   Contraseña: admin123\n');
    
    console.log('4. ➕ PRUEBA CREAR RESTAURANTE:');
    console.log('   - Clic en "Agregar Restaurante"');
    console.log('   - Llena los datos básicos');
    console.log('   - SUBE IMÁGENES desde tu computadora');
    console.log('   - Guarda y verifica que aparezcan\n');
    
    console.log('5. ✏️ PRUEBA EDITAR RESTAURANTE:');
    console.log(`   - Busca "${testRestaurant.name}"`);
    console.log('   - Clic en "Editar"');
    console.log('   - AGREGA IMÁGENES nuevas');
    console.log('   - Guarda y verifica cambios\n');
    
    console.log('6. 🔍 VERIFICA EN LA PÁGINA PRINCIPAL:');
    console.log('   - Ve a http://localhost:3000');
    console.log('   - Busca los restaurantes que editaste');
    console.log('   - VERIFICA que las imágenes se muestren\n');
    
    console.log('✅ ===== QUÉ ESPERAR =====\n');
    
    console.log('📤 AL SUBIR IMÁGENES:');
    console.log('   ✅ Sistema intenta ImgBB primero');
    console.log('   ✅ Si falla, usa Base64 automáticamente');
    console.log('   ✅ Progreso visible en la interfaz');
    console.log('   ✅ URLs guardadas en Firebase\n');
    
    console.log('👁️ AL VER IMÁGENES:');
    console.log('   ✅ Se muestran en la página principal');
    console.log('   ✅ Se muestran en el panel admin');
    console.log('   ✅ Se muestran en modo editar');
    console.log('   ✅ Placeholder si no hay imagen\n');
    
    console.log('🔧 ===== SI HAY PROBLEMAS =====\n');
    
    console.log('❌ Si no se suben las imágenes:');
    console.log('   - Verifica que sean JPG, PNG, GIF o WebP');
    console.log('   - Verifica que sean menores a 10MB');
    console.log('   - Revisa la consola del navegador (F12)\n');
    
    console.log('❌ Si no se ven las imágenes:');
    console.log('   - Verifica que se guardaron en Firebase');
    console.log('   - Revisa la consola del navegador');
    console.log('   - Verifica tu conexión a internet\n');
    
    console.log('🎉 ===== RESULTADO ESPERADO =====\n');
    console.log('✅ Sistema de imágenes 100% funcional');
    console.log('✅ Crear restaurantes con imágenes');
    console.log('✅ Editar y agregar imágenes');
    console.log('✅ Visualización perfecta en la web');
    
    console.log(`\n🆔 ID del restaurante de prueba: ${docRef.id}`);
    
  } catch (error) {
    console.error('❌ Error:', error);
  }
}

testImageSystem();