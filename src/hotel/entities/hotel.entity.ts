import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from "typeorm";
import { Usuario } from "../../user/entities/user.entity";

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

  @ManyToOne(() => Usuario, (usuario) => usuario.hotel, {
    onDelete: "RESTRICT",
  })
  @JoinColumn({ name: "gerente_id" })
  gerente: Usuario;
}
