# Task Manager API

API REST para gestión de tareas construida con **NestJS** + frontend con **HTML/Tailwind CSS**.

Proyecto de práctica para aprender los fundamentos de NestJS: módulos, controladores, servicios, DTOs, inyección de dependencias y comunicación frontend-backend.

---

## Tecnologías

| Capa | Tecnología |
|------|-----------|
| **Backend** | [NestJS](https://nestjs.com/) v11 + TypeScript |
| **Frontend** | HTML + [Tailwind CSS](https://tailwindcss.com/) (CDN) |
| **Almacenamiento** | En memoria (array) |
| **Comunicación** | REST API + Fetch API |

---

## Estructura del Proyecto

```
prueba/
├── src/
│   ├── main.ts                          # Punto de entrada (puerto 3000 + CORS)
│   ├── app.module.ts                    # Módulo raíz
│   ├── app.controller.ts               # Controlador raíz (GET /)
│   ├── app.service.ts                   # Servicio raíz
│   └── tasks/
│       ├── tasks.module.ts              # Módulo de tareas
│       ├── tasks.controller.ts          # Controlador REST (rutas HTTP)
│       ├── tasks.service.ts             # Lógica de negocio (CRUD)
│       ├── dto/
│       │   ├── create-task.dto.ts       # DTO para crear tareas
│       │   └── update-task.dto.ts       # DTO para actualizar tareas
│       └── interfaces/
│           └── task.interface.ts        # Interfaz/modelo de Task
├── frontend/
│   └── index.html                       # Frontend con Tailwind CSS
├── package.json
└── tsconfig.json
```

---

## Instalación y Ejecución

### Requisitos previos

- [Node.js](https://nodejs.org/) (v18 o superior)
- npm

### 1. Instalar dependencias

```bash
npm install
```

### 2. Iniciar el servidor (modo desarrollo)

```bash
npm run start:dev
```

El servidor arranca en `http://localhost:3000` con hot-reload activado.

### 3. Abrir el frontend

Abre el archivo `frontend/index.html` directamente en tu navegador (doble clic o arrástralo). Se conectará automáticamente a la API en `localhost:3000`.

---

## Endpoints de la API

Todas las rutas de tareas están bajo el prefijo `/tasks`.

| Método | Ruta | Descripción | Body (JSON) |
|--------|------|-------------|-------------|
| `GET` | `/tasks` | Obtener todas las tareas | — |
| `GET` | `/tasks/:id` | Obtener una tarea por ID | — |
| `POST` | `/tasks` | Crear una nueva tarea | `{ "title": "...", "description": "..." }` |
| `PUT` | `/tasks/:id` | Actualizar una tarea | `{ "title?": "...", "description?": "...", "completed?": true }` |
| `DELETE` | `/tasks/:id` | Eliminar una tarea | — |

### Ejemplos con curl

**Crear una tarea:**

```bash
curl -X POST http://localhost:3000/tasks -H "Content-Type: application/json" -d "{\"title\": \"Aprender NestJS\", \"description\": \"Completar el tutorial\"}"
```

**Obtener todas las tareas:**

```bash
curl http://localhost:3000/tasks
```

**Actualizar una tarea:**

```bash
curl -X PUT http://localhost:3000/tasks/1 -H "Content-Type: application/json" -d "{\"completed\": true}"
```

**Eliminar una tarea:**

```bash
curl -X DELETE http://localhost:3000/tasks/1
```

### Modelo de Task

```json
{
  "id": 1,
  "title": "Aprender NestJS",
  "description": "Completar el tutorial de API REST",
  "completed": false,
  "createdAt": "2026-05-27T19:00:00.000Z"
}
```

---

## Arquitectura

```
Petición HTTP (navegador / curl / frontend)
        ↓
   Controller  →  Recibe la petición, extrae parámetros y body
        ↓
    Service    →  Ejecuta la lógica de negocio (CRUD)
        ↓
  Datos (array en memoria)
        ↓
  Respuesta JSON automática
```

### Conceptos clave aplicados

- **Módulos** (`@Module`) — Organizan el código en bloques funcionales
- **Controladores** (`@Controller`) — Definen las rutas HTTP y manejan las peticiones
- **Servicios** (`@Injectable`) — Contienen la lógica de negocio, inyectados automáticamente
- **DTOs** — Definen la forma de los datos de entrada (Create y Update)
- **Pipes** (`ParseIntPipe`) — Validan y transforman parámetros automáticamente
- **Excepciones HTTP** (`NotFoundException`) — Manejo de errores con códigos HTTP correctos
- **CORS** — Habilitado para permitir peticiones desde el frontend

---

## Scripts Disponibles

| Comando | Descripción |
|---------|-------------|
| `npm run start:dev` | Inicia en modo desarrollo con hot-reload |
| `npm run start` | Inicia en modo producción |
| `npm run build` | Compila el proyecto |
| `npm run lint` | Ejecuta el linter |
| `npm run test` | Ejecuta los tests |

---

## Notas

- Los datos se almacenan **en memoria**, por lo que se pierden al reiniciar el servidor. Esto es intencional para mantener el proyecto simple y enfocado en los conceptos de NestJS.
- El frontend se sirve como archivo estático independiente (no desde NestJS). La comunicación funciona gracias a que CORS está habilitado en `main.ts`.
