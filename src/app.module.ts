import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AppController } from './app.controller';
import { AppService } from './app.service';

import { Disciplina } from './disciplina/entity/disciplina.entity';
import { Assunto } from './assunto/entity/assunto.entity';
import { Questao } from './questao/entity/questao.entity';
import { Alternativa } from './alternativa/entity/alternativa.entity';
import { RespostaAluno } from './resposta-aluno/entity/resposta-aluno.entity';

import { DisciplinasModule } from './disciplina/disciplina.module';
import { AssuntosModule } from './assunto/assunto.module';
import { QuestoesModule } from './questao/questao.module';
import { AlternativaModule } from './alternativa/alternativa.module';
import { RespostasModule } from './resposta-aluno/resposta-aluno.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: 'root',
      database: 'bancoquest',
      entities: [Disciplina, Assunto, Questao, Alternativa, RespostaAluno],
      synchronize: true,
    }),

    DisciplinasModule,
    AssuntosModule,
    QuestoesModule,
    AlternativaModule,
    RespostasModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
