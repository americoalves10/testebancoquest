import { Controller, Post, Get, Body, Param } from '@nestjs/common';
import { QuestoesService } from './questao.service';

@Controller('questoes')
export class QuestoesController {
  constructor(private service: QuestoesService) {}

  @Post()
  create(@Body() body) {
    return this.service.create(body);
  }

  @Get('/disciplina/:id')
  getByDisciplina(@Param('id') id: string) {
    return this.service.findByDisciplina(Number(id));
  }
}
