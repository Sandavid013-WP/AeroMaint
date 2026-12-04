# Arquitectura y configuración
- Presentación: React 19, Vite y CSS.
- API/controladores: Spring Web, REST/JSON.
- Dominio: entidades JPA Aeronave, Técnico, Orden, Componente y Mantenimiento.
- Persistencia: Spring Data JPA/Hibernate.
- Datos: MySQL 8.
- Pruebas: JUnit 5 y Spring Boot Test.
Patrones: arquitectura por capas, Repository (Spring Data), inyección de dependencias por constructor y MVC.
Seguridad: validación de entradas y exclusión de credenciales del repositorio. Esta versión no incorpora autenticación/autorización completa ni debe exponerse a internet como producto. Antes de producción se requiere Spring Security, roles, hash de contraseñas, HTTPS y gestión de secretos.
Desarrollo: JDK 21, Maven 3.9+, Node 20+, MySQL 8; API puerto 8080, Vite 5173.
