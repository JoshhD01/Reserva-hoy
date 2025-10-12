import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  OneToOne,
  JoinColumn,
} from 'typeorm';
import { Usuario } from '../../user/entities/user.entity';
import { Habitacion } from '../../habitacion/entities/habitacion.entity';
import { Resena } from '../../resena/entities/resena.entity';

export enum EstadoReserva {
  PENDIENTE = 'PENDIENTE',
  CONFIRMADA = 'CONFIRMADA',
  CANCELADA = 'CANCELADA',
  COMPLETADA = 'COMPLETADA',
}

@Entity('reserva')
export class Reserva {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'integer' })
  cliente_id: number;

  @Column({ type: 'integer' })
  habitacion_id: number;

  @Column({ type: 'date' })
  fecha_entrada: Date;

  @Column({ type: 'date' })
  fecha_salida: Date;

  @Column({ type: 'integer' })
  numero_huespedes: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  precio_total: number;

  @Column({
    type: 'varchar',
    length: 20,
    enum: EstadoReserva,
    default: EstadoReserva.PENDIENTE,
  })
  estado: EstadoReserva;

  @CreateDateColumn({ type: 'timestamp' })
  fecha_reserva: Date;

  @Column({ type: 'text', nullable: true })
  observaciones: string;

  @ManyToOne(() => Usuario, (usuario) => usuario.reservas, {
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'cliente_id' })
  cliente: Usuario;

  @ManyToOne(() => Habitacion, (habitacion) => habitacion.reservas, {
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'habitacion_id' })
  habitacion: Habitacion;

  @OneToOne(() => Resena, (resena) => resena.reserva)
  resena: Resena;
}
