import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { ResenaService } from "./resena.service";
import { ResenaController } from "./resena.controller";
import { Resena } from "./entities/resena.entity";
import { Hotel } from "../hotel/entities/hotel.entity";
import { Reserva } from "../reserva/entities/reserva.entity";

@Module({
  imports: [TypeOrmModule.forFeature([Resena, Hotel, Reserva])],
  controllers: [ResenaController],
  providers: [ResenaService],
  exports: [TypeOrmModule],
})
export class ResenaModule {}
