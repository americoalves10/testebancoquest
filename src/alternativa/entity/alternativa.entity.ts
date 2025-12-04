import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Questao } from 'src/questao/entity/questao.entity';

@Entity()
export class Alternativa {
  @PrimaryGeneratedColumn()
  id: number;


  @Column('text')
  texto: string;

  @Column({ default: false })
  correta: boolean;

  @ManyToOne(() => Questao, questao => questao.alternativas)
  questao: Questao;
}
