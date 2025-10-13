import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { PassportStrategy } from "@nestjs/passport";
import { ExtractJwt, Strategy } from "passport-jwt";
import { Usuario } from "../user/entities/user.entity";
import { Repository } from "typeorm";
import { InjectRepository } from "@nestjs/typeorm";

export interface JwtPayload {
  sub: number;
  email: string;
  rol: string;
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    private readonly config: ConfigService,
    @InjectRepository(Usuario)
    private readonly usuarioRepository: Repository<Usuario>
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: config.get<string>("JWT_SECRET") ?? "default_jwt_secret",
    });
  }

  async validate(payload: JwtPayload) {
    const user = await this.usuarioRepository.findOne({
      where: { id: payload.sub },
      relations: ["hotel", "hotel.tipo_habitaciones"],
    });

    if (!user) {
      throw new Error("User not found");
    }

    const userPayload = {
      id: user.id,
      email: user.email,
      rol: user.rol,
      hotel: user.hotel,
    };

    return userPayload;
  }
}
