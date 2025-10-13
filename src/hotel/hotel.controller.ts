import {
  Controller,
  Post,
  Patch,
  Body,
  Param,
  UseGuards,
  Request,
  HttpStatus,
} from "@nestjs/common";
import { HotelService } from "./hotel.service";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { RolesGuard } from "../auth/guards/role.guard";
import { SetMetadata } from "@nestjs/common";
import { TipoUsuario } from "../user/entities/user.entity";
import { CreateHotelDto } from "./dto/create-hotel.dto";
import { UpdateHotelDto } from "./dto/update-hotel.dto";

@Controller("hoteles")
export class HotelController {
  constructor(private readonly hotelService: HotelService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @SetMetadata("roles", [TipoUsuario.GERENTE, TipoUsuario.ADMINISTRADOR])
  async create(@Body() createHotelDto: CreateHotelDto, @Request() req) {
    const hotel = await this.hotelService.create(createHotelDto, req.user.id);
    return {
      statusCode: HttpStatus.CREATED,
      message: "Hotel created successfully",
      data: hotel,
    };
  }

  @Patch(":id")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @SetMetadata("roles", [TipoUsuario.GERENTE, TipoUsuario.ADMINISTRADOR])
  async update(
    @Param("id") id: number,
    @Body() updateHotelDto: UpdateHotelDto,
    @Request() req
  ) {
    const hotel = await this.hotelService.update(id, updateHotelDto, req.user);
    return {
      statusCode: HttpStatus.OK,
      message: "Hotel updated successfully",
      data: hotel,
    };
  }
}
