import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Assunto } from './entity/assunto.entity';

@Injectable()
export class AssuntosService {
  constructor(
    @InjectRepository(Assunto)
    private repo: Repository<Assunto>,
  ) {}

  create(data) {
    return this.repo.save(data);
  }

  findByDisciplina(disciplinaId: number) {
    return this.repo.find({
      where: { disciplina: { id: disciplinaId } },
      relations: ['disciplina'],
    });
  }
}
