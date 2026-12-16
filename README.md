# Gestor de Recibos

Aplicación fullstack para registrar pagos y contratos de servicios en un solo lugar. Incluye un panel con totales mensuales y una API REST con datos asociados a la cuenta autenticada.

## Capturas de pantalla

### Dashboard

![Dashboard de Gestor de Recibos](./docs/screenshots/Dashboard.png)

### Registro de pagos

![Registro de pagos](./docs/screenshots/Registro.png)

### Historial

![Historial de pagos](./docs/screenshots/Historial.png)

## Demo para reclutadores

| Recurso | Acceso |
| --- | --- |
| Aplicación web | `[https://gestor-recibos.vercel.app/]` |
| API docs (Scalar) | `[https://demo-app-recibos.onrender.com]` |
| Usuario demo | `[admin@admin.com]` |
| Contraseña demo | `[Admin1234]` |

## Características principales

- Registro, consulta, edición y eliminación de pagos.
- Clasificación de pagos por estado: pagado, pendiente o vencido.
- Historial de pagos y listado de registros recientes.
- Registro y administración de contratos y servicios.
- Dashboard con totales del mes actual y del mes anterior, además de los cinco recibos de mayor monto.
- Registro e inicio de sesión con correo y contraseña; las rutas de pagos y contratos requieren una sesión válida.
- Validación de solicitudes en el cliente y en la API.

## Tecnologías utilizadas

### Frontend

- Next.js 16 (App Router), React 19 y TypeScript.
- Tailwind CSS 4 y componentes de interfaz basados en shadcn/ui.
- TanStack Query para consultas y mutaciones; TanStack Table para tablas.
- Zod para validación de formularios.
- Recharts, Lucide React, date-fns y Sonner para interfaz, iconos, fechas y notificaciones.

### Backend

- Node.js, Express 5 y TypeScript.
- Better Auth para registro, inicio de sesión y sesiones.
- Zod para validar solicitudes.
- Prisma ORM 7 con el adaptador de PostgreSQL.

### Base de datos

- PostgreSQL.
- Prisma Migrate para administrar el esquema mediante migraciones.

### Herramientas adicionales

- npm para administrar dependencias.
- Vitest para pruebas del backend.
- Scalar y Swagger Autogen para generar y servir la referencia de la API.
- ESLint para revisar el frontend.

## Arquitectura

El proyecto está dividido en dos aplicaciones instalables por separado:

1. El navegador carga la interfaz de Next.js y envía sus solicitudes a rutas del mismo origen bajo `/api`.
2. Las reglas `rewrites` de Next.js reenvían esas rutas al servidor Express. El mismo mecanismo reenvía las solicitudes de autenticación de Better Auth.
3. Express comprueba la sesión para las rutas de pagos y contratos, valida los datos y delega las operaciones a los servicios.
4. Los servicios usan Prisma para consultar PostgreSQL. Los registros de pagos y contratos se relacionan con el usuario autenticado.

```text
Navegador
   │
   ▼
Next.js ── /api/* y /api/auth/* ──► Express
                                      │
                              Better Auth / Prisma
                                      │
                                      ▼
                                 PostgreSQL
```

### Estructura principal

```text
app/                  Páginas, layouts y servicios del frontend
components/           Componentes reutilizables e interfaz
hooks/                Hooks para consultas y mutaciones
lib/                  Clientes y utilidades del frontend
types/                Esquemas y tipos del frontend
backend/src/          Rutas, controladores, servicios y middleware de la API
backend/prisma/       Esquema y migraciones de la base de datos
backend/test/         Pruebas del backend
docs/screenshots/     Capturas de la aplicación
```

### Rutas principales de la API

Las rutas de negocio están bajo `/api` y requieren autenticación, salvo el endpoint de sesión y las rutas de autenticación de Better Auth.

| Recurso | Rutas |
| --- | --- |
| Sesión | `GET /api/session` |
| Pagos | `GET`, `POST /api/pagos`; `GET`, `PUT`, `DELETE /api/pagos/:id` |
| Indicadores | `GET /api/meses-monto-total`; `GET /api/top-recibos` |
| Contratos | `GET`, `POST /api/contratos`; `GET`, `PUT`, `DELETE /api/contratos/:id` |
| Autenticación | `/api/auth/*` |

## Requisitos previos

- Node.js **20.19 o superior**, **22.12 o superior**, o **24 o superior**.
- npm, incluido con Node.js.
- Una instancia de PostgreSQL accesible desde el backend.
- Git.

Las versiones indicadas satisfacen los requisitos de ejecución de Next.js y Prisma definidos por las dependencias del proyecto.

## Instalación y configuración

1. Clona el repositorio e instala las dependencias del frontend:

   ```bash
   git clone https://github.com/Cabal11/gestor-recibos.git
   cd gestor-recibos
   npm ci
   ```

2. Instala las dependencias del backend:

   ```bash
   cd backend
   npm ci
   ```

3. Crea y configura los archivos de entorno descritos en [Variables de entorno](#variables-de-entorno). No compartas los secretos ni los incluyas en el repositorio.

4. Con PostgreSQL disponible y la base de datos creada, desde `backend/` aplica las migraciones y genera el cliente de Prisma:

   ```bash
   npx prisma migrate dev
   npx prisma generate
   ```

   Para una base de datos que ya tiene las migraciones aplicadas, `npx prisma migrate deploy` aplica las migraciones pendientes.

## Variables de entorno

Los siguientes valores de conexión son ejemplos ficticios para desarrollo local. Ajusta las direcciones y credenciales a tu entorno.

### Frontend: `.env.local` en la raíz

```dotenv
BACKEND_URL=http://localhost:4001
```

| Variable | Propósito |
| --- | --- |
| `BACKEND_URL` | URL base del servidor Express. Next.js la usa para reenviar las solicitudes `/api` y consultar la sesión. No agregues `/api` al final. |

### Backend: `backend/.env`

```dotenv
DATABASE_URL=postgresql://demo_user:demo_password@localhost:5432/gestor_recibos?schema=public
DIRECT_URL=postgresql://demo_user:demo_password@localhost:5432/gestor_recibos?schema=public
BETTER_AUTH_URL=http://localhost:4001
BETTER_AUTH_SECRET=ejemplo-ficticio-cambiar-por-un-secreto-aleatorio-largo-123456
FRONTEND_URL=http://localhost:3000
PORT_DEV=4001
ENABLE_API_DOCS=false
URL_LOCAL=http://localhost:4001
```

| Variable | Propósito |
| --- | --- |
| `DATABASE_URL` | Cadena de conexión PostgreSQL usada por Prisma en tiempo de ejecución. |
| `DIRECT_URL` | URL de conexión que lee la configuración de Prisma para sus comandos de base de datos. En este ejemplo coincide con `DATABASE_URL`. |
| `BETTER_AUTH_URL` | URL base del backend para Better Auth; también se usa como servidor en la especificación generada de la API. |
| `BETTER_AUTH_SECRET` | Secreto privado usado por Better Auth. Sustituye el valor de ejemplo por uno aleatorio y mantenlo fuera del control de versiones. |
| `FRONTEND_URL` | Origen de Next.js permitido por la configuración de CORS y Better Auth. |
| `PORT_DEV` | Puerto de desarrollo del backend; tiene prioridad sobre `PORT`. Si no se define ninguno, el servidor usa `4001`. |
| `PORT` | Puerto alternativo del backend cuando `PORT_DEV` no está definido. |
| `ENABLE_API_DOCS` | Al establecerlo en `true`, habilita la referencia Scalar en `/docs` y el endpoint `/swagger-output.json`. |
| `URL_LOCAL` | URL local incluida en la especificación OpenAPI al ejecutar el generador de Swagger. |

`URL_LOCAL` solo es necesaria si vas a generar la especificación de Swagger. Para que `/docs` pueda cargarla, genera `swagger-output.json` y establece `ENABLE_API_DOCS=true`.

## Ejecución

Aplica primero las migraciones como se indica en la sección **Instalación y configuración**. Inicia cada aplicación en una terminal distinta, desde la raíz del repositorio:

**Backend**

```bash
cd backend
npm run dev
```

El servidor escucha en el puerto indicado por `PORT_DEV` o `PORT` (por defecto, `4001`).

**Frontend**

```bash
npm run dev
```

Next.js estará disponible en [http://localhost:3000](http://localhost:3000). Para que funcione la aplicación completa, el backend y PostgreSQL deben estar disponibles.

## Scripts disponibles

### Frontend (raíz)

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Inicia Next.js en modo desarrollo. |
| `npm run build` | Genera la compilación de producción del frontend. |
| `npm run start` | Inicia el servidor Next.js usando la compilación existente. |
| `npm run lint` | Ejecuta ESLint. |

### Backend (`backend/`)

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Inicia Express con recarga al detectar cambios, mediante `tsx watch`. |
| `npm run build` | Genera el cliente de Prisma y compila TypeScript a `dist/`. |
| `npm start` | Inicia el servidor compilado en `dist/server.js`. |
| `npm run start:prod` | Aplica migraciones pendientes con Prisma y luego inicia el servidor compilado. |
| `npm run swagger` | Genera `swagger-output.json` para la documentación de la API. |
| `npm test` | Ejecuta las pruebas del backend una vez con Vitest. |
| `npm run test:watch` | Ejecuta Vitest en modo observación. |

## Autor

[Cabal11 en GitHub](https://github.com/Cabal11)
