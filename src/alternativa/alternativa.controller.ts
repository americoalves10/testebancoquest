import { Controller } from '@nestjs/common';
import { AlternativaService } from './alternativa.service';

@Controller('alternativa')
export class AlternativaController {
  constructor(private readonly alternativaService: AlternativaService) {}
}
