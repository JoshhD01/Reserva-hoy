import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  OneToMany,
  ManyToMany,
  JoinTable,
  JoinColumn,
} from 'typeorm';
import { Usuario } from '../../user/entities/user.entity';
import { TipoHabitacion } from '../../habitacion/entities/tipo-habitacion.entity';
import { Comodidad } from './comodidad.entity';
import { Resena } from '../../resena/entities/resena.entity';

@Entity('hotel')
export class Hotel {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'integer', unique: true })
  gerente_id: number;

  @Column({ type: 'varchar', length: 255 })
  nombre: string;

  @Column({ type: 'text', nullable: true })
  descripcion: string;

  @Column({ type: 'varchar', length: 255 })
  direccion: string;

  @Column({ type: 'varchar', length: 100 })
  ciudad: string;

  @Column({ type: 'varchar', length: 100 })
  pais: string;

  @Column({ type: 'varchar', length: 20, nullable: true })
  codigo_postal: string;

  @Column({ type: 'varchar', length: 20, nullable: true })
  telefono: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  email: string;

  @Column({ type: 'decimal', precision: 3, scale: 2, default: 0.0 })
  calificacion_promedio: number;

  @Column({ type: 'integer', default: 0 })
  numero_resenas: number;

  @CreateDateColumn({ type: 'timestamp' })
  fecha_registro: Date;

  @Column({ type: 'boolean', default: true })
  activo: boolean;

  @ManyToOne(() => Usuario, (usuario) => usuario.hotel, {
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'gerente_id' })
  gerente: Usuario;

  @OneToMany(() => TipoHabitacion, (tipoHabitacion) => tipoHabitacion.hotel)
  tipos_habitacion: TipoHabitacion[];

  @ManyToMany(() => Comodidad, (comodidad) => comodidad.hoteles)
  @JoinTable({
    name: 'hotel_comodidad',
    joinColumn: { name: 'hotel_id', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'comodidad_id', referencedColumnName: 'id' },
  })
  comodidades: Comodidad[];

  @OneToMany(() => Resena, (resena) => resena.hotel)
  resenas: Resena[];
}
