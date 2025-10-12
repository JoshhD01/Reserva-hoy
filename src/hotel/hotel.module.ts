import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { HotelService } from "./hotel.service";
import { HotelController } from "./hotel.controller";
import { Hotel } from "./entities/hotel.entity";
import { Comodidad } from "./entities/comodidad.entity";

@Module({
  imports: [TypeOrmModule.forFeature([Hotel, Comodidad])],
  controllers: [HotelController],
  providers: [HotelService],
  exports: [TypeOrmModule],
})
export class HotelModule {}
