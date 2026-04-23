# Login Vite - Sistema de Autenticación Moderno

Este es un proyecto de demostración que implementa un sistema de autenticación completo utilizando **React**, **TypeScript** y **Vite**. La aplicación permite a los usuarios registrarse, iniciar sesión, gestionar su perfil y acceder a rutas protegidas.

## 🚀 Características Principales

- **📦 Gestión de Estado**: Implementado con `React Context API` para un manejo global de la autenticación.
- **🛡️ Rutas Protegidas**: Uso de `react-router-dom` para restringir el acceso a páginas privadas.
- **💾 Persistencia Local**: Los datos se almacenan de forma segura en `localStorage`, simulando una base de datos persistente.
- **👤 Mi Perfil**: Sección para ver y actualizar la información del usuario en tiempo real.
- **✨ Interfaz Premium**: Diseño moderno, responsivo y visualmente atractivo con un enfoque en la experiencia del usuario (UX).

## 🛠️ Tecnologías Utilizadas

- **React 18**: Biblioteca principal para la interfaz de usuario.
- **TypeScript**: Para un desarrollo robusto y tipado estático.
- **Vite**: Entorno de desarrollo ultrarrápido.
- **React Router 6**: Gestión de navegación y protección de rutas.
- **CSS3 Moderno**: Estilos personalizados con variables CSS y un diseño "glassmorphism".

## 📂 Estructura del Proyecto

```text
src/
├── components/     # Componentes reutilizables (layout, rutas protegidas).
├── context/        # AuthContext para la lógica de autenticación.
├── pages/          # Páginas principales (Login, Register, Home, Profile).
├── assets/         # Recursos estáticos como imágenes y logotipos.
└── App.tsx         # Configuración central de rutas y proveedores.
```

## ⚙️ Instalación y Ejecución

Para ejecutar este proyecto localmente, sigue estos pasos:

1. **Clonar el repositorio:**
   ```bash
   git clone <url-del-repositorio>
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   ```

3. **Iniciar el servidor de desarrollo:**
   ```bash
   npm run dev
   ```

4. **Acceder a la aplicación:**
   Abre tu navegador en `http://localhost:5173` (o el puerto que indique la terminal).

## 🧠 ¿Cómo funciona?

### Autenticación
La lógica reside en `AuthContext.tsx`. Utiliza un sistema basado en promesas para simular llamadas a una API:
- **Registro**: Crea un nuevo usuario y lo guarda en una lista en `localStorage`.
- **Login**: Valida las credenciales contra la lista guardada y establece una sesión activa.
- **Logout**: Limpia la sesión del usuario actual.

### Protección de Rutas
El componente `ProtectedRoute.tsx` actúa como un guardián. Si un usuario intenta acceder a `/` o `/profile` sin una sesión activa, es redirigido automáticamente a la página de `/login`.

---
Desarrollado para el curso de **Tecnologías Aplicadas al Desarrollo Web (TADW)**.
