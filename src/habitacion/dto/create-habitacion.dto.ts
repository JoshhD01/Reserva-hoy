import {
  IsNotEmpty,
  IsString,
  IsNumber,
  IsEnum,
  IsOptional,
} from "class-validator";
import { EstadoHabitacion } from "../entities/habitacion.entity";

export class CreateHabitacionDto {
  @IsNotEmpty()
  @IsNumber()
  tipo_habitacion_id: number;

  @IsNotEmpty()
  @IsString()
  numero_habitacion: string;

  @IsOptional()
  @IsNumber()
  piso?: number;

  @IsOptional()
  @IsEnum(EstadoHabitacion)
  estado?: EstadoHabitacion;

  @IsOptional()
  @IsString()
  observaciones?: string;
}
