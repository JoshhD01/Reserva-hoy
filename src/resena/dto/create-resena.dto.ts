import {
  IsNotEmpty,
  IsNumber,
  IsString,
  IsOptional,
  Min,
  Max,
  MaxLength,
} from "class-validator";

export class CreateResenaDto {
  @IsNotEmpty()
  @IsNumber()
  hotel_id: number;

  @IsOptional()
  @IsNumber()
  reserva_id?: number;

  @IsNotEmpty()
  @IsNumber()
  @Min(1)
  @Max(5)
  calificacion: number;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  titulo?: string;

  @IsOptional()
  @IsString()
  comentario?: string;
}
