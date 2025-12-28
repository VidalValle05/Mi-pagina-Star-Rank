// Script para crear usuarios de prueba en Firebase
// Ejecutar con: node scripts/create-test-users.js

const { initializeApp } = require('firebase/app');
const { getAuth, createUserWithEmailAndPassword } = require('firebase/auth');
const { getFirestore, doc, setDoc } = require('firebase/firestore');

// Configuración de Firebase
const firebaseConfig = {
  apiKey: "AIzaSyCUev6n5_lySLwfkl9FrqIB7wHEdrRZI0o",
  authDomain: "starrank-36199.firebaseapp.com",
  projectId: "starrank-36199",
  storageBucket: "starrank-36199.firebasestorage.app",
  messagingSenderId: "1080832473181",
  appId: "1:1080832473181:web:ee90cfcb98b13e80fd75b4"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// Usuarios de prueba
const testUsers = [
  {
    email: 'usuario@starrank.com',
    password: 'usuario123',
    name: 'Usuario de Prueba',
    role: 'user'
  },
  {
    email: 'propietario@starrank.com',
    password: 'propietario123',
    name: 'Propietario de Prueba',
    role: 'owner'
  },
  {
    email: 'admin@starrank.com',
    password: 'admin123',
    name: 'Administrador',
    role: 'admin'
  }
];

async function createTestUsers() {
  console.log('🚀 Creando usuarios de prueba...\n');

  for (const userData of testUsers) {
    try {
      console.log(`📧 Creando usuario: ${userData.email}`);
      
      // Crear usuario en Firebase Auth
      const userCredential = await createUserWithEmailAndPassword(
        auth, 
        userData.email, 
        userData.password
      );
      
      const user = userCredential.user;
      
      // Guardar datos adicionales en Firestore
      await setDoc(doc(db, 'users', user.uid), {
        uid: user.uid,
        email: userData.email,
        name: userData.name,
        role: userData.role,
        createdAt: new Date(),
        updatedAt: new Date()
      });
      
      console.log(`✅ Usuario creado exitosamente: ${userData.name} (${userData.role})`);
      console.log(`   Email: ${userData.email}`);
      console.log(`   Contraseña: ${userData.password}\n`);
      
    } catch (error) {
      if (error.code === 'auth/email-already-in-use') {
        console.log(`⚠️  El usuario ${userData.email} ya existe\n`);
      } else {
        console.error(`❌ Error creando usuario ${userData.email}:`, error.message, '\n');
      }
    }
  }
  
  console.log('🎉 Proceso completado!');
  console.log('\n📋 CREDENCIALES DE PRUEBA:');
  console.log('================================');
  console.log('👤 USUARIO NORMAL:');
  console.log('   Email: usuario@starrank.com');
  console.log('   Contraseña: usuario123');
  console.log('');
  console.log('🏪 PROPIETARIO:');
  console.log('   Email: propietario@starrank.com');
  console.log('   Contraseña: propietario123');
  console.log('');
  console.log('⚙️  ADMINISTRADOR:');
  console.log('   Email: admin@starrank.com');
  console.log('   Contraseña: admin123');
  console.log('================================');
  
  process.exit(0);
}

// Ejecutar el script
createTestUsers().catch(console.error);