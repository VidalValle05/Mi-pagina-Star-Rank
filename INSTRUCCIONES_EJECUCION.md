# 🚀 INSTRUCCIONES PARA EJECUTAR LA PÁGINA WEB

## Pasos Rápidos

### 1️⃣ Abrir Terminal en la Carpeta del Proyecto

```cmd
cd starrank-web
```

### 2️⃣ Instalar Dependencias (Solo la Primera Vez)

```cmd
npm install
```

**Espera a que termine la instalación** (puede tardar 2-3 minutos)

### 3️⃣ Configurar Firebase

Edita el archivo `lib/firebase.ts` y reemplaza con tus credenciales reales de Firebase:

```typescript
const firebaseConfig = {
  apiKey: "TU_API_KEY_AQUI",
  authDomain: "TU_AUTH_DOMAIN_AQUI",
  projectId: "TU_PROJECT_ID_AQUI",
  storageBucket: "TU_STORAGE_BUCKET_AQUI",
  messagingSenderId: "TU_MESSAGING_SENDER_ID_AQUI",
  appId: "TU_APP_ID_AQUI"
};
```

### 4️⃣ Ejecutar el Servidor de Desarrollo

```cmd
npm run dev
```

### 5️⃣ Abrir en el Navegador

Abre tu navegador y ve a:

```
http://localhost:3000
```

---

## ✅ Verificación

Si todo está correcto, deberías ver:

- ✅ Navbar con logo "QualiRate"
- ✅ Título: "Encuentra los mejores bares y restaurantes de Nicaragua según la opinión de la gente"
- ✅ Barra de búsqueda
- ✅ Mapa de Nicaragua con ciudades marcadas
- ✅ Sección "Top 10 restaurantes más valorados esta semana"
- ✅ Tarjetas de restaurantes con imágenes, estrellas y descripción
- ✅ Footer con enlaces

---

## 🔧 Solución de Problemas

### Error: "npm no se reconoce como comando"

**Solución:** Instala Node.js desde https://nodejs.org/

### Error: "Cannot find module 'next'"

**Solución:** Ejecuta `npm install` nuevamente

### Error: "Firebase not configured"

**Solución:** Verifica que hayas editado correctamente `lib/firebase.ts` con tus credenciales

### La página está en blanco

**Solución:** 
1. Abre la consola del navegador (F12)
2. Verifica si hay errores
3. Asegúrate de que Firebase esté configurado correctamente

### Los restaurantes no aparecen

**Solución:**
1. Verifica que tu base de datos Firebase tenga restaurantes
2. Verifica que la colección se llame "restaurants"
3. Verifica que los restaurantes tengan el campo "rating"

---

## 🎨 Características del Diseño

El diseño está basado en la imagen de referencia con:

- **Logo:** QualiRate con ícono de estrella naranja
- **Colores:** Naranja (#FB923C) y Gris oscuro
- **Tipografía:** Limpia y moderna
- **Layout:** Minimalista y profesional
- **Responsive:** Se adapta a móvil, tablet y desktop

---

## 📱 Comandos Útiles

```cmd
# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev

# Compilar para producción
npm run build

# Ejecutar en producción
npm start

# Verificar errores de TypeScript
npm run lint
```

---

## 🌐 URLs Disponibles

- **Home:** http://localhost:3000
- **About:** http://localhost:3000/about
- **Contact:** http://localhost:3000/contact
- **Detalle de Restaurante:** http://localhost:3000/restaurant/[id]

---

## 📞 Soporte

Si tienes problemas, verifica:

1. ✅ Node.js instalado (versión 18 o superior)
2. ✅ npm funcionando correctamente
3. ✅ Firebase configurado con credenciales correctas
4. ✅ Conexión a internet activa
5. ✅ Puerto 3000 disponible

---

**¡Listo! Tu página web debería estar funcionando perfectamente.** 🎉
