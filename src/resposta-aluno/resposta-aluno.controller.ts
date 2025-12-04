import { Controller, Post, Body } from '@nestjs/common';
import { RespostasService } from './resposta-aluno.service';

@Controller('respostas')
export class RespostasController {
  constructor(private service: RespostasService) {}

  @Post()
  responder(@Body() body) {
    return this.service.responder(body);
  }
}
