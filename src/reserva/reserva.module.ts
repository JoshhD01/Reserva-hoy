import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { ReservaService } from "./reserva.service";
import { ReservaController } from "./reserva.controller";
import { Reserva } from "./entities/reserva.entity";
import { Habitacion } from "src/habitacion/entities/habitacion.entity";

@Module({
  imports: [TypeOrmModule.forFeature([Reserva, Habitacion])],
  controllers: [ReservaController],
  providers: [ReservaService],
  exports: [TypeOrmModule],
})
export class ReservaModule {}
