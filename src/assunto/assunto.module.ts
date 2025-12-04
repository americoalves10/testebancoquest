import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Assunto } from './entity/assunto.entity';
import { AssuntosController } from './assunto.controller';
import { AssuntosService } from './assunto.service';

@Module({
  imports: [TypeOrmModule.forFeature([Assunto])],
  controllers: [AssuntosController],
  providers: [AssuntosService],
})
export class AssuntosModule {}
