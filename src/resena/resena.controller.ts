import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  HttpStatus,
  UseGuards,
  Request,
  SetMetadata,
} from "@nestjs/common";
import { ResenaService } from "./resena.service";
import { CreateResenaDto } from "./dto/create-resena.dto";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { RolesGuard } from "../auth/guards/role.guard";
import { TipoUsuario } from "../user/entities/user.entity";

@Controller("resenas")
export class ResenaController {
  constructor(private readonly resenaService: ResenaService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @SetMetadata("roles", [TipoUsuario.CLIENTE])
  async create(@Body() createResenaDto: CreateResenaDto, @Request() req) {
    try {
      const resena = await this.resenaService.create(createResenaDto, req.user);
      return {
        statusCode: HttpStatus.CREATED,
        message: "Review created successfully",
        data: resena,
      };
    } catch (error) {
      throw error;
    }
  }

  @Get()
  async findAll() {
    const resenas = await this.resenaService.findAll();
    return {
      statusCode: HttpStatus.OK,
      message: "Reviews retrieved successfully",
      data: resenas,
    };
  }

  @Get("hotel/:hotelId")
  async findByHotel(@Param("hotelId") hotelId: string) {
    const resenas = await this.resenaService.findByHotel(+hotelId);
    return {
      statusCode: HttpStatus.OK,
      message: "Hotel reviews retrieved successfully",
      data: resenas,
    };
  }

  @Get("mis-resenas")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @SetMetadata("roles", [TipoUsuario.CLIENTE])
  async findMyReviews(@Request() req) {
    const resenas = await this.resenaService.findByCliente(req.user.id);
    return {
      statusCode: HttpStatus.OK,
      message: "Your reviews retrieved successfully",
      data: resenas,
    };
  }
}
