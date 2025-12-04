import { IsString, IsInt, IsOptional, IsEnum, ValidateNested, ArrayMinSize } from 'class-validator';
import { Type } from 'class-transformer';
import { AlternativaDto } from 'src/alternativa/dto/alternativa.dto';

export class CreateQuestaoDto {
  @IsString()
  enunciado: string;

  @IsEnum(['objetiva', 'dissertativa'], {
    message: 'tipo deve ser "objetiva" ou "dissertativa"',
  })
  @IsOptional()
  tipo: string = 'objetiva';

  @IsInt()
  assuntoId: number;

  @ValidateNested({ each: true })
  @Type(() => AlternativaDto)
  @ArrayMinSize(1)
  alternativas: AlternativaDto[];
}
