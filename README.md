## AGELIA Backend

Backend desarrollado con NestJS para gestionar usuarios y eventos.

Permite:

registrar usuarios
autenticarse con JWT
crear y gestionar eventos
unirse a eventos como participante
Requisitos
Node.js >= 18
MySQL
Instalación
Instalar dependencias:

npm install

Configurar variables de entorno (ver sección siguiente)
Variables de entorno

Crear un archivo .env en la raíz del proyecto con:

DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=tu_password
DB_NAME=agelia

JWT_SECRET=secret
JWT_EXPIRES_IN=1h

Base de datos

El proyecto utiliza MySQL con TypeORM.

Las tablas se gestionan mediante migraciones.

Ejecutar migraciones:

npm run migration:run

Ejecutar el proyecto

Iniciar servidor en desarrollo:

npm run start:dev

Una vez iniciado, la API estará disponible en:
http://localhost:3000

Cómo probar la API
Acceder a Swagger:
http://localhost:3000/api
Crear un usuario en /users
Hacer login en /auth/login
Copiar el access_token
Pulsar Authorize e introducir:

Bearer TOKEN

Probar el resto de endpoints
Autenticación

La autenticación se gestiona mediante JWT.

El token se utiliza para proteger endpoints mediante guards y control de roles.

Recuperación de contraseña

Endpoints disponibles:

POST /auth/forgot-password
POST /auth/reset-password

En entorno de desarrollo no se envía email.

El token de reset se muestra en consola (console.info), lo que permite probar el flujo sin integrar un servicio de correo.

Módulos
Users

Gestión de usuarios.

Incluye:

creación de usuario
listado con paginación
actualización
eliminación

Roles disponibles:

User
Admin
Events

Gestión de eventos creados por usuarios.

Incluye:

crear evento
listar eventos
obtener evento por id
actualizar evento
eliminar evento

Un evento solo puede eliminarse por:

su creador
un usuario con rol ADMIN
Participants

Permite que los usuarios se unan a eventos.

Reglas:

no puedes unirte a tu propio evento
no puedes unirte dos veces al mismo evento

Endpoints:

POST /events/:id/participants
GET /events/:id/participants

Paginación

Los endpoints que devuelven listas utilizan:

page
pageSize

Ejemplo:

GET /events?page=1&pageSize=10

Respuesta:

{
"total": 20,
"page": 1,
"pageSize": 10,
"data": []
}

Estructura del proyecto

src/
├── auth/ → Autenticación y JWT
├── users/ → CRUD de usuarios y roles
├── events/ → Gestión de eventos
├── common/ → Filtros y utilidades compartidas
├── migrations/ → Migraciones de base de datos
