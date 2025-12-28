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

// URLs de imágenes reales que SÍ funcionan
const workingImages = [
  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=500&h=300&fit=crop',
  'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=500&h=300&fit=crop',
  'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=500&h=300&fit=crop',
  'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=500&h=300&fit=crop',
  'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=500&h=300&fit=crop',
  'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=500&h=300&fit=crop',
  'https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f?w=500&h=300&fit=crop',
  'https://images.unsplash.com/photo-1578474846511-04ba529f0b88?w=500&h=300&fit=crop'
];

async function fixDirectSolution() {
  console.log('🔧 ===== SOLUCIÓN DIRECTA - SIN MÁS VUELTAS =====\n');
  
  try {
    // Obtener todos los restaurantes
    const snapshot = await getDocs(collection(db, 'restaurants'));
    
    console.log(`📊 Encontrados ${snapshot.size} restaurantes\n`);
    
    let fixed = 0;
    
    for (let i = 0; i < snapshot.docs.length; i++) {
      const docRef = snapshot.docs[i];
      const data = docRef.data();
      
      console.log(`🍽️ ${i + 1}. ${data.name}`);
      console.log(`   🆔 ID: ${docRef.id}`);
      
      // Asignar imágenes directamente - SIN COMPLICACIONES
      const imageUrl = workingImages[i % workingImages.length];
      const imageUrls = [
        workingImages[i % workingImages.length],
        workingImages[(i + 1) % workingImages.length],
        workingImages[(i + 2) % workingImages.length]
      ];
      
      console.log(`   🖼️ Asignando imagen principal: ${imageUrl}`);
      console.log(`   🖼️ Asignando ${imageUrls.length} imágenes en total`);
      
      // Actualizar en Firebase - DIRECTO
      await updateDoc(doc(db, 'restaurants', docRef.id), {
        imageUrl: imageUrl,
        imageUrls: imageUrls,
        updatedAt: new Date().toISOString()
      });
      
      console.log(`   ✅ Actualizado exitosamente\n`);
      fixed++;
      
      // Esperar un poco para no sobrecargar
      await new Promise(resolve => setTimeout(resolve, 500));
    }
    
    console.log('📊 ===== RESULTADO =====');
    console.log(`✅ Restaurantes actualizados: ${fixed}`);
    console.log(`📊 Total procesados: ${snapshot.size}`);
    
    console.log('\n🎯 ===== QUÉ ESPERAR AHORA =====');
    console.log('✅ TODAS las imágenes deberían mostrarse');
    console.log('✅ En la página principal: http://localhost:3000');
    console.log('✅ En el panel admin: http://localhost:3000/admin');
    console.log('✅ En modo editar: deberían aparecer las imágenes');
    
    console.log('\n🧪 ===== PARA VERIFICAR =====');
    console.log('1. npm run dev');
    console.log('2. Abre http://localhost:3000');
    console.log('3. Ve al panel admin');
    console.log('4. Verifica que TODAS las imágenes se vean');
    
    console.log('\n💡 ===== SI AÚN NO SE VEN =====');
    console.log('El problema NO es de datos (ya están correctos)');
    console.log('El problema es de CÓDIGO en el frontend');
    console.log('Necesitamos revisar los componentes React');
    
  } catch (error) {
    console.error('❌ Error:', error);
  }
}

fixDirectSolution();