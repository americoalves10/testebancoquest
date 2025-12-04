import { Controller, Post, Get, Body, Param } from '@nestjs/common';
import { AssuntosService } from './assunto.service';

@Controller('assuntos')
export class AssuntosController {
  constructor(private service: AssuntosService) {}

  @Post()
  create(@Body() body) {
    return this.service.create(body);
  }

  @Get('/disciplina/:id')
  getByDisciplina(@Param('id') id: string) {
    return this.service.findByDisciplina(Number(id));
  }
}
