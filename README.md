#  GolfTrackerPro

**Aplicación web para la gestión y seguimiento de jugadores de golf.**

GolfTrackerPro es un proyecto personal de desarrollo web full stack cuyo objetivo es gestionar jugadores de golf mediante una API REST y una interfaz desarrollada con React.

El proyecto incorpora autenticación mediante JWT, gestión de usuarios y un sistema de autorización basado en roles.

##  Tecnologías utilizadas

### Backend
- Java 23
- Spring Boot 4.1.0
- Spring Data JPA
- Spring Security
- Spring Validation
- PostgreSQL
- Maven
- JWT

### Frontend
- React 19
- React DOM
- Vite
- JavaScript

##  Funcionalidades principales

- Registro y gestión de usuarios.
- Inicio de sesión mediante autenticación JWT.
- Gestión de jugadores de golf.
- Operaciones CRUD: crear, consultar, modificar y eliminar jugadores.
- Validación de datos.
- Gestión centralizada de excepciones.
- Control de acceso según el rol del usuario.
- Persistencia de datos mediante PostgreSQL.

##  Seguridad y roles

La aplicación dispone de tres roles con distintos niveles de acceso:

| Rol | Permisos |
|---|---|
| ADMIN | Consultar, crear, modificar y eliminar jugadores. |
| PROFESOR | Consultar, crear y modificar jugadores. |
| ALUMNO | Consultar jugadores. |

Las contraseñas se almacenan utilizando cifrado BCrypt y la autenticación se realiza mediante tokens JWT.

##  Instalación y ejecución

### Requisitos previos

- Java 23.
- Node.js y npm.
- PostgreSQL.
- Git.

### 1. Clonar el repositorio

```bash
git clone URL_DEL_REPOSITORIO
cd GolfTrackerPro
```

### 2. Configurar PostgreSQL

Crear una base de datos llamada `golftracker`.

Configurar las siguientes variables de entorno antes de iniciar el backend:

- `DB_URL`: dirección JDBC de PostgreSQL.
- `DB_USERNAME`: usuario de PostgreSQL.
- `DB_PASSWORD`: contraseña de PostgreSQL.
- `JWT_SECRET`: clave secreta aleatoria para firmar los tokens.

No guardar credenciales ni claves secretas en el repositorio.

### 3. Iniciar el backend

Desde la carpeta `backend`:

```powershell
.\mvnw.cmd spring-boot:run
```

El backend se ejecutará en:

`http://localhost:8080`

### 4. Iniciar el frontend

Desde la carpeta `fronted`:

```powershell
npm.cmd install
npm.cmd run dev
```

El frontend estará disponible en:

`http://localhost:5173`

##  Endpoints principales

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/api/jugadores` | Consultar jugadores |
| POST | `/api/jugadores` | Crear jugador |
| PUT | `/api/jugadores/{id}` | Modificar jugador |
| DELETE | `/api/jugadores/{id}` | Eliminar jugador |
| POST | `/api/auth/login` | Iniciar sesión |
| GET/POST | `/api/usuarios` | Consultar y registrar usuarios |
| GET | `/api/salud` | Comprobar el estado de la API |

##  Objetivo del proyecto

Este proyecto forma parte de mi portfolio personal y tiene como finalidad aplicar y mejorar mis conocimientos de desarrollo web, arquitectura backend, bases de datos, seguridad y desarrollo frontend.

##  Autor

Proyecto desarrollado como iniciativa personal para ampliar mis conocimientos y demostrar mis habilidades en desarrollo de software.
