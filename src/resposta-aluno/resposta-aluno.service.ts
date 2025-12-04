import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RespostaAluno } from './entity/resposta-aluno.entity';
import { Alternativa } from 'src/alternativa/entity/alternativa.entity';

@Injectable()
export class RespostasService {
  constructor(
    @InjectRepository(RespostaAluno)
    private repo: Repository<RespostaAluno>,

    @InjectRepository(Alternativa)
    private altRepo: Repository<Alternativa>,
  ) {}

  async responder(data) {
    let correta = false;

    if (data.alternativaId) {
      const alt = await this.altRepo.findOne({ where: { id: data.alternativaId } });
      correta = alt?.correta ?? false;
    }

    return this.repo.save({
      ...data,
      correta,
    });
  }
}
