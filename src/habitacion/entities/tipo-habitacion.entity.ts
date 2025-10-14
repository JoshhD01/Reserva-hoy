import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from "typeorm";
import { Hotel } from "../../hotel/entities/hotel.entity";
import { Habitacion } from "./habitacion.entity";

@Entity("tipo_habitacion")
export class TipoHabitacion {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: "integer" })
  hotel_id: number;

  @Column({ type: "varchar", length: 100 })
  nombre: string;

  @Column({ type: "text", nullable: true })
  descripcion: string;

  @Column({ type: "integer" })
  capacidad_personas: number;

  @Column({ type: "integer" })
  numero_camas: number;

  @Column({ type: "varchar", length: 50, nullable: true })
  tipo_cama: string;

  @Column({ type: "decimal", precision: 10, scale: 2 })
  precio_base_noche: number;

  @Column({ type: "integer", nullable: true })
  metros_cuadrados: number;

  @Column({ type: "boolean", default: true })
  activo: boolean;

  @ManyToOne(() => Hotel, (hotel) => hotel.tipo_habitaciones, {
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "hotel_id" })
  hotel: Hotel;

  @OneToMany(() => Habitacion, (habitacion) => habitacion.tipo_habitacion)
  habitaciones: Habitacion[];
}
