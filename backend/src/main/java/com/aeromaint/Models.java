package com.aeromaint;
import jakarta.persistence.*;import jakarta.validation.constraints.*;import java.time.LocalDate;
@Entity @Table(name="aeronaves") class Aeronave {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) public Long id;
 @NotBlank @Column(unique=true) public String matricula;
 @NotBlank public String modelo; @NotBlank public String fabricante;
 @NotBlank @Column(unique=true) public String numeroSerie;
 @Min(0) public Integer ciclos=0; @NotBlank public String estado="ACTIVA";
}
@Entity @Table(name="tecnicos") class Tecnico {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) public Long id;
 @NotBlank public String nombre; @NotBlank public String especialidad; public String licencia; public boolean activo=true;
}
@Entity @Table(name="ordenes_mantenimiento") class Orden {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) public Long id;
 @NotBlank public String descripcion; @NotBlank public String prioridad; public String estado="PENDIENTE"; public LocalDate fechaApertura=LocalDate.now();
 @ManyToOne(optional=false) public Aeronave aeronave; @ManyToOne public Tecnico tecnico;
}
@Entity @Table(name="componentes") class Componente {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) public Long id;
 @NotBlank @Column(unique=true) public String codigo; @NotBlank public String nombre; public String numeroSerie; public String estado="INSTALADO";
 @ManyToOne(optional=false) public Aeronave aeronave;
}
@Entity @Table(name="mantenimientos") class Mantenimiento {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) public Long id;
 @NotBlank public String tipo; @NotBlank @Column(length=1500) public String descripcion; @NotBlank public String resultado; public LocalDate fecha=LocalDate.now();
 @ManyToOne(optional=false) public Orden orden;
}
