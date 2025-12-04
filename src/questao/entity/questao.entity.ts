import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from 'typeorm';
import { Assunto } from 'src/assunto/entity/assunto.entity';
import { Alternativa } from 'src/alternativa/entity/alternativa.entity';

@Entity()
export class Questao {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('text')
  enunciado: string;

  @Column({ default: 'objetiva' })
  tipo: string;

  @ManyToOne(() => Assunto, assunto => assunto.questoes)
  assunto: Assunto;

  @OneToMany(() => Alternativa, alternativa => alternativa.questao, { cascade: true })
  alternativas: Alternativa[];
}
