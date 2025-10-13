import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { CreateHotelDto } from "./dto/create-hotel.dto";
import { UpdateHotelDto } from "./dto/update-hotel.dto";
import { InjectRepository } from "@nestjs/typeorm";
import { Hotel } from "./entities/hotel.entity";
import { Repository } from "typeorm";
import { TipoUsuario, Usuario } from "src/user/entities/user.entity";

@Injectable()
export class HotelService {
  constructor(
    @InjectRepository(Hotel)
    private readonly hotelRepository: Repository<Hotel>
  ) {}

  async create(createHotelDto: CreateHotelDto, gerenteId: number) {
    const existingHotel = await this.hotelRepository.findOne({
      where: { gerente_id: gerenteId },
    });
    if (existingHotel) {
      throw new ForbiddenException("Gerente already has a hotel assigned");
    }

    const hotel = this.hotelRepository.create({
      ...createHotelDto,
      gerente_id: gerenteId,
    });

    return this.hotelRepository.save(hotel);
  }

  async update(id: number, updateHotelDto: UpdateHotelDto, user: Usuario) {
    const hotel = await this.hotelRepository.findOne({ where: { id } });
    if (!hotel) throw new NotFoundException("Hotel not found");

    if (user.rol === TipoUsuario.GERENTE && hotel.gerente_id !== user.id) {
      throw new ForbiddenException("You can only update your own hotel");
    }

    Object.assign(hotel, updateHotelDto);
    return this.hotelRepository.save(hotel);
  }
}
