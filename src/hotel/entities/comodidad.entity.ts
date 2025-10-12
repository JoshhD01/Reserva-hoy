import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToMany,
} from 'typeorm';
import { Hotel } from './hotel.entity';

export enum CategoriaComodidad {
  SERVICIOS = 'SERVICIOS',
  INSTALACIONES = 'INSTALACIONES',
  TECNOLOGIA = 'TECNOLOGIA',
  OTROS = 'OTROS',
}

@Entity('comodidad')
export class Comodidad {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ 
    type: 'varchar',
    length: 100, 
    unique: true })
    nombre: string;

  @Column({ 
    type: 'text',
    nullable: true })
    descripcion: string;

  @Column({
    type: 'varchar',
    length: 50,
    enum: CategoriaComodidad,
    nullable: true,
  })
  categoria: CategoriaComodidad;

  @ManyToMany(() => Hotel, (hotel) => hotel.comodidades)
  hoteles: Hotel[];
}
