import {
  Controller,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  UseGuards,
  Request,
  HttpStatus,
} from "@nestjs/common";
import { HabitacionService } from "./habitacion.service";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { RolesGuard } from "../auth/guards/role.guard";
import { SetMetadata } from "@nestjs/common";
import { TipoUsuario } from "../user/entities/user.entity";
import { CreateHabitacionDto } from "./dto/create-habitacion.dto";
import { UpdateHabitacionDto } from "./dto/update-habitacion.dto";
import { LibraryApplicationBaseResponse } from "../common/dto/base-common-response.dto";

@Controller("habitaciones")
export class HabitacionController {
  constructor(private readonly habitacionService: HabitacionService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @SetMetadata("roles", [TipoUsuario.GERENTE, TipoUsuario.ADMINISTRADOR])
  async create(
    @Body() createHabitacionDto: CreateHabitacionDto,
    @Request() req
  ) {
    const habitacion = await this.habitacionService.create(
      createHabitacionDto,
      req.user
    );
    return {
      statusCode: HttpStatus.CREATED,
      message: "Room created successfully",
      data: habitacion,
    };
  }

  @Patch(":id")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @SetMetadata("roles", [TipoUsuario.GERENTE, TipoUsuario.ADMINISTRADOR])
  async update(
    @Param("id") id: number,
    @Body() updateHabitacionDto: UpdateHabitacionDto,
    @Request() req
  ) {
    const habitacion = await this.habitacionService.update(
      id,
      updateHabitacionDto,
      req.user
    );
    return {
      statusCode: HttpStatus.OK,
      message: "Room updated successfully",
      data: habitacion,
    };
  }

  @Delete(":id")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @SetMetadata("roles", [TipoUsuario.GERENTE, TipoUsuario.ADMINISTRADOR])
  async remove(
    @Param("id") id: number,
    @Request() req
  ): Promise<LibraryApplicationBaseResponse<any>> {
    await this.habitacionService.remove(id, req.user);
    return {
      statusCode: HttpStatus.OK,
      message: "Room deleted successfully",
      data: null,
    };
  }
}
