import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  OneToMany,
  OneToOne,
  JoinColumn,
} from "typeorm";
import { Usuario } from "../../user/entities/user.entity";
import { TipoHabitacion } from "../../habitacion/entities/tipo-habitacion.entity";
import { HotelComodidad } from "./hotel-comodidad.entity";
import { Resena } from "../../resena/entities/resena.entity";

@Entity("hotel")
export class Hotel {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: "integer", unique: true })
  gerente_id: number;

  @Column({ type: "varchar", length: 255 })
  nombre: string;

  @Column({ type: "text", nullable: true })
  descripcion: string;

  @Column({ type: "varchar", length: 255 })
  direccion: string;

  @Column({ type: "varchar", length: 100 })
  ciudad: string;

  @Column({ type: "varchar", length: 100 })
  pais: string;

  @Column({ type: "varchar", length: 20, nullable: true })
  codigo_postal: string;

  @Column({ type: "varchar", length: 20, nullable: true })
  telefono: string;

  @Column({ type: "varchar", length: 255, nullable: true })
  email: string;

  @CreateDateColumn({ type: "timestamp" })
  fecha_registro: Date;

  @Column({ type: "boolean", default: true })
  activo: boolean;

  @OneToOne(() => Usuario, (usuario) => usuario.hotel)
  @JoinColumn({ name: "gerente_id" })
  gerente: Usuario;

  @OneToMany(() => TipoHabitacion, (tipoHabitacion) => tipoHabitacion.hotel)
  tipo_habitaciones: TipoHabitacion[];

  @OneToMany(() => HotelComodidad, (hotelComodidad) => hotelComodidad.hotel)
  comodidades: HotelComodidad[];

  @OneToMany(() => Resena, (resena) => resena.hotel)
  resenas: Resena[];
}
