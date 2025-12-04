import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Questao } from './entity/questao.entity';
import { Alternativa } from 'src/alternativa/entity/alternativa.entity';
import { QuestoesController } from './questao.controller';
import { QuestoesService } from './questao.service';

@Module({
  imports: [TypeOrmModule.forFeature([Questao, Alternativa])],
  controllers: [QuestoesController],
  providers: [QuestoesService],
})
export class QuestoesModule {}
