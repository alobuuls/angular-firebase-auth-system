# 🚀 Angular Firebase Auth System

Sistema de autenticación desarrollado en **Angular 12** utilizando **Firebase Authentication**, que incluye login, registro, autenticación con Google y GitHub, manejo de sesión y protección de rutas mediante guards.

---

## ⚙️ Requisitos del sistema

Antes de ejecutar el proyecto, asegúrate de tener instalado:

- 📦 **Node.js:** `v14.x` o `v16.x` *(preferiblemente `v24.13.0`)*
- 📦 **npm:** `v6+`
- 🅰️ **Angular CLI:** `v12.x`
- 🔥 **Cuenta y proyecto en Firebase**

---

## 🔍 Verificar versiones instaladas

Ejecuta los siguientes comandos en la terminal:

```bash
node -v
npm -v
ng version
```

---

## 🚀 Instalación del proyecto

### 1️⃣ Clonar el repositorio

```bash
git clone <URL_DEL_REPO>
cd angular-firebase-auth-system
```

### 2️⃣ Instalar dependencias

```bash
npm install
```

---

## 🔥 Configuración de Firebase

Antes de ejecutar el proyecto, configura Firebase:

1. Crear proyecto en Firebase Console
2. Activar Authentication
3. Habilitar los siguientes métodos:
   - Email/Password
   - Google
   - GitHub

4. Copiar configuración en:

```bash
src/environments/environment.ts
```

### Ejemplo de configuración

```typescript
export const environment = {
  production: false,
  firebaseConfig: {
    apiKey: "XXX",
    authDomain: "XXX",
    projectId: "XXX",
    storageBucket: "XXX",
    messagingSenderId: "XXX",
    appId: "XXX"
  }
};
```

---

## ▶️ Ejecutar el proyecto

```bash
ng serve
```

Luego abre en tu navegador:

```bash
http://localhost:4200
```

---

## 🧠 Arquitectura del proyecto

### 🔐 Auth Module

Incluye:

- `LoginComponent`
- `RegisterComponent`
- Social Login *(Google / GitHub)*

### 🛡️ Guards

- `AuthGuard` → Protege rutas privadas
- `GuestGuard` → Evita acceso si el usuario ya inició sesión

### 📦 Services

- `AuthService` → Lógica de autenticación Firebase
- `UserService` → Manejo del estado del usuario *(BehaviorSubject + localStorage)*

### 📊 Dashboard

- Muestra información del usuario autenticado
- Permite logout seguro

---

## ⚙️ Características principales

- 🔐 Registro de usuarios
- 🔑 Login con email y password
- 🌐 Login con Google
- 🐙 Login con GitHub
- 🛡️ Protección de rutas mediante Guards
- 💾 Persistencia de sesión
- 📡 Firebase Authentication
- 🔄 Reactive Forms
- 📦 Arquitectura modular

---

## 🛠️ Tecnologías utilizadas

- 🅰️ Angular 12
- 🔥 Firebase Authentication
- ⚡ TypeScript
- 🔄 RxJS
- 🌐 Angular Router
- 🎨 Angular Material

---

## 📁 Estructura del proyecto

```bash
src/
├── app/
│   ├── auth/
│   │   ├── login/
│   │   └── register/
│   ├── dashboard/
│   ├── guards/
│   ├── services/
│   ├── interfaces/
│   ├── app.routes.ts
│   └── app.module.ts
├── environments/
```

---

## 🔐 Flujo de autenticación

1. Usuario se registra o inicia sesión
2. Firebase valida las credenciales
3. Se guarda el usuario en `UserService`
4. Se redirige automáticamente al Dashboard
5. Los Guards protegen las rutas según el estado de autenticación

---

## 👨‍💻 Buenas prácticas implementadas

- Separación por módulos *(Auth / Services / Guards)*
- Manejo de estado con `BehaviorSubject`
- Uso de `Reactive Forms`
- Protección de rutas
- Servicios inyectables
- Arquitectura escalable
- Código reutilizable

---

## 📄 Licencia

Proyecto desarrollado con fines educativos y de portafolio.
