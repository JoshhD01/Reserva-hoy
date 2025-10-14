import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Habitacion } from "./entities/habitacion.entity";
import { CreateHabitacionDto } from "./dto/create-habitacion.dto";
import { UpdateHabitacionDto } from "./dto/update-habitacion.dto";
import { Usuario, TipoUsuario } from "../user/entities/user.entity";
import { TipoHabitacion } from "./entities/tipo-habitacion.entity";

@Injectable()
export class HabitacionService {
  constructor(
    @InjectRepository(Habitacion)
    private readonly habitacionRepository: Repository<Habitacion>,
    @InjectRepository(TipoHabitacion)
    private readonly tipoHabitacionRepository: Repository<TipoHabitacion>
  ) {}

  async create(createHabitacionDto: CreateHabitacionDto, user: Usuario) {
    if (user.rol === TipoUsuario.GERENTE) {
      const hotelId = user.hotel?.id;
      if (!hotelId) {
        throw new ForbiddenException("You do not manage a hotel");
      }

      const tipoHabitacion = await this.tipoHabitacionRepository.findOne({
        where: {
          id: createHabitacionDto.tipo_habitacion_id,
          hotel_id: hotelId,
        },
        relations: ["hotel"],
      });

      if (!tipoHabitacion) {
        throw new ForbiddenException(
          "The room type does not belong to your hotel"
        );
      }
    }

    const habitacion = this.habitacionRepository.create(createHabitacionDto);
    return this.habitacionRepository.save(habitacion);
  }

  async update(
    id: number,
    updateHabitacionDto: UpdateHabitacionDto,
    user: Usuario
  ) {
    const habitacion = await this.habitacionRepository.findOne({
      where: { id },
      relations: ["tipo_habitacion", "tipo_habitacion.hotel"],
    });

    if (!habitacion) {
      throw new NotFoundException("Room not found");
    }

    if (
      user.rol === TipoUsuario.GERENTE &&
      habitacion.tipo_habitacion?.hotel?.id !== user.hotel?.id
    ) {
      throw new ForbiddenException("You can only update rooms in your hotel");
    }

    Object.assign(habitacion, updateHabitacionDto);
    return this.habitacionRepository.save(habitacion);
  }

  async remove(id: number, user: Usuario): Promise<void> {
    const habitacion = await this.habitacionRepository.findOne({
      where: { id },
      relations: ["tipo_habitacion", "tipo_habitacion.hotel"],
    });

    if (!habitacion) {
      throw new NotFoundException("Room not found");
    }

    if (
      user.rol === TipoUsuario.GERENTE &&
      habitacion.tipo_habitacion?.hotel?.id !== user.hotel?.id
    ) {
      throw new ForbiddenException("You can only delete rooms in your hotel");
    }

    await this.habitacionRepository.remove(habitacion);
  }
}
