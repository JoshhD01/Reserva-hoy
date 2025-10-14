import {
  Controller,
  Get,
  Post,
  Body,
  HttpStatus,
  UseGuards,
  Request,
  SetMetadata,
  Param,
  Patch,
} from "@nestjs/common";
import { ReservaService } from "./reserva.service";
import { CreateReservaDto } from "./dto/create-reserva.dto";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { RolesGuard } from "../auth/guards/role.guard";
import { TipoUsuario } from "../user/entities/user.entity";

@Controller("reservas")
export class ReservaController {
  constructor(private readonly reservaService: ReservaService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @SetMetadata("roles", [TipoUsuario.CLIENTE])
  async create(@Body() createReservaDto: CreateReservaDto, @Request() req) {
    try {
      const reserva = await this.reservaService.create(
        createReservaDto,
        req.user
      );
      return {
        statusCode: HttpStatus.CREATED,
        message: "Reservation created successfully",
        data: reserva,
      };
    } catch (error) {
      throw error;
    }
  }

  @Get()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @SetMetadata("roles", [TipoUsuario.ADMINISTRADOR])
  async findAll() {
    const reservas = await this.reservaService.findAll();
    return {
      statusCode: HttpStatus.OK,
      message: "Reservations retrieved successfully",
      data: reservas,
    };
  }

  @Get("mis-reservas")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @SetMetadata("roles", [TipoUsuario.CLIENTE])
  async findMyReservations(@Request() req) {
    const reservas = await this.reservaService.findByCliente(req.user.id);
    return {
      statusCode: HttpStatus.OK,
      message: "Your reservations retrieved successfully",
      data: reservas,
    };
  }

  @Patch(":id")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @SetMetadata("roles", [TipoUsuario.ADMINISTRADOR])
  async update(@Param("id") id: string) {
    const reserva = await this.reservaService.update(+id);
    return {
      statusCode: HttpStatus.OK,
      message: "Reservation updated successfully",
      data: reserva,
    };
  }
}
