package com.aeromaint;
import org.springframework.data.jpa.repository.JpaRepository;
interface AeronaveRepo extends JpaRepository<Aeronave,Long>{}
interface TecnicoRepo extends JpaRepository<Tecnico,Long>{}
interface OrdenRepo extends JpaRepository<Orden,Long>{}
interface ComponenteRepo extends JpaRepository<Componente,Long>{}
interface MantenimientoRepo extends JpaRepository<Mantenimiento,Long>{}
