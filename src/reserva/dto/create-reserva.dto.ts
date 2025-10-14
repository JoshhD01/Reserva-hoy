import {
  IsNotEmpty,
  IsNumber,
  IsDateString,
  IsOptional,
  IsString,
  Min,
  IsInt,
} from "class-validator";

export class CreateReservaDto {
  @IsNotEmpty()
  @IsNumber()
  habitacion_id: number;

  @IsNotEmpty()
  @IsDateString()
  fecha_entrada: string;

  @IsNotEmpty()
  @IsDateString()
  fecha_salida: string;

  @IsNotEmpty()
  @IsInt()
  @Min(1)
  numero_huespedes: number;

  @IsOptional()
  @IsString()
  observaciones?: string;
}
