# 🔐 CREDENCIALES DE PRUEBA - STARRANK

## 📧 Usuarios de Prueba Creados

### 👤 **USUARIO NORMAL**
- **Email:** `usuario@starrank.com`
- **Contraseña:** `usuario123`
- **Rol:** Usuario regular
- **Permisos:** Ver restaurantes, hacer reseñas, calificar

---

### 🏪 **PROPIETARIO DE RESTAURANTE**
- **Email:** `propietario@starrank.com`
- **Contraseña:** `propietario123`
- **Rol:** Propietario
- **Permisos:** Registrar restaurante, gestionar menú, ver estadísticas

---

### ⚙️ **ADMINISTRADOR**
- **Email:** `admin@starrank.com`
- **Contraseña:** `admin123`
- **Rol:** Administrador
- **Permisos:** Gestión completa del sistema, moderar contenido

---

## 🚀 Cómo Usar las Credenciales

### 1. **Iniciar la aplicación:**
```bash
npm run dev
```

### 2. **Ir a la página de login:**
```
http://localhost:3000/login
```

### 3. **Usar cualquiera de las credenciales de arriba**

---

## 🔧 Crear Usuarios Adicionales

Si necesitas crear más usuarios de prueba, ejecuta:

```bash
node scripts/create-test-users.js
```

---

## 📱 Funcionalidades por Rol

### **Usuario Normal:**
- ✅ Ver lista de restaurantes
- ✅ Buscar restaurantes
- ✅ Ver detalles de restaurantes
- ✅ Hacer reseñas y calificaciones
- ✅ Ver su perfil

### **Propietario:**
- ✅ Todo lo del usuario normal
- ✅ Registrar su restaurante
- ✅ Gestionar información del restaurante
- ✅ Ver estadísticas de su restaurante
- ✅ Responder a reseñas

### **Administrador:**
- ✅ Todo lo anterior
- ✅ Panel de administración
- ✅ Gestionar todos los restaurantes
- ✅ Moderar reseñas
- ✅ Gestionar usuarios
- ✅ Ver estadísticas globales

---

## 🔄 Cambiar de Usuario

Para probar diferentes roles:

1. Cerrar sesión (botón en el navbar)
2. Iniciar sesión con diferentes credenciales
3. Observar los cambios en el menú y permisos

---

## 📝 Notas Importantes

- Las contraseñas son simples para pruebas
- En producción usar contraseñas seguras
- Los usuarios se crean automáticamente en Firebase
- Los roles se almacenan en Firestore

---

**¡Listo para probar todas las funcionalidades!** 🎉