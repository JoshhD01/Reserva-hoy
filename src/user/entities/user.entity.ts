import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  OneToOne,
  OneToMany,
} from 'typeorm';
import { Exclude } from 'class-transformer';
import { Hotel } from '../../hotel/entities/hotel.entity';
import { Reserva } from '../../reserva/entities/reserva.entity';
import { Resena } from '../../resena/entities/resena.entity';

export enum TipoUsuario {
  CLIENTE = 'CLIENTE',
  GERENTE = 'GERENTE',
  ADMINISTRADOR = 'ADMINISTRADOR',
}

@Entity('usuarios')
export class Usuario {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 255, unique: true })
  email: string;

  @Exclude()
  @Column({ type: 'varchar', length: 255 })
  password: string;

  @Column({ type: 'varchar', length: 100 })
  nombre: string;

  @Column({ type: 'varchar', length: 100 })
  apellido: string;

  @Column({ type: 'varchar', length: 20, nullable: true })
  telefono: string;

  @Column({
    type: 'enum',
    enum: TipoUsuario,
    default: TipoUsuario.CLIENTE,
  })
  rol: TipoUsuario;

  @CreateDateColumn({ type: 'timestamp' })
  fecha_registro: Date;

  @Column({ type: 'boolean', default: true })
  activo: boolean;

  @OneToOne(() => Hotel, (hotel) => hotel.gerente)
  hotel: Hotel;

  @OneToMany(() => Reserva, (reserva) => reserva.cliente)
  reservas: Reserva[];

  @OneToMany(() => Resena, (resena) => resena.cliente)
  resenas: Resena[];
}
