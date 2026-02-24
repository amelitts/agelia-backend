# AGELIA – Backend Plan

---

# FASE 1 – Setup Base

## 1. Proyecto base (Nest CLI)

- [x] Crear proyecto con `nest new agelia-backend`
- [x] Ejecutar `npm run start:dev`
- [x] Verificar que la aplicación arranca correctamente
- [x] Confirmar estructura base (main.ts, app.module.ts)

---

## 2. Módulo Users

- [x] Generar módulo `nest g module users`
- [x] Generar controller `nest g controller users`
- [x] Generar service `nest g service users`
- [x] Verificar importación en `app.module.ts`
- [x] Endpoint básico `GET /users` funcionando

---

## 3. OpenAPI (Swagger)

- [x] Instalar `@nestjs/swagger`
- [x] Instalar `swagger-ui-express`
- [x] Configurar `DocumentBuilder` en `main.ts`
- [x] Configurar `SwaggerModule.setup('api', app, document)`
- [x] Verificar acceso en `http://localhost:3000/api`

---

## 4. Instalar TypeORM

- [x] @nestjs/typeorm
- [x] typeorm
- [x] mysql2
- [x] Verificar instalación sin errores
- [ ] Importar TypeOrmModule en app.module.ts

---

## 5. Configurar conexión MySQL

- [ ] Añadir `TypeOrmModule.forRoot()`
- [ ] Configurar:
  - [ ] host
  - [ ] port
  - [ ] username
  - [ ] password
  - [ ] database
  - [ ] entities
  - [ ] synchronize (true temporalmente)
- [ ] Verificar conexión sin errores

---

## 6. Variables de entorno (.env)

- [ ] Instalar `@nestjs/config`
- [ ] Crear archivo `.env`
- [ ] Añadir variables:
  - [ ] DB_HOST
  - [ ] DB_PORT
  - [ ] DB_USER
  - [ ] DB_PASSWORD
  - [ ] DB_NAME
- [ ] Configurar `ConfigModule`
- [ ] Eliminar credenciales hardcodeadas

---

## 7. Migraciones

- [ ] Cambiar `synchronize` a false
- [ ] Crear `data-source.ts`
- [ ] Configurar CLI de TypeORM
- [ ] Añadir scripts en `package.json`
- [ ] Generar primera migración
- [ ] Ejecutar migración
- [ ] Verificar tabla creada en MySQL

---

# FASE 2 – CRUD Users

## 1. Entidad User

- [ ] Crear `user.entity.ts`
- [ ] Añadir:
  - [ ] id (PrimaryGeneratedColumn)
  - [ ] email (unique)
  - [ ] password
  - [ ] createdAt
  - [ ] updatedAt
- [ ] Registrar entidad en módulo

---

## 2. Migración de User

- [ ] Generar migración basada en entidad
- [ ] Ejecutar migración
- [ ] Verificar tabla en base de datos

---

## 3. Create User

- [ ] Crear DTO
- [ ] Añadir validaciones con `class-validator`
- [ ] Inyectar `Repository<User>`
- [ ] Guardar usuario en base de datos
- [ ] Probar endpoint

---

## 4. Get All Users

- [ ] Implementar `find()`
- [ ] Devolver lista
- [ ] Probar endpoint

---

## 5. Get User by ID

- [ ] Implementar `findOne()`
- [ ] Manejar error si no existe
- [ ] Probar endpoint

---

## 6. Update User

- [ ] Crear Update DTO
- [ ] Implementar actualización
- [ ] Probar endpoint

---

## 7. Delete User

- [ ] Implementar eliminación
- [ ] Probar endpoint

---

## 8. Seguridad básica

- [ ] Instalar `bcrypt`
- [ ] Hashear contraseña antes de guardar
- [ ] Excluir password en respuestas

---

# FASE 3 – Autenticación

## 1. Módulo Auth

- [ ] Generar módulo `auth`
- [ ] Generar service `auth`
- [ ] Generar controller `auth`

---

## 2. Login

- [ ] Buscar usuario por email
- [ ] Comparar contraseña con `bcrypt`
- [ ] Manejar error si credenciales inválidas

---

## 3. JWT

- [ ] Instalar `@nestjs/jwt`
- [ ] Configurar `JwtModule`
- [ ] Generar token en login
- [ ] Enviar token en respuesta

---

## 4. Guard

- [ ] Crear `AuthGuard`
- [ ] Extraer token del header
- [ ] Validar JWT
- [ ] Adjuntar usuario al request

---

## 5. Proteger rutas

- [ ] Añadir `@UseGuards()`
- [ ] Probar endpoint protegido

---

# FASE 4 – Extras

- [ ] Sistema de invitaciones
- [ ] WebSockets
- [ ] Evaluar separación `/admin/users` vs roles + guards (reflexión arquitectónica)
