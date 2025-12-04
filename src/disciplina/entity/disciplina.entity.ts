import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Assunto } from 'src/assunto/entity/assunto.entity';

@Entity()
export class Disciplina {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nome: string;

  @OneToMany(() => Assunto, assunto => assunto.disciplina)
  assuntos: Assunto[];
}
