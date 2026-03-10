# 🔐 NexusMind MVP - Login Credentials

## ✅ Sistema de Autenticación Simplificado

Hemos implementado un sistema de login MVP **simple y funcional** sin la complejidad de AWS Cognito.

## 📧 Credenciales de Acceso

### Cuenta Demo (Recomendada)
```
Email: demo@nexusmind.ai
Password: demo123
```

### Cuenta Admin
```
Email: admin@nexusmind.ai
Password: admin123
```

### Cuenta Test
```
Email: test@nexusmind.ai
Password: test123
```

## 🚀 Cómo Usar

### Opción 1: Login Manual
1. Abre la aplicación
2. Ingresa cualquiera de los emails y passwords de arriba
3. Click en "Sign In"

### Opción 2: Quick Demo Access
1. Abre la aplicación
2. Click en el botón "Quick Demo Access"
3. Acceso instantáneo con la cuenta demo

## 🎨 Características del Login

✅ **Diseño Premium**
- Glassmorphism effects
- Animated gradient background
- NexusOwl mascot integration
- Smooth transitions

✅ **Funcionalidad**
- Validación de credenciales
- Persistencia de sesión (localStorage)
- Toast notifications
- Rutas protegidas
- Logout funcional

✅ **UX Mejorada**
- Credenciales visibles en pantalla
- Botón de acceso rápido
- Loading states
- Error handling

## 🔧 Implementación Técnica

### Archivos Creados/Modificados
- ✅ `src/pages/Login.jsx` - Página de login premium
- ✅ `src/pages/Login.css` - Estilos glassmorphism
- ✅ `src/config.js` - Configuración y usuarios demo
- ✅ `src/App.jsx` - Rutas protegidas
- ✅ `src/components/common/Sidebar.jsx` - Ruta Insights agregada

### Archivos Eliminados
- ❌ `src/components/LoginScreen.jsx` (viejo, solo pedía nombre)
- ❌ `src/components/LoginScreen.css`
- ❌ `src/aws-config.js` (Cognito innecesario)
- ❌ `src/contexts/AuthContext.jsx` (complejidad innecesaria)

## 📊 Nueva Página: Insights

Agregamos una página premium de **Pattern Insights** con:
- 🧠 Cognitive Profile Card
- 📈 Gráficas con Recharts (Line, Bar, Pie)
- 💡 Smart Insights Cards
- 🎯 Recommendations
- 📊 Learning Curve Stats

Accesible desde el sidebar: Dashboard → Tasks → Analytics → **Insights** → Calendar → Settings

## 🎯 Flujo de Usuario

```
1. Usuario abre app → Redirige a /login
2. Ingresa credenciales o usa Quick Demo
3. Sistema valida contra DEMO_USERS
4. Si válido: guarda en localStorage + redirige a /dashboard
5. Si inválido: muestra error toast
6. Usuario navega libremente por la app
7. Logout: limpia localStorage + redirige a /login
```

## 💾 Persistencia

La sesión se guarda en `localStorage` con la key `nexusmind-user`:
```json
{
  "email": "demo@nexusmind.ai",
  "password": "demo123",
  "name": "Demo User",
  "userId": "demo-user-001"
}
```

## 🎨 Preview del Login

```
┌─────────────────────────────────────────┐
│                                         │
│              🦉 NexusOwl                │
│                                         │
│          🧠 NexusMind                   │
│   Your AI-powered cognitive load       │
│          balancer                       │
│                                         │
│  📧 Email                               │
│  [demo@nexusmind.ai            ]       │
│                                         │
│  🔒 Password                            │
│  [••••••••                     ]       │
│                                         │
│  [✨ Sign In                   ]       │
│                                         │
│           ─── or ───                    │
│                                         │
│  [✨ Quick Demo Access         ]       │
│                                         │
│  ┌─────────────────────────────┐      │
│  │ Demo Accounts:              │      │
│  │ demo@nexusmind.ai  demo123  │      │
│  │ admin@nexusmind.ai admin123 │      │
│  │ test@nexusmind.ai  test123  │      │
│  └─────────────────────────────┘      │
│                                         │
│  🧠 AI-Powered Cognitive Load          │
│  📊 Real-time Analytics & Insights     │
│                                         │
└─────────────────────────────────────────┘
```

## ✅ Testing Checklist

- [x] Login con credenciales válidas funciona
- [x] Login con credenciales inválidas muestra error
- [x] Quick Demo Access funciona
- [x] Sesión persiste al recargar página
- [x] Logout limpia sesión correctamente
- [x] Rutas protegidas redirigen a login
- [x] Credenciales visibles en pantalla
- [x] Animaciones smooth
- [x] Responsive en mobile
- [x] Toast notifications funcionan

## 🚀 Para Correr

```bash
cd nexusmind-mvp/nexusmind-mvp/@latest
npm run dev
```

Abre http://localhost:5173 y usa cualquiera de las credenciales de arriba.

## 🎉 Resultado

Un login MVP **bonito, funcional y simple** sin la complejidad de AWS Cognito. Perfecto para demos y presentaciones del AWS AI League.

---

**Nota**: Este es un sistema de autenticación MVP para demos. Para producción, considera implementar AWS Cognito o un sistema de auth más robusto.
