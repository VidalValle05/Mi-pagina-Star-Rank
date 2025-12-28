# StarRank Web - Plataforma de Restaurantes de Nicaragua

Página web profesional para descubrir, calificar y gestionar restaurantes en Nicaragua.

## 🚀 Características

### Para Usuarios
- ✅ Explorar restaurantes con filtros avanzados
- ✅ Ver detalles completos con galería de fotos
- ✅ Sistema de calificación con estrellas
- ✅ Leer y escribir reseñas
- ✅ Guardar favoritos
- ✅ Búsqueda inteligente
- ✅ Mapa de ubicaciones

### Para Propietarios
- ✅ Registro y gestión de restaurante
- ✅ Panel de control completo
- ✅ Subir y gestionar fotos
- ✅ Responder a reseñas
- ✅ Ver estadísticas y analíticas
- ✅ **3 Planes de Suscripción:**
  - **Básico** (Gratis): Perfil básico, 3 fotos
  - **Premium** ($29.99/mes): Perfil destacado, 20 fotos, analíticas
  - **Enterprise** ($79.99/mes): Todo ilimitado, reservas, chat, API

### Para Administradores
- ✅ Panel de administración completo
- ✅ Gestión de restaurantes y usuarios
- ✅ Aprobar/rechazar propietarios
- ✅ Estadísticas globales

## 🛠️ Tecnologías

- **Frontend:** Next.js 14 + TypeScript
- **Estilos:** Tailwind CSS
- **Backend:** Firebase (Firestore, Auth, Storage)
- **Iconos:** React Icons
- **Imágenes:** Next/Image optimizado

## 📦 Instalación

### 1. Instalar dependencias

```bash
cd starrank-web
npm install
```

### 2. Configurar Firebase

Edita `lib/firebase.ts` con tus credenciales de Firebase:

```typescript
const firebaseConfig = {
  apiKey: "TU_API_KEY",
  authDomain: "TU_AUTH_DOMAIN",
  projectId: "TU_PROJECT_ID",
  storageBucket: "TU_STORAGE_BUCKET",
  messagingSenderId: "TU_MESSAGING_SENDER_ID",
  appId: "TU_APP_ID"
};
```

### 3. Ejecutar en desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000)

### 4. Compilar para producción

```bash
npm run build
npm start
```

## 📁 Estructura del Proyecto

```
starrank-web/
├── app/                    # Páginas de Next.js
│   ├── page.tsx           # Página principal
│   ├── plans/             # Planes de pago
│   ├── restaurant/        # Detalle de restaurante
│   ├── owner/             # Panel de propietario
│   └── admin/             # Panel de administración
├── components/            # Componentes reutilizables
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── Hero.tsx
│   ├── RestaurantCard.tsx
│   └── FilterBar.tsx
├── lib/                   # Utilidades
│   └── firebase.ts        # Configuración de Firebase
├── types/                 # Tipos de TypeScript
│   └── index.ts
└── public/                # Archivos estáticos
```

## 🎨 Componentes Creados

### ✅ Componentes Base
- [x] Navbar responsive
- [x] Footer completo
- [x] Hero section
- [x] RestaurantCard
- [x] FilterBar

### ✅ Páginas
- [x] Home (página principal)
- [x] Plans (planes de pago)
- [ ] Restaurant Detail (en progreso)
- [ ] Owner Dashboard (en progreso)
- [ ] Admin Panel (en progreso)

## 🔥 Conexión con Firebase

La web usa la **misma base de datos** que la app Android:

- **Firestore:** Restaurantes, usuarios, reseñas
- **Storage:** Imágenes de restaurantes
- **Auth:** Autenticación de usuarios y propietarios

## 🚀 Próximos Pasos

1. ✅ Estructura base creada
2. ✅ Página principal funcional
3. ✅ Sistema de filtros
4. ✅ Planes de pago
5. ⏳ Página de detalle de restaurante
6. ⏳ Panel de propietario
7. ⏳ Sistema de autenticación
8. ⏳ Panel de administración
9. ⏳ Sistema de pagos (Stripe)
10. ⏳ Deploy a producción

## 📝 Notas

- La configuración de Firebase debe coincidir con la app Android
- Los planes de pago están listos para integrar con Stripe
- El diseño es completamente responsive
- SEO optimizado para Google

## 🤝 Soporte

Para soporte o preguntas:
- Email: info@starrank.com.ni
- Teléfono: +505 8975-3014

---

**Versión:** 1.0.0  
**Última actualización:** Diciembre 2025
