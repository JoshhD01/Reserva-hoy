import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  OneToOne,
  JoinColumn,
} from "typeorm";
import { Hotel } from "../../hotel/entities/hotel.entity";
import { Usuario } from "../../user/entities/user.entity";
import { Reserva } from "../../reserva/entities/reserva.entity";

@Entity("resena")
export class Resena {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: "integer" })
  hotel_id: number;

  @Column({ type: "integer" })
  cliente_id: number;

  @Column({ type: "integer", nullable: true, unique: true })
  reserva_id: number;

  @Column({ type: "integer" })
  calificacion: number;

  @Column({ type: "varchar", length: 255, nullable: true })
  titulo: string;

  @Column({ type: "text", nullable: true })
  comentario: string;

  @CreateDateColumn({ type: "timestamp" })
  fecha_resena: Date;

  @Column({ type: "boolean", default: false })
  verificada: boolean;

  @ManyToOne(() => Hotel, (hotel) => hotel.resenas, {
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "hotel_id" })
  hotel: Hotel;

  @ManyToOne(() => Usuario, (usuario) => usuario.resenas, {
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "cliente_id" })
  cliente: Usuario;

  @OneToOne(() => Reserva, (reserva) => reserva.resena, {
    onDelete: "SET NULL",
  })
  @JoinColumn({ name: "reserva_id" })
  reserva: Reserva;
}
