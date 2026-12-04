# Endpoints REST
Base URL: `http://localhost:8080/api`
| Método | Ruta | Función |
|---|---|---|
| GET | `/dashboard` | Indicadores |
| GET/POST | `/aeronaves` | Listar/crear |
| PUT/DELETE | `/aeronaves/{id}` | Actualizar/eliminar |
| GET/POST | `/tecnicos` | Listar/crear |
| GET/POST | `/ordenes` | Listar/crear |
| GET/POST | `/componentes` | Listar/crear |
| GET/POST | `/mantenimientos` | Listar/registrar |
Ejemplo aeronave: `{"matricula":"HK-ABX","modelo":"A320-200","fabricante":"Airbus","numeroSerie":"SN-ABX-001","ciclos":1200,"estado":"ACTIVA"}`
