# Plan de pruebas
Ejecutar después de configurar MySQL y arrancar backend. Anotar resultados reales y adjuntar capturas.
| ID | Prueba | Resultado esperado |
| PT-01 | GET /api/aeronaves | 200 y arreglo JSON |
| PT-02 | POST /api/aeronaves válido | 201 |
| PT-03 | POST sin matrícula | 400 |
| PT-04 | POST /api/tecnicos válido | 201 |
| PT-05 | POST /api/ordenes con aeronave existente | 201 |
| PT-06 | POST /api/componentes con aeronave existente | 201 |
| PT-07 | POST /api/mantenimientos con orden existente | 201 y orden completada |
| PT-08 | GET /api/dashboard | 200 con conteos |
No marcar como aprobada una prueba que no se haya ejecutado.
