import { IsString, MinLength, IsInt } from 'class-validator';

export class CreateAssuntoDto {
  @IsString()
  @MinLength(2)
  nome: string;

  @IsInt()
  disciplinaId: number;
}
