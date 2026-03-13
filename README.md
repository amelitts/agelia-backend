# AGELIA Backend

Backend desarrollado con **NestJS** para gestionar usuarios y eventos.

Incluye autenticación con JWT, control de roles y sistema de participantes para los eventos.

---

## Instalación

Instalar dependencias:

```bash
npm install
```

---

## Variables de entorno

El proyecto utiliza variables de entorno para la configuración.

En el repositorio hay un archivo **`.env.example`** que sirve como ejemplo.

Para configurar el proyecto:

1. Copiar el archivo `.env.example`
2. Crear un nuevo archivo llamado `.env`
3. Rellenar los valores necesarios según tu entorno

Ejemplo:

```
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=password
DB_NAME=agelia_backend

JWT_SECRET=secret
JWT_EXPIRES_IN=1h
```

El archivo `.env` no se sube al repositorio por seguridad.

---

## Base de datos

El proyecto utiliza **MySQL** junto con **TypeORM**.

Las tablas se crean mediante **migraciones**.

Para ejecutar las migraciones:

```bash
npm run migration:run
```

---

## Ejecutar el proyecto

Para arrancar el servidor en modo desarrollo:

```bash
npm run start:dev
```

El servidor se ejecuta en:

```
http://localhost:3000
```

---

## Swagger

La documentación de la API está disponible en:

```
http://localhost:3000/api
```

Desde Swagger se pueden probar todos los endpoints.

---

## Autenticación

El sistema utiliza **JWT**.

Flujo básico:

1. Crear usuario
2. Hacer login
3. Copiar el `access_token`
4. Autorizar en Swagger usando:

```
Bearer TOKEN
```

---

## Módulos

### Users

Gestión de usuarios del sistema.

Incluye:

- creación de usuario
- listado con paginación
- actualización
- eliminación

Los usuarios pueden tener dos roles:

- USER
- ADMIN

---

### Events

Permite crear y gestionar eventos.

Cada evento tiene un **creator**, que corresponde al usuario que lo creó.

Endpoints principales:

- crear evento
- listar eventos
- obtener evento por id
- actualizar evento
- eliminar evento

Un evento solo puede ser eliminado por su **creador** o por un usuario con rol **ADMIN**.

---

### Participants

Permite que los usuarios se unan a eventos.

Reglas principales:

- un usuario no puede unirse a su propio evento
- un usuario no puede unirse dos veces al mismo evento

Endpoints:

- unirse a evento
- ver participantes de un evento

---

## Paginación

Los endpoints que devuelven listas utilizan paginación mediante:

```
page
pageSize
```

Ejemplo:

```
GET /events?page=1&pageSize=10
```

Ejemplo de respuesta:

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
Control de autenticación y JWT.

users/
CRUD de usuarios y gestión de roles.

events/
Gestión de eventos creados por usuarios.

common/
Filtros, interceptores y utilidades compartidas.

migrations/
Migraciones de base de datos.
```
