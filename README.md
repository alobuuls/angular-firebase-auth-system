<h1 align="center">🔥 Angular Firebase Auth System</h1>

<p align="center">
  <img src="https://img.shields.io/badge/Angular-12-DD0031?logo=angular&logoColor=white" alt="Angular" />
  <img src="https://img.shields.io/badge/Firebase-Authentication-FFCA28?logo=firebase&logoColor=black" alt="Firebase Authentication" />
  <img src="https://img.shields.io/badge/Architecture-Modular-blue" alt="Modular Architecture" />
  <img src="https://img.shields.io/badge/Status-Completed-brightgreen" alt="Completed" />
</p>

<p align="center">
  <a href="https://github.com/alobuuls/angular-firebase-auth-system" target="_blank"><img src="https://img.shields.io/badge/GitHub-Repository-181717?logo=github&logoColor=white" alt="Repository" /></a>
  <a href="https://github.com/alobuuls/angular-firebase-auth-system/stargazers" target="_blank"><img src="https://img.shields.io/github/stars/alobuuls/angular-firebase-auth-system?style=social" alt="GitHub Stars" /></a>
  <a href="https://github.com/alobuuls/angular-firebase-auth-system/commits/main" target="_blank"><img src="https://img.shields.io/github/last-commit/alobuuls/angular-firebase-auth-system" alt="Last Commit" /></a>
</p>

---

## 📑 Table of Contents

* [🔥 Angular Firebase Auth System](#-angular-firebase-auth-system)

  * [🌐 Live Demo](#-live-demo)
  * [📖 Description](#-description)
  * [⚙️ System Requirements](#️-system-requirements)
  * [🚀 Project Installation](#-project-installation)
  * [🔥 Firebase Configuration](#-firebase-configuration)
  * [▶️ Run the Project](#️-run-the-project)
  * [🧠 Project Architecture](#-project-architecture)
  * [✨ Features](#-features)
  * [🛠 Technologies Used](#-technologies-used)
  * [📁 Project Structure](#-project-structure)
  * [🔐 Authentication Flow](#-authentication-flow)
  * [🔥 Best Practices Implemented](#-best-practices-implemented)
  * [🎯 Project Goal](#-project-goal)
  * [📄 License](#-license)

---

## 🌐 Live Demo

🔗 https://alobuuls.github.io/angular-firebase-auth-system/

---

## 📖 Description

> [!NOTE]
> An Angular 12 authentication system powered by Firebase Authentication, featuring user registration, login, social authentication, session persistence, and route protection.

The project demonstrates authentication workflows, route guards, reactive state management, Firebase integration, and scalable Angular architecture.

---

## ⚙️ System Requirements

Before running the project, make sure you have installed:

- 📦 **Node.js:** `v14.x – v16.x`
- 📦 **npm:** `v6+`
- 🅰️ **Angular CLI:** `v12.x`
- 🔥 **Firebase Project with Authentication enabled**

---

## 🔍 Verify Installed Versions

Run the following commands in your terminal:

```bash
node -v
npm -v
ng version
```

---

## 🚀 Project Installation

### 1️⃣ Clone the repository

```bash
git clone git@github.com:alobuuls/angular-firebase-auth-system.git

cd angular-firebase-auth-system
```

### 2️⃣ Install dependencies

```bash
npm install
```

---

## 🔥 Firebase Configuration

Before running the project, configure Firebase Authentication.

### 1️⃣ Create a Firebase Project

- Create a project in Firebase Console
- Enable Authentication
- Activate the following providers:
  - Email / Password
  - Google
  - GitHub

### 2️⃣ Add Firebase Credentials

Update:

```bash
src/environments/environment.ts
```

Example:

```ts
export const environment = {
  production: false,
  firebaseConfig: {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_AUTH_DOMAIN",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_STORAGE_BUCKET",
    messagingSenderId: "YOUR_SENDER_ID",
    appId: "YOUR_APP_ID"
  }
};
```

---

## ▶️ Run the Project

Start the development server:

```bash
ng serve
```

Then open:

```text
http://localhost:4200
```

---

## 🧠 Project Architecture

The application follows a modular architecture based on authentication services, route guards, and reusable components.

### 📦 Authentication Components

Responsible for:

* User registration
* User login
* Social authentication
* Form validation

### 📦 Dashboard Component

Responsible for:

* Displaying authenticated user information
* Session management
* Secure logout

### 📦 Auth Service

Responsible for:

* Firebase Authentication integration
* Login and registration logic
* Google authentication
* GitHub authentication
* Logout management

### 📦 User Service

Responsible for:

* User state management
* Session persistence
* BehaviorSubject handling
* Local storage synchronization

### 📦 Route Guards

Responsible for:

* Protecting private routes
* Restricting authenticated users from guest pages
* Authentication validation

### 📦 Interfaces

Responsible for:

* Authentication contracts
* User data structures
* Type safety

---

## ✨ Features

* 🔐 User registration
* 🔑 Email and password login
* 🌐 Google authentication
* 🐙 GitHub authentication
* 🛡️ Route protection with guards
* 💾 Session persistence
* 📡 Firebase Authentication integration
* 🔄 Reactive user state management
* 🎯 Strong typing with TypeScript
* 📦 Modular architecture

---

## 🛠 Technologies Used

| Technology | Purpose |
|------------|---------|
| Angular 12 | Front-End Framework |
| TypeScript | Application Logic |
| Firebase Authentication | Authentication |
| RxJS | State Management |
| Angular Router | Navigation |
| Angular Forms | Form Handling |
| HTML5 | Structure |
| CSS3 | Styling |

---

## 📁 Project Structure

```text
src/

├── app/
│   ├── auth/
│   │   ├── login/
│   │   └── register/
│   │
│   ├── dashboard/
│   │
│   ├── guards/
│   │   ├── auth.guard.ts
│   │   └── guest.guard.ts
│   │
│   ├── services/
│   │   ├── auth.service.ts
│   │   └── user.service.ts
│   │
│   ├── interfaces/
│   │   ├── auth_method.ts
│   │   └── user.ts
│   │
│   ├── app.routes.ts
│   └── app.module.ts
│
├── environments/
│   ├── environment.ts
│   └── environment.prod.ts
│
└── main.ts
```

---

## 🔐 Authentication Flow

1. User registers or logs in.
2. Firebase validates credentials.
3. User data is stored through the User Service.
4. The application redirects to the dashboard.
5. Route Guards validate access permissions.
6. Session remains active until logout.

---

## 🔥 Best Practices Implemented

* Separation of concerns
* Modular architecture
* Authentication guards
* Reactive state management with RxJS
* Session persistence
* Strong typing with interfaces
* Dependency injection
* Reusable services
* Firebase authentication abstraction
* Scalable project structure

---

## 🎯 Project Goal

Practice and strengthen Angular authentication concepts through a real-world authentication system:

* Firebase Authentication
* Route Protection
* Reactive State Management
* Social Authentication
* Session Persistence
* Angular Services
* Dependency Injection
* TypeScript Interfaces
* Front-End Architecture

---

## 📄 License

This project is intended for educational and portfolio purposes.

Created by **Alondra Francisco**.
