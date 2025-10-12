import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { HabitacionService } from "./habitacion.service";
import { HabitacionController } from "./habitacion.controller";
import { Habitacion } from "./entities/habitacion.entity";
import { TipoHabitacion } from "./entities/tipo-habitacion.entity";

@Module({
  imports: [TypeOrmModule.forFeature([Habitacion, TipoHabitacion])],
  controllers: [HabitacionController],
  providers: [HabitacionService],
  exports: [TypeOrmModule],
})
export class HabitacionModule {}
