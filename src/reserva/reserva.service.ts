import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { CreateReservaDto } from "./dto/create-reserva.dto";
import { Reserva, EstadoReserva } from "./entities/reserva.entity";
import { Habitacion } from "../habitacion/entities/habitacion.entity";
import { Usuario } from "../user/entities/user.entity";

@Injectable()
export class ReservaService {
  constructor(
    @InjectRepository(Reserva)
    private readonly reservaRepository: Repository<Reserva>,
    @InjectRepository(Habitacion)
    private readonly habitacionRepository: Repository<Habitacion>
  ) {}

  async create(createReservaDto: CreateReservaDto, cliente: Usuario) {
    const {
      habitacion_id,
      fecha_entrada,
      fecha_salida,
      numero_huespedes,
      observaciones,
    } = createReservaDto;

    const fechaEntrada = new Date(fecha_entrada);
    const fechaSalida = new Date(fecha_salida);

    if (fechaEntrada >= fechaSalida) {
      throw new BadRequestException(
        "Check-in date must be before check-out date"
      );
    }

    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);

    if (fechaEntrada < hoy) {
      throw new BadRequestException("Check-in date cannot be in the past");
    }

    const habitacion = await this.habitacionRepository.findOne({
      where: { id: habitacion_id },
      relations: ["tipo_habitacion"],
    });

    if (!habitacion) {
      throw new NotFoundException("Room not found");
    }

    if (habitacion.estado !== "DISPONIBLE") {
      throw new ConflictException("Room is not available");
    }

    if (numero_huespedes > habitacion.tipo_habitacion.capacidad_personas) {
      throw new BadRequestException(
        `Room capacity is ${habitacion.tipo_habitacion.capacidad_personas} guests, but ${numero_huespedes} guests requested`
      );
    }

    const conflictos = await this.reservaRepository
      .createQueryBuilder("reserva")
      .where("reserva.habitacion_id = :habitacion_id", { habitacion_id })
      .andWhere("reserva.estado != :cancelada", {
        cancelada: EstadoReserva.CANCELADA,
      })
      .andWhere(
        "(reserva.fecha_entrada < :fecha_salida AND reserva.fecha_salida > :fecha_entrada)",
        { fecha_entrada, fecha_salida }
      )
      .getCount();

    if (conflictos > 0) {
      throw new ConflictException(
        "The room is already booked for the selected dates. Please choose different dates."
      );
    }

    const noches = Math.ceil(
      (fechaSalida.getTime() - fechaEntrada.getTime()) / (1000 * 60 * 60 * 24)
    );
    const precio_total =
      noches * Number(habitacion.tipo_habitacion.precio_base_noche);

    const reserva = this.reservaRepository.create({
      cliente_id: cliente.id,
      habitacion_id,
      fecha_entrada: fechaEntrada,
      fecha_salida: fechaSalida,
      numero_huespedes,
      precio_total,
      observaciones,
      estado: EstadoReserva.PENDIENTE,
    });

    return this.reservaRepository.save(reserva);
  }

  async update(id: number) {
    const reserva = await this.findOne(id);

    if (reserva.estado !== EstadoReserva.PENDIENTE) {
      throw new ConflictException("Only pending reservations can be updated");
    }

    Object.assign(reserva, { estado: EstadoReserva.COMPLETADA });
    return this.reservaRepository.save(reserva);
  }

  async findOne(id: number) {
    const reserva = await this.reservaRepository.findOne({
      where: { id },
      relations: [
        "cliente",
        "habitacion",
        "habitacion.tipo_habitacion",
        "habitacion.tipo_habitacion.hotel",
      ],
    });

    if (!reserva) {
      throw new NotFoundException("Reservation not found");
    }

    return reserva;
  }

  async findAll() {
    return this.reservaRepository.find({
      relations: [
        "cliente",
        "habitacion",
        "habitacion.tipo_habitacion",
        "habitacion.tipo_habitacion.hotel",
      ],
    });
  }

  async findByCliente(clienteId: number) {
    return this.reservaRepository.find({
      where: { cliente_id: clienteId },
      relations: [
        "habitacion",
        "habitacion.tipo_habitacion",
        "habitacion.tipo_habitacion.hotel",
      ],
      order: { fecha_reserva: "DESC" },
    });
  }
}
