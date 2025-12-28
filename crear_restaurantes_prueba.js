#!/usr/bin/env node

/**
 * 🍽️ CREAR RESTAURANTES DE PRUEBA - STARRANK
 * 
 * Este script crea restaurantes de prueba con imágenes para verificar
 * que el sistema funcione correctamente
 */

const { initializeApp } = require('firebase/app');
const { getFirestore, collection, addDoc, getDocs } = require('firebase/firestore');

// Configuración Firebase
const firebaseConfig = {
  apiKey: "AIzaSyDGpAHia_wEmrhnmYjrPf1n1TrAyiIKLME",
  authDomain: "starrank-40e59.firebaseapp.com",
  projectId: "starrank-40e59",
  storageBucket: "starrank-40e59.firebasestorage.app",
  messagingSenderId: "794654924978",
  appId: "1:794654924978:web:7c5777747ec4b4ac8c5c5c"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Restaurantes de prueba con imágenes
const restaurantesPrueba = [
  {
    name: "Restaurante Demo 1",
    address: "Centro Comercial Managua, Local 15",
    phone: "2222-3333",
    city: "Managua",
    department: "Managua",
    category: "Restaurante",
    description: "Restaurante de prueba con excelente comida nicaragüense y ambiente familiar.",
    rating: 4.5,
    priceRange: "$",
    openingHours: "Lunes a Domingo: 8:00 - 22:00",
    websiteUrl: "",
    hasReservations: true,
    hasDelivery: true,
    hasWifi: true,
    hasParking: true,
    imageUrl: "https://picsum.photos/400/300?random=demo1",
    imageUrls: [
      "https://picsum.photos/400/300?random=demo1",
      "https://picsum.photos/400/300?random=demo1b",
      "https://picsum.photos/400/300?random=demo1c"
    ],
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    mapsQuery: "Centro Comercial Managua, Local 15"
  },
  {
    name: "Cafetería Demo 2",
    address: "Plaza Inter, Segundo Piso",
    phone: "8888-9999",
    city: "Managua",
    department: "Managua",
    category: "Cafetería",
    description: "Cafetería moderna con los mejores cafés de Nicaragua y repostería artesanal.",
    rating: 4.2,
    priceRange: "$",
    openingHours: "Lunes a Sábado: 7:00 - 20:00",
    websiteUrl: "",
    hasReservations: false,
    hasDelivery: true,
    hasWifi: true,
    hasParking: true,
    imageUrl: "https://picsum.photos/400/300?random=demo2",
    imageUrls: [
      "https://picsum.photos/400/300?random=demo2",
      "https://picsum.photos/400/300?random=demo2b"
    ],
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    mapsQuery: "Plaza Inter, Segundo Piso"
  },
  {
    name: "Bar Demo 3",
    address: "Zona Rosa, Calle Principal",
    phone: "7777-5555",
    city: "Managua",
    department: "Managua",
    category: "Bar",
    description: "Bar con ambiente relajado, música en vivo los fines de semana y excelentes cócteles.",
    rating: 4.0,
    priceRange: "$$",
    openingHours: "Miércoles a Domingo: 18:00 - 02:00",
    websiteUrl: "",
    hasReservations: true,
    hasDelivery: false,
    hasWifi: true,
    hasParking: false,
    imageUrl: "https://picsum.photos/400/300?random=demo3",
    imageUrls: [
      "https://picsum.photos/400/300?random=demo3",
      "https://picsum.photos/400/300?random=demo3b",
      "https://picsum.photos/400/300?random=demo3c",
      "https://picsum.photos/400/300?random=demo3d"
    ],
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    mapsQuery: "Zona Rosa, Calle Principal"
  },
  {
    name: "Restaurante Sin Imágenes",
    address: "Barrio Central, Casa 123",
    phone: "6666-7777",
    city: "León",
    department: "León",
    category: "Comida Típica",
    description: "Restaurante tradicional sin imágenes para probar el sistema de placeholder.",
    rating: 3.8,
    priceRange: "$",
    openingHours: "Lunes a Domingo: 10:00 - 21:00",
    websiteUrl: "",
    hasReservations: false,
    hasDelivery: false,
    hasWifi: false,
    hasParking: true,
    imageUrl: "",
    imageUrls: [],
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    mapsQuery: "Barrio Central, Casa 123"
  }
];

async function crearRestaurantesPrueba() {
  console.log('🍽️ CREANDO RESTAURANTES DE PRUEBA');
  console.log('=' .repeat(40));
  
  try {
    // Verificar si ya existen restaurantes
    console.log('🔍 Verificando restaurantes existentes...');
    const restaurantsRef = collection(db, 'restaurants');
    const snapshot = await getDocs(restaurantsRef);
    
    if (snapshot.size > 0) {
      console.log(`⚠️  Ya existen ${snapshot.size} restaurantes en la base de datos`);
      console.log('💡 Si quieres crear restaurantes de prueba adicionales, continúa');
      console.log('💡 Si quieres empezar desde cero, elimina los existentes primero');
    }
    
    // Crear restaurantes de prueba
    console.log('\n📝 Creando restaurantes de prueba...');
    
    for (let i = 0; i < restaurantesPrueba.length; i++) {
      const restaurante = restaurantesPrueba[i];
      
      try {
        console.log(`   ${i + 1}. Creando "${restaurante.name}"...`);
        
        const docRef = await addDoc(restaurantsRef, restaurante);
        
        console.log(`   ✅ "${restaurante.name}" creado con ID: ${docRef.id}`);
        console.log(`      - Imágenes: ${restaurante.imageUrls.length}`);
        console.log(`      - Categoría: ${restaurante.category}`);
        console.log(`      - Ciudad: ${restaurante.city}`);
        
      } catch (error) {
        console.error(`   ❌ Error creando "${restaurante.name}":`, error.message);
      }
    }
    
    // Verificar resultado final
    console.log('\n📊 Verificando resultado...');
    const finalSnapshot = await getDocs(restaurantsRef);
    console.log(`✅ Total restaurantes en la base de datos: ${finalSnapshot.size}`);
    
    // Mostrar estadísticas
    let conImagenes = 0;
    let sinImagenes = 0;
    
    finalSnapshot.forEach((doc) => {
      const data = doc.data();
      const imageUrls = data.imageUrls || [];
      
      if (Array.isArray(imageUrls) && imageUrls.length > 0) {
        conImagenes++;
      } else {
        sinImagenes++;
      }
    });
    
    console.log(`   - Con imágenes: ${conImagenes}`);
    console.log(`   - Sin imágenes: ${sinImagenes}`);
    
    // Instrucciones finales
    console.log('\n🎯 PRÓXIMOS PASOS:');
    console.log('   1. Abrir: http://localhost:3001');
    console.log('   2. Verificar que se muestren los restaurantes con imágenes');
    console.log('   3. Ir a: http://localhost:3001/admin');
    console.log('   4. Iniciar sesión: angelvidal878@gmail.com / admin123');
    console.log('   5. Probar agregar más restaurantes');
    console.log('   6. Probar editar restaurantes existentes');
    
    console.log('\n✅ RESTAURANTES DE PRUEBA CREADOS EXITOSAMENTE');
    
  } catch (error) {
    console.error('❌ Error creando restaurantes de prueba:', error);
    
    if (error.code === 'permission-denied') {
      console.log('\n🔧 PROBLEMA DE PERMISOS:');
      console.log('   1. Verifica que estés conectado a internet');
      console.log('   2. Verifica las reglas de Firestore');
      console.log('   3. Intenta desde el panel admin de la aplicación');
    }
  }
}

// Ejecutar creación
crearRestaurantesPrueba().then(() => {
  console.log('\n🎉 Proceso completado');
  process.exit(0);
}).catch((error) => {
  console.error('❌ Error fatal:', error);
  process.exit(1);
});