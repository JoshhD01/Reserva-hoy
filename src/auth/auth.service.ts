import { Injectable, HttpStatus, UnauthorizedException } from "@nestjs/common";
import { LoginDto } from "./dto/login.dto";
import { RegisterDto } from "./dto/register.dto";
import { LibraryApplicationBaseResponse } from "../common/dto/base-common-response.dto";
import { UserService } from "src/user/user.service";
import { JwtService } from "@nestjs/jwt";
import { TipoUsuario } from "src/user/entities/user.entity";

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly jwtService: JwtService
  ) {}

  async login(loginDto: LoginDto) {
    const user = await this.userService.validatePassword(
      loginDto.email,
      loginDto.password
    );

    if (!user) {
      throw new UnauthorizedException("Invalid credentials");
    }

    if (!user.activo) {
      throw new UnauthorizedException("Account is deactivated");
    }

    const payload = {
      sub: user.id,
      email: user.email,
      rol: user.rol,
    };

    const token = this.jwtService.sign(payload);

    return {
      statusCode: HttpStatus.OK,
      message: "Login successful",
      data: {
        access_token: token,
        user: {
          id: user.id,
          email: user.email,
          nombre: user.nombre,
          apellido: user.apellido,
          rol: user.rol,
        },
      },
    };
  }
  async register(registerDto: RegisterDto) {
    try {
      const user = await this.userService.createFromRegister(
        registerDto,
        TipoUsuario.CLIENTE
      );
      const payload = {
        sub: user.id,
        email: user.email,
        rol: user.rol,
      };

      const token = this.jwtService.sign(payload);

      return {
        statusCode: HttpStatus.CREATED,
        message: "User registered succesfully",
        data: {
          access_token: token,
          user: {
            id: user.id,
            email: user.email,
            apellido: user.apellido,
            rol: user.rol,
          },
        },
      };
    } catch (e) {
      return {
        statusCode: HttpStatus.CONFLICT,
        message: e.message,
        data: null,
      };
    }
  }

  async registerManager(registerDto: RegisterDto) {
    try {
      const user = await this.userService.createFromRegister(
        registerDto,
        TipoUsuario.GERENTE
      );

      const payload = {
        sub: user.id,
        email: user.email,
        rol: user.rol,
      };

      const token = this.jwtService.sign(payload);

      return {
        statusCode: HttpStatus.CREATED,
        message: "Manager registered successfully",
        data: {
          access_token: token,
          user: {
            id: user.id,
            email: user.email,
            nombre: user.nombre,
            apellido: user.apellido,
            rol: user.rol,
          },
        },
      };
    } catch (e) {
      return {
        statusCode: HttpStatus.CONFLICT,
        message: e.message,
        data: null,
      };
    }
  }
}
