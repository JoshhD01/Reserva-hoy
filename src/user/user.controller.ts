import {
  Controller,
  Get,
  UseGuards,
  Request,
  HttpStatus,
  SetMetadata,
} from "@nestjs/common";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { UserService } from "./user.service";
import { LibraryApplicationBaseResponse } from "../common/dto/base-common-response.dto";
import { RolesGuard } from "src/auth/guards/role.guard";
import { TipoUsuario } from "./entities/user.entity";

@Controller("users")
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get("profile")
  @UseGuards(JwtAuthGuard)
  async getProfile(
    @Request() req
  ): Promise<LibraryApplicationBaseResponse<any>> {
    const user = await this.userService.findById(req.user.id);
    return {
      statusCode: HttpStatus.OK,
      message: "Profile retrieved successfully",
      data: {
        id: user.id,
        email: user.email,
        nombre: user.nombre,
        apellido: user.apellido,
        rol: user.rol,
        telefono: user.telefono,
        fecha_registro: user.fecha_registro,
        activo: user.activo,
      },
    };
  }

  @Get()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @SetMetadata("roles", [TipoUsuario.ADMINISTRADOR])
  async findall() {
    const users = await this.userService.findAll();
    return {
      statusCode: HttpStatus.OK,
      message: "Users retrieved succesfully",
      data: users,
    };
  }
}
