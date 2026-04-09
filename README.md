# 🚀 AGELIA Backend

Backend de una aplicación full stack para la gestión de eventos e interacción entre usuarios.

Desarrollado con **NestJS**, **TypeORM** y **MySQL**, implementa autenticación con JWT, control de roles y lógica de negocio para eventos y participantes.

---

## ✨ Funcionalidades

- Registro y autenticación de usuarios (JWT)
- Gestión completa de eventos (CRUD)
- Participación en eventos
- Control de acceso por roles (USER / ADMIN)
- Paginación en endpoints
- Recuperación de contraseña (flujo completo)
- Documentación con Swagger

---

## 🛠️ Tecnologías

- Node.js
- NestJS
- TypeORM
- MySQL
- JWT (JSON Web Tokens)
- Swagger (OpenAPI)

---

## ⚙️ Instalación

```bash
npm install
```

---

## 🔐 Variables de entorno

Crear un archivo `.env` en la raíz del proyecto:

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=tu_password
DB_NAME=agelia

JWT_SECRET=secret
JWT_EXPIRES_IN=1h

MAIL_HOST=localhost
MAIL_PORT=1025
MAIL_SECURE=false
MAIL_USER=
MAIL_PASS=
```

---

## 🗄️ Base de datos

Este proyecto utiliza **MySQL** con **TypeORM** y migraciones.

```bash
npm run migration:run
```

---

## ▶️ Ejecución del proyecto

```bash
npm run start:dev
```

API disponible en:

👉 http://localhost:3000

---

## 🧪 Swagger

👉 http://localhost:3000/api

### Flujo:

1. Crear usuario → `/users`
2. Login → `/auth/login`
3. Copiar `access_token`
4. Authorize:
```
Bearer TU_TOKEN
```

---

## 🔐 Autenticación

- JWT
- Guards
- Roles

---

## 🔁 Recuperación de contraseña

Endpoints:

- POST `/auth/forgot-password`
- POST `/auth/reset-password`

📌 En desarrollo:
- El token se muestra en consola

---

## 📦 Módulos

### Users
- CRUD
- Paginación
- Roles: USER / ADMIN

### Events
- CRUD de eventos
- Relación con creador
- Restricciones por rol

### Participants
- Unirse a eventos

Reglas:
- No puedes unirte a tu propio evento
- No puedes unirte dos veces

Endpoints:
- POST `/events/:id/participants`
- GET `/events/:id/participants`

---

## 📄 Paginación

Parámetros:

```
page
pageSize
```

Ejemplo:

```
GET /events?page=1&pageSize=10
```

---

## 🧱 Estructura

```
src/
├── auth/
├── users/
├── events/
├── common/
├── migrations/
```

---

## 📌 Nota

Este backend forma parte del TFG, donde se desarrollará un frontend en React.
