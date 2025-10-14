import { Entity, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from "typeorm";
import { Hotel } from "./hotel.entity";
import { Comodidad } from "./comodidad.entity";

@Entity("hotel_comodidad")
export class HotelComodidad {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Hotel, (hotel) => hotel.comodidades, { onDelete: "CASCADE" })
  @JoinColumn({ name: "hotel_id" })
  hotel: Hotel;

  @ManyToOne(() => Comodidad, { onDelete: "CASCADE" })
  @JoinColumn({ name: "comodidad_id" })
  comodidad: Comodidad;
}
