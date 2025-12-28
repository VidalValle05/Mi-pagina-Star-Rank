# 🎯 GUÍA COMPLETA DE PRUEBAS - STARRANK

## 🚀 **PASO 1: Ejecutar la Aplicación**

```bash
# 1. Abrir terminal en la carpeta del proyecto
cd starrank-web

# 2. Instalar dependencias (solo la primera vez)
npm install

# 3. Ejecutar servidor de desarrollo
npm run dev

# 4. Abrir navegador en:
http://localhost:3000
```

---

## 🔐 **PASO 2: Credenciales de Prueba Creadas**

### 👤 **USUARIO NORMAL**
```
Email: usuario@starrank.com
Contraseña: usuario123
```

### 🏪 **PROPIETARIO**
```
Email: propietario@starrank.com
Contraseña: propietario123
```

### ⚙️ **ADMINISTRADOR**
```
Email: admin@starrank.com
Contraseña: admin123
```

---

## 🧪 **PASO 3: Qué Probar**

### **A. Como Usuario Normal:**

1. **Ir a:** http://localhost:3000
2. **Hacer clic en:** "Iniciar Sesión"
3. **Usar:** usuario@starrank.com / usuario123
4. **Observar:**
   - ✅ Navbar cambia a mostrar tu nombre
   - ✅ Menú: Inicio, Nosotros, Contacto
   - ✅ Puedes ver restaurantes
   - ✅ Puedes buscar restaurantes

### **B. Como Propietario:**

1. **Cerrar sesión** (clic en tu nombre → Cerrar Sesión)
2. **Iniciar sesión con:** propietario@starrank.com / propietario123
3. **Observar:**
   - ✅ Aparece "Soy Propietario" en el menú
   - ✅ Dropdown con "Mi Restaurante"
   - ✅ Clic en "Mi Restaurante" → Dashboard del propietario
   - ✅ Dashboard con estadísticas y opciones

### **C. Como Administrador:**

1. **Cerrar sesión**
2. **Iniciar sesión con:** admin@starrank.com / admin123
3. **Observar:**
   - ✅ Dropdown con "Panel Admin"
   - ✅ Clic en "Panel Admin" → Panel de administración

---

## 📱 **PASO 4: Funcionalidades Disponibles**

### **Páginas que Funcionan:**
- ✅ **Inicio** - Lista de restaurantes
- ✅ **Login** - Con credenciales de prueba visibles
- ✅ **Registro de Propietarios** - Formulario completo
- ✅ **Dashboard de Propietarios** - Estadísticas y gestión
- ✅ **Panel de Admin** - Gestión del sistema

### **Funcionalidades Implementadas:**
- ✅ **Autenticación** - Login/logout con Firebase
- ✅ **Roles de Usuario** - Normal, Propietario, Admin
- ✅ **Búsqueda** - Filtrar restaurantes por nombre/ciudad
- ✅ **Responsive** - Funciona en móvil y desktop
- ✅ **Navegación** - Menús dinámicos según rol

---

## 🔄 **PASO 5: Flujo de Prueba Completo**

### **Flujo 1: Usuario Normal**
```
1. Ir a http://localhost:3000
2. Clic "Iniciar Sesión"
3. Usar: usuario@starrank.com / usuario123
4. Explorar restaurantes
5. Usar barra de búsqueda
6. Cerrar sesión
```

### **Flujo 2: Propietario**
```
1. Iniciar sesión: propietario@starrank.com / propietario123
2. Clic "Mi Restaurante" en dropdown
3. Ver dashboard con estadísticas
4. Explorar opciones de gestión
5. Cerrar sesión
```

### **Flujo 3: Administrador**
```
1. Iniciar sesión: admin@starrank.com / admin123
2. Clic "Panel Admin" en dropdown
3. Ver panel de administración
4. Explorar opciones de gestión
5. Cerrar sesión
```

### **Flujo 4: Registro de Propietario**
```
1. Ir a "Soy Propietario" (sin estar logueado)
2. Llenar formulario de registro
3. Crear cuenta nueva
4. Ver dashboard automáticamente
```

---

## 🎨 **PASO 6: Verificar Diseño**

### **Elementos Visuales:**
- ✅ **Logo:** StarRank con estrella naranja
- ✅ **Colores:** Naranja (#FB923C) y grises
- ✅ **Tipografía:** Limpia y moderna
- ✅ **Responsive:** Se adapta a diferentes pantallas
- ✅ **Iconos:** React Icons en toda la interfaz

### **Componentes:**
- ✅ **Navbar:** Dinámico según usuario
- ✅ **Footer:** Enlaces y información
- ✅ **Cards:** Restaurantes con estrellas
- ✅ **Formularios:** Login y registro estilizados

---

## 🛠️ **PASO 7: Próximos Pasos**

### **Lo que Funciona Ahora:**
- ✅ Autenticación completa
- ✅ Roles y permisos
- ✅ Navegación dinámica
- ✅ Diseño responsive
- ✅ Búsqueda básica

### **Por Implementar:**
- 🔄 Gestión completa de restaurantes
- 🔄 Sistema de reseñas y calificaciones
- 🔄 Subida de imágenes
- 🔄 Notificaciones
- 🔄 Estadísticas avanzadas

---

## 📞 **PASO 8: Soporte**

### **Si algo no funciona:**
1. **Verificar:** Node.js instalado (v18+)
2. **Ejecutar:** `npm install` nuevamente
3. **Verificar:** Puerto 3000 disponible
4. **Revisar:** Consola del navegador (F12)

### **Comandos Útiles:**
```bash
# Reinstalar dependencias
npm install

# Limpiar caché
npm run build

# Verificar errores
npm run lint
```

---

**¡Todo listo para seguir desarrollando!** 🎉

Las credenciales están creadas y funcionando. Ahora podemos continuar agregando más funcionalidades paso a paso.