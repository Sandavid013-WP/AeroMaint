package com.aeromaint;
import org.springframework.web.bind.annotation.*;import org.springframework.http.*;import jakarta.validation.Valid;import java.util.*;
@RestController @RequestMapping("/api") @CrossOrigin(origins={"http://localhost:5173","https://aeromaint-web.onrender.com"})
public class ApiController {
 private final AeronaveRepo a;private final TecnicoRepo t;private final OrdenRepo o;private final ComponenteRepo c;private final MantenimientoRepo m;
 public ApiController(AeronaveRepo a,TecnicoRepo t,OrdenRepo o,ComponenteRepo c,MantenimientoRepo m){this.a=a;this.t=t;this.o=o;this.c=c;this.m=m;}
 @GetMapping("/aeronaves") public List<Aeronave> aeronaves(){return a.findAll();}
 @PostMapping("/aeronaves") public ResponseEntity<Aeronave> crearAeronave(@Valid @RequestBody Aeronave x){return ResponseEntity.status(201).body(a.save(x));}
 @PutMapping("/aeronaves/{id}") public Aeronave actualizar(@PathVariable Long id,@Valid @RequestBody Aeronave x){Aeronave y=a.findById(id).orElseThrow();y.matricula=x.matricula;y.modelo=x.modelo;y.fabricante=x.fabricante;y.numeroSerie=x.numeroSerie;y.ciclos=x.ciclos;y.estado=x.estado;return a.save(y);}
 @DeleteMapping("/aeronaves/{id}") public ResponseEntity<Void> borrar(@PathVariable Long id){a.deleteById(id);return ResponseEntity.noContent().build();}
 @GetMapping("/tecnicos") public List<Tecnico> tecnicos(){return t.findAll();}
 @PostMapping("/tecnicos") public ResponseEntity<Tecnico> crearTecnico(@Valid @RequestBody Tecnico x){return ResponseEntity.status(201).body(t.save(x));}
 @GetMapping("/ordenes") public List<Orden> ordenes(){return o.findAll();}
 @PostMapping("/ordenes") public ResponseEntity<Orden> crearOrden(@Valid @RequestBody Orden x){x.aeronave=a.findById(x.aeronave.id).orElseThrow();if(x.tecnico!=null)x.tecnico=t.findById(x.tecnico.id).orElseThrow();return ResponseEntity.status(201).body(o.save(x));}
 @GetMapping("/componentes") public List<Componente> componentes(){return c.findAll();}
 @PostMapping("/componentes") public ResponseEntity<Componente> crearComponente(@Valid @RequestBody Componente x){x.aeronave=a.findById(x.aeronave.id).orElseThrow();return ResponseEntity.status(201).body(c.save(x));}
 @GetMapping("/mantenimientos") public List<Mantenimiento> mantenimientos(){return m.findAll();}
 @PostMapping("/mantenimientos") public ResponseEntity<Mantenimiento> crearMantenimiento(@Valid @RequestBody Mantenimiento x){x.orden=o.findById(x.orden.id).orElseThrow();Mantenimiento saved=m.save(x);saved.orden.estado="COMPLETADA";o.save(saved.orden);return ResponseEntity.status(201).body(saved);}
 @GetMapping("/dashboard") public Map<String,Long> dashboard(){return Map.of("aeronaves",a.count(),"tecnicos",t.count(),"ordenes",o.count(),"mantenimientos",m.count());}
}
