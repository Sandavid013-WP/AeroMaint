# Diagramas Mermaid
## Componentes
```mermaid
flowchart TB
 UI[Frontend React] -->|HTTP JSON| API[API REST Spring Boot]
 API --> DOM[Entidades y reglas]
 API --> REP[Spring Data JPA]
 REP --> ORM[Hibernate]
 ORM --> DB[(MySQL)]
 TEST[JUnit] --> API
```
## Paquetes
```mermaid
flowchart TB
 UI[Presentación] --> CTRL[Controladores REST]
 CTRL --> DOM[Dominio]
 CTRL --> REP[Repositorios]
 REP --> DB[(MySQL)]
```
## Clases
```mermaid
classDiagram
 class Aeronave {Long id; String matricula; String modelo; String fabricante; String numeroSerie; Integer ciclos; String estado}
 class Tecnico {Long id; String nombre; String especialidad; String licencia}
 class Orden {Long id; String descripcion; String prioridad; String estado}
 class Componente {Long id; String codigo; String nombre; String estado}
 class Mantenimiento {Long id; String tipo; String descripcion; String resultado}
 Aeronave "1" --> "0..*" Orden
 Aeronave "1" --> "0..*" Componente
 Tecnico "0..1" --> "0..*" Orden
 Orden "1" --> "0..*" Mantenimiento
```
