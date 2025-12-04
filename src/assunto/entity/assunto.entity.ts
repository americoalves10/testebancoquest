import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from 'typeorm';
import { Disciplina } from 'src/disciplina/entity/disciplina.entity';
import { Questao } from 'src/questao/entity/questao.entity';

@Entity()
export class Assunto {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nome: string;

  @ManyToOne(() => Disciplina, disciplina => disciplina.assuntos)
  disciplina: Disciplina;

  @OneToMany(() => Questao, questao => questao.assunto)
  questoes: Questao[];
}
