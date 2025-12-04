import { IsString, IsBoolean } from 'class-validator';

export class AlternativaDto {
  @IsString()
  texto: string;

  @IsBoolean()
  correta: boolean;
}
