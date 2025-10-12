import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { TipoHabitacion } from './tipo-habitacion.entity';
import { Reserva } from '../../reserva/entities/reserva.entity';

export enum EstadoHabitacion {
  DISPONIBLE = 'DISPONIBLE',
  OCUPADA = 'OCUPADA',
  MANTENIMIENTO = 'MANTENIMIENTO',
  INACTIVA = 'INACTIVA',
}

@Entity('habitacion')
export class Habitacion {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ 
    type: 'integer' })
    tipo_habitacion_id: number;

  @Column({ 
    type: 'varchar', 
    length: 20 })
    numero_habitacion: string;

  @Column({ 
    type: 'integer',
    nullable: true })
    piso: number;

  @Column({
    type: 'varchar',
    length: 20,
    enum: EstadoHabitacion,
    default: EstadoHabitacion.DISPONIBLE,
  })
  estado: EstadoHabitacion;

  @Column({ 
    type: 'text',
    nullable: true })
    observaciones: string;

  @ManyToOne(
    () => TipoHabitacion,
    (tipoHabitacion) => tipoHabitacion.habitaciones,
    {
      onDelete: 'CASCADE',
    },
  )
  @JoinColumn({ name: 'tipo_habitacion_id' })
  tipo_habitacion: TipoHabitacion;

  @OneToMany(() => Reserva, (reserva) => reserva.habitacion)
  reservas: Reserva[];
}
