import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Questao } from './entity/questao.entity';
import { Alternativa } from 'src/alternativa/entity/alternativa.entity';

@Injectable()
export class QuestoesService {
  constructor(
    @InjectRepository(Questao)
    private repo: Repository<Questao>,

    @InjectRepository(Alternativa)
    private altRepo: Repository<Alternativa>,
  ) {}

  async create(data) {
    const questao = this.repo.create({
      enunciado: data.enunciado,
      tipo: data.tipo,
      assunto: { id: data.assuntoId },
    });

    const saved = await this.repo.save(questao);

    if (data.alternativas) {
      for (const alt of data.alternativas) {
        await this.altRepo.save({
          texto: alt.texto,
          correta: alt.correta,
          questao: saved,
        });
      }
    }

    return this.repo.findOne({
      where: { id: saved.id },
      relations: ['alternativas'],
    });
  }

  findByDisciplina(disciplinaId: number) {
    return this.repo.find({
      where: { assunto: { disciplina: { id: disciplinaId } } },
      relations: ['alternativas', 'assunto'],
    });
  }
}
