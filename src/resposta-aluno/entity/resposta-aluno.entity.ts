import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class RespostaAluno {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  alunoId: number;

  @Column()
  questaoId: number;

  @Column({ nullable: true })
  alternativaId: number;

  @Column('text', { nullable: true })
  respostaTexto: string;

  @Column({ nullable: true })
  correta: boolean;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  dataResposta: Date;
}
