import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Disciplina } from './entity/disciplina.entity';

@Injectable()
export class DisciplinasService {
  constructor(
    @InjectRepository(Disciplina)
    private repo: Repository<Disciplina>,
  ) {}

  create(data: any) {
    return this.repo.save(data);
  }

  findAll() {
    return this.repo.find();
  }
}
