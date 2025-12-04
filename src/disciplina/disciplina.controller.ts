import { Controller, Post, Body, Get } from '@nestjs/common';
import { DisciplinasService } from './disciplina.service';

@Controller('disciplinas')
export class DisciplinasController {
  constructor(private service: DisciplinasService) {}

  @Post()
  create(@Body() body) {
    return this.service.create(body);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }
}
