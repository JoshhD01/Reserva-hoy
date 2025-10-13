import {
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { TipoUsuario, Usuario } from "./entities/user.entity";
import { Repository } from "typeorm";
import { RegisterDto } from "src/auth/dto/register.dto";
import * as bcrypt from "bcryptjs";

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(Usuario)
    private readonly usuarioRepository: Repository<Usuario>
  ) {}

  async createFromRegister(
    registerDto: RegisterDto,
    role: TipoUsuario = TipoUsuario.CLIENTE
  ): Promise<Usuario> {
    const existingUser = await this.usuarioRepository.findOne({
      where: { email: registerDto.email },
    });
    if (existingUser) throw new ConflictException("Email already registered");

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(registerDto.password, salt);

    const newUser = this.usuarioRepository.create({
      email: registerDto.email,
      password: hashedPassword,
      nombre: registerDto.name,
      apellido: registerDto.lastName,
      rol: role,
    });

    return this.usuarioRepository.save(newUser);
  }

  async findByEmail(email: string): Promise<Usuario | null> {
    return this.usuarioRepository.findOne({ where: { email } });
  }

  async findById(id: number): Promise<Usuario> {
    const user = await this.usuarioRepository.findOne({ where: { id } });
    if (!user) throw new NotFoundException("User not found");
    return user;
  }

  async findAll() {
    return this.usuarioRepository.find();
  }

  async validatePassword(
    email: string,
    password: string
  ): Promise<Usuario | null> {
    const user = await this.findByEmail(email);
    if (!user) return null;
    const isPasswordOk = await bcrypt.compare(password, user.password);
    return isPasswordOk ? user : null;
  }
}
