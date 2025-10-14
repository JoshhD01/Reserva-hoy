import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  ConflictException,
  BadRequestException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { CreateResenaDto } from "./dto/create-resena.dto";
import { Resena } from "./entities/resena.entity";
import { Usuario } from "../user/entities/user.entity";
import { Hotel } from "../hotel/entities/hotel.entity";
import { Reserva, EstadoReserva } from "../reserva/entities/reserva.entity";

@Injectable()
export class ResenaService {
  constructor(
    @InjectRepository(Resena)
    private readonly resenaRepository: Repository<Resena>,
    @InjectRepository(Hotel)
    private readonly hotelRepository: Repository<Hotel>,
    @InjectRepository(Reserva)
    private readonly reservaRepository: Repository<Reserva>
  ) {}

  async create(createResenaDto: CreateResenaDto, cliente: Usuario) {
    const { hotel_id, reserva_id, calificacion, titulo, comentario } =
      createResenaDto;

    const hotel = await this.hotelRepository.findOne({
      where: { id: hotel_id },
    });

    if (!hotel) {
      throw new NotFoundException("Hotel not found");
    }

    const resenaExistente = await this.resenaRepository.findOne({
      where: {
        hotel_id,
        cliente_id: cliente.id,
      },
    });

    if (resenaExistente) {
      throw new ConflictException("You have already reviewed this hotel");
    }

    let reservaCompletada;

    if (reserva_id) {
      reservaCompletada = await this.reservaRepository.findOne({
        where: {
          id: reserva_id,
          cliente_id: cliente.id,
        },
        relations: [
          "habitacion",
          "habitacion.tipo_habitacion",
          "habitacion.tipo_habitacion.hotel",
        ],
      });

      if (!reservaCompletada) {
        throw new NotFoundException(
          "Reservation not found or does not belong to you"
        );
      }

      if (reservaCompletada.habitacion.tipo_habitacion.hotel.id !== hotel_id) {
        throw new BadRequestException("The reservation is not for this hotel");
      }
    } else {
      reservaCompletada = await this.reservaRepository
        .createQueryBuilder("reserva")
        .leftJoinAndSelect("reserva.habitacion", "habitacion")
        .leftJoinAndSelect("habitacion.tipo_habitacion", "tipo_habitacion")
        .leftJoinAndSelect("tipo_habitacion.hotel", "hotel")
        .where("reserva.cliente_id = :clienteId", { clienteId: cliente.id })
        .andWhere("hotel.id = :hotelId", { hotelId: hotel_id })
        .andWhere("reserva.estado = :estado", {
          estado: EstadoReserva.COMPLETADA,
        })
        .andWhere("reserva.fecha_salida < :fechaActual", {
          fechaActual: new Date(),
        })
        .getOne();
    }

    if (!reservaCompletada) {
      throw new ForbiddenException(
        "You can only review hotels where you have completed a stay"
      );
    }

    if (reservaCompletada.estado !== EstadoReserva.COMPLETADA) {
      throw new ForbiddenException("You can only review completed stays");
    }

    const fechaActual = new Date();
    if (new Date(reservaCompletada.fecha_salida) >= fechaActual) {
      throw new ForbiddenException(
        "You can only review after your stay has ended"
      );
    }

    const resenaDeReserva = await this.resenaRepository.findOne({
      where: { reserva_id: reservaCompletada.id },
    });

    if (resenaDeReserva) {
      throw new ConflictException("This reservation already has a review");
    }

    const resena = this.resenaRepository.create({
      hotel_id,
      cliente_id: cliente.id,
      reserva_id: reservaCompletada.id,
      calificacion,
      titulo,
      comentario,
      verificada: true,
    });

    return this.resenaRepository.save(resena);
  }

  async findAll() {
    return this.resenaRepository.find({
      relations: ["hotel", "cliente", "reserva"],
      order: { fecha_resena: "DESC" },
    });
  }

  async findByHotel(hotelId: number) {
    return this.resenaRepository.find({
      where: { hotel_id: hotelId },
      relations: ["cliente"],
      order: { fecha_resena: "DESC" },
    });
  }

  async findByCliente(clienteId: number) {
    return this.resenaRepository.find({
      where: { cliente_id: clienteId },
      relations: ["hotel", "reserva"],
      order: { fecha_resena: "DESC" },
    });
  }
}
