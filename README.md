# AeroMaint

Sistema de gestión de mantenimiento aeronáutico desarrollado como proyecto académico del programa Análisis y Desarrollo de Software del SENA.

## Tecnologías

- Backend: Java 21 y Spring Boot 3.5.6.
- Frontend: React 19 y Vite.
- Base de datos: MySQL 8.4.
- API: REST.
- Control de versiones: Git y GitHub.

## Módulos

- Dashboard.
- Gestión de aeronaves.
- Gestión de componentes.
- Órdenes de mantenimiento.
- Registro de mantenimientos.
- Gestión de técnicos.

## Estructura

- `backend/`: API REST desarrollada con Spring Boot.
- `frontend/`: interfaz web desarrollada con React.
- `Documentacion/`: arquitectura, diagramas, endpoints y plan de pruebas.
- `Base de datos/`: archivos SQL.
- `Evidencias/`: evidencias de desarrollo.

## Ejecución local

### Backend

Configurar las variables de entorno de conexión a MySQL y ejecutar:

```bash
cd backend
mvn spring-boot:run
cd frontend
npm install
npm run dev
