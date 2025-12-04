import { IsInt, IsOptional, IsString } from 'class-validator';

export class CreateRespostaDto {
  @IsInt()
  alunoId: number;

  @IsInt()
  questaoId: number;

  @IsOptional()
  @IsInt()
  alternativaId?: number;

  @IsOptional()
  @IsString()
  respostaTexto?: string;
}
