# AGELIA – Roadmap Interno (Estado Actual)

FASE 1 – Setup Base (CERRADA)
Proyecto

Proyecto creado con Nest CLI

Servidor funcionando (npm run start:dev)

Estructura base limpia

Base de datos

Instalado TypeORM

Instalado mysql2

Configuración asíncrona con ConfigModule

Variables de entorno (.env)

Conexión MySQL funcionando

synchronize: true en entorno de desarrollo

Pendiente futuro:

Migraciones reales

Cambiar synchronize a false

FASE 2 – Users Module (CERRADA)
Arquitectura

users.module

users.controller

users.service

user.entity

enum UserRole

DTO Pattern

CreateUserDto

UpdateUserDto

UserResponseDto

Método estático fromEntity

No se expone la entidad directamente

CRUD Completo

Create user

Get all users

Get user by ID

Update user

Delete user

Paginación profesional

limit

offset

Orden ASC por id

Límite máximo 50

Validación negativos (400)

Manejo de errores

404 Usuario no encontrado

400 limit/offset negativos

Swagger documentado

@ApiOperation

@ApiResponse (200, 400, 404)

@ApiQuery documentado

Ejemplos visibles

Tipos correctos (number)

Respuestas tipadas (isArray)

FASE 3 – Seguridad básica (PENDIENTE)

Instalar bcrypt

Hashear contraseña antes de guardar

Nunca devolver password en respuesta

Añadir validaciones más estrictas

FASE 4 – Autenticación (NO EMPEZADA)

Crear módulo auth

Login

Validar password con bcrypt

Instalar @nestjs/jwt

Generar token JWT

Crear AuthGuard

Proteger rutas

FASE 5 – Hardening futuro

Migraciones reales

Separación roles admin

Refactor producción

Testing unitario real
