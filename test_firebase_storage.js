#!/usr/bin/env node

/**
 * 🔥 TEST FIREBASE STORAGE - VERIFICAR CONFIGURACIÓN
 * 
 * Este script verifica que Firebase Storage esté configurado correctamente
 * y puede subir imágenes reales
 */

const { initializeApp } = require('firebase/app');
const { getStorage, ref, uploadBytes, getDownloadURL } = require('firebase/storage');

// Configuración Firebase - DEBE SER LA MISMA QUE EN LA APP
const firebaseConfig = {
  apiKey: "AIzaSyCUev6n5_lySLwfkl9FrqIB7wHEdrRZI0o",
  authDomain: "starrank-36199.firebaseapp.com",
  projectId: "starrank-36199",
  storageBucket: "starrank-36199.firebasestorage.app",
  messagingSenderId: "1080832473181",
  appId: "1:1080832473181:web:ee90cfcb98b13e80fd75b4"
};

async function testFirebaseStorage() {
  console.log('🔥 VERIFICANDO FIREBASE STORAGE');
  console.log('=' .repeat(50));
  
  try {
    // Inicializar Firebase
    console.log('🚀 Inicializando Firebase...');
    const app = initializeApp(firebaseConfig);
    const storage = getStorage(app);
    console.log('✅ Firebase inicializado correctamente');
    
    // Crear un archivo de prueba
    console.log('\n📝 Creando archivo de prueba...');
    const testContent = 'Este es un archivo de prueba para verificar Firebase Storage';
    const testFile = new Blob([testContent], { type: 'text/plain' });
    
    // Crear referencia
    const timestamp = Date.now();
    const testRef = ref(storage, `test/test_${timestamp}.txt`);
    console.log(`📁 Referencia creada: test/test_${timestamp}.txt`);
    
    // Intentar subir archivo
    console.log('📤 Subiendo archivo de prueba...');
    const snapshot = await uploadBytes(testRef, testFile);
    console.log('✅ Archivo subido exitosamente');
    
    // Obtener URL de descarga
    console.log('🔗 Obteniendo URL de descarga...');
    const downloadURL = await getDownloadURL(snapshot.ref);
    console.log('✅ URL obtenida exitosamente');
    console.log(`🌐 URL: ${downloadURL}`);
    
    // Verificar configuración
    console.log('\n🔧 CONFIGURACIÓN VERIFICADA:');
    console.log('   ✅ Firebase Storage habilitado');
    console.log('   ✅ Reglas de seguridad permiten subida');
    console.log('   ✅ Bucket de almacenamiento accesible');
    console.log('   ✅ URLs de descarga funcionando');
    
    console.log('\n🎉 FIREBASE STORAGE FUNCIONANDO CORRECTAMENTE');
    console.log('🚀 El sistema de imágenes reales debería funcionar');
    
  } catch (error) {
    console.error('\n❌ ERROR EN FIREBASE STORAGE:', error);
    
    if (error.code === 'storage/unauthorized') {
      console.log('\n🔧 PROBLEMA DE PERMISOS:');
      console.log('   1. Ve a Firebase Console > Storage');
      console.log('   2. Ve a la pestaña "Rules"');
      console.log('   3. Cambia las reglas a:');
      console.log('      rules_version = "2";');
      console.log('      service firebase.storage {');
      console.log('        match /b/{bucket}/o {');
      console.log('          match /{allPaths=**} {');
      console.log('            allow read, write: if true;');
      console.log('          }');
      console.log('        }');
      console.log('      }');
      console.log('   4. Publica las reglas');
    } else if (error.code === 'storage/bucket-not-found') {
      console.log('\n🔧 PROBLEMA DE BUCKET:');
      console.log('   1. Ve a Firebase Console > Storage');
      console.log('   2. Inicializa Firebase Storage');
      console.log('   3. Selecciona una región');
      console.log('   4. Configura las reglas de seguridad');
    } else {
      console.log('\n🔧 POSIBLES SOLUCIONES:');
      console.log('   1. Verificar conexión a internet');
      console.log('   2. Verificar configuración de Firebase');
      console.log('   3. Verificar que Storage esté habilitado');
      console.log('   4. Verificar reglas de seguridad');
    }
  }
}

// Ejecutar test
testFirebaseStorage().then(() => {
  console.log('\n✅ Test completado');
  process.exit(0);
}).catch((error) => {
  console.error('\n❌ Error fatal:', error);
  process.exit(1);
});