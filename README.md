# AGELIA Backend

Backend desarrollado con **NestJS** para gestionar usuarios y eventos.

Incluye autenticación con **JWT**, control de **roles** y sistema de **participantes** para eventos.

---

## Instalación

Instalar dependencias:

```bash
npm install
```

---

## Variables de entorno

El proyecto utiliza variables de entorno para su configuración.

### Base de datos

**DB_HOST**  
Host donde se ejecuta la base de datos MySQL.

**DB_PORT**  
Puerto de conexión de MySQL.

**DB_USER**  
Usuario de la base de datos.

**DB_PASSWORD**  
Contraseña del usuario de base de datos.

**DB_NAME**  
Nombre de la base de datos utilizada por la aplicación.

### JWT

**JWT_SECRET**  
Clave utilizada para firmar los tokens JWT.

**JWT_EXPIRES_IN**  
Tiempo de expiración del token JWT.

---

## Base de datos

El proyecto utiliza **MySQL** con **TypeORM**.

Las tablas se gestionan mediante **migraciones**.

Ejecutar migraciones:

```bash
npm run migration:run
```

---

## Ejecutar el proyecto

Iniciar el servidor en desarrollo:

```bash
npm run start:dev
```

Servidor disponible en:

```
http://localhost:3000
```

---

## Swagger

Documentación de la API disponible en:

```
http://localhost:3000/api
```

Desde Swagger se pueden probar todos los endpoints.

---

## Autenticación

La autenticación se gestiona mediante **JWT**.

Flujo básico:

1. Crear usuario
2. Login
3. Obtener `access_token`
4. Autorizar en Swagger usando:

```
Bearer TOKEN
```

---

## Recuperación de contraseña

Endpoints disponibles:

```
POST /auth/forgot-password
POST /auth/reset-password
```

En entorno de desarrollo no se envía email.

El token de reset se muestra en consola usando `console.info`, lo que permite probar el flujo sin integrar un servicio de correo.

---

## Módulos

### Users

Gestión de usuarios.

Incluye:

- creación de usuario
- listado con paginación
- actualización
- eliminación

Roles disponibles:

- USER
- ADMIN

---

### Events

Gestión de eventos creados por usuarios.

Endpoints principales:

- crear evento
- listar eventos
- obtener evento por id
- actualizar evento
- eliminar evento

Un evento solo puede eliminarse por:

- su **creador**
- un usuario con rol **ADMIN**

---

### Participants

Permite que los usuarios se unan a eventos.

Reglas:

- un usuario no puede unirse a su propio evento
- un usuario no puede unirse dos veces al mismo evento

Endpoints:

```
POST /events/:id/participants
GET /events/:id/participants
```

---

## Paginación

Los endpoints que devuelven listas utilizan:

```
page
pageSize
```

Ejemplo:

```
GET /events?page=1&pageSize=10
```

Respuesta:

```
{
  total,
  page,
  pageSize,
  data
}
```

---

## Estructura del proyecto

```
src/

auth/
Autenticación y JWT.

users/
CRUD de usuarios y roles.

events/
Gestión de eventos.

common/
Filtros y utilidades compartidas.

migrations/
Migraciones de base de datos.
```
