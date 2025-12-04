import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RespostaAluno } from './entity/resposta-aluno.entity';
import { Alternativa } from 'src/alternativa/entity/alternativa.entity';
import { RespostasController } from './resposta-aluno.controller';
import { RespostasService } from './resposta-aluno.service';

@Module({
  imports: [TypeOrmModule.forFeature([RespostaAluno, Alternativa])],
  controllers: [RespostasController],
  providers: [RespostasService],
})
export class RespostasModule {}
