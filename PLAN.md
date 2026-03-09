# AGELIA – Roadmap Interno (Estado Actual)

FASE 1 – Setup Base (CERRADA)

Proyecto

Proyecto creado con Nest CLI

Servidor funcionando (npm run start:dev)

Estructura base limpia

Arquitectura modular de NestJS

Controller / Service / Entity / DTO

Base de datos

Instalado TypeORM

Instalado mysql2

Configuración con ConfigModule

Variables de entorno (.env)

Conexión MySQL funcionando

Migraciones configuradas y funcionando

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

Separación entre entidad y respuesta de API

No se expone la entidad directamente

CRUD Completo

Create user

Get all users

Get user by ID

Update user

Delete user

Paginación

page

pageSize

Orden ASC por id

Límite máximo 50

Validación valores negativos (400)

Respuesta paginada con metadatos

Seguridad básica

Password hasheado con bcrypt

Password excluido de respuestas

Validación email único

Manejo de errores

404 Usuario no encontrado

400 Email duplicado

400 Valores inválidos de paginación

Uso de excepciones de NestJS

Swagger documentado

@ApiOperation

@ApiBearerAuth

@ApiQuery documentado

@ApiProperty en DTO

Respuestas tipadas

FASE 3 – Auth Module (IMPLEMENTADO)

Arquitectura

auth.module

auth.controller

auth.service

jwt.strategy

roles.guard

jwt-auth.guard

Decorators personalizados

roles.decorator

public.decorator

Login

Endpoint de login

Validación email + password

Comparación con bcrypt

Generación de JWT

Payload del token

userId

email

role

Protección de rutas

JWT AuthGuard

RolesGuard

Decorador @Roles

Decorador @Public

Protección de endpoints administrativos

FASE 4 – Events Module (IMPLEMENTADO)

Arquitectura

events.module

events.controller

events.service

event.entity

DTO específicos de eventos

CRUD Eventos

Create event

Get all events

Get event by ID

Update event

Delete event

Relación con usuarios

Cada evento tiene un creator

Relación ManyToOne entre Event y User

Un usuario puede crear múltiples eventos

Paginación

page

limit

Orden por createdAt DESC

Respuesta transformada con EventResponseDto

DTO Pattern

CreateEventDto

UpdateEventDto

EventResponseDto

Transformación mediante método fromEntity

FASE 5 – Manejo global de errores (IMPLEMENTADO)

Filtro global de excepciones

common/filters/http-exception.filter.ts

Captura errores HTTP

Unificación del formato de respuesta de error

Diferenciación entre errores internos y errores de la aplicación

FASE 6 – Mejora de modelo de datos (EN PROGRESO)

Participantes en eventos

Actualmente:

Un evento solo tiene un creator.

Nueva funcionalidad:

Permitir que múltiples usuarios participen en un evento.

Nuevo modelo

Relación Many-to-Many entre Users y Events.

Tabla pivote:

event_participants

Campos previstos

event_id

user_id

joined_at

Objetivo

Permitir registrar qué usuarios participan en cada evento.

Mejorar el modelo de dominio de la aplicación.

Acercar el sistema a un caso real de gestión de eventos.

FASE 7 – Mejoras futuras

Participación en eventos

Endpoint para añadir participantes a eventos.

Endpoint para listar participantes de un evento.

Validación de usuarios existentes.

Evitar duplicados en la tabla pivote.

Login con Google

Implementación de autenticación social.

Uso de OAuth.

Asociar cuentas de Google a usuarios existentes o crear nuevos usuarios.

Integración con el sistema actual de JWT.

Evaluación de paginación alternativa

Evaluar cursor pagination frente a paginación tradicional.

Justificación actual:

El proyecto es de pequeña escala.

La paginación actual es suficiente.

FASE 8 – Revisión final del proyecto

Revisión general del código.

Optimización de endpoints.

Revisión de manejo de errores.

Mejora de documentación Swagger.

Preparación para presentación final del proyecto.
