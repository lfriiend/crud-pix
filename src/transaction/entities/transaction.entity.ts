import { 
  Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, 
  UpdateDateColumn, DeleteDateColumn 
} from 'typeorm';
import { Exclude, Expose, Transform } from 'class-transformer';

const formatSensitive = ({ value }: { value: string }) => {
  if (!value || value.length <= 3) return value;
  return `${value.substring(0, 3)}***********`;
};

@Entity('transactions')
export class Transaction {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('decimal', { precision: 10, scale: 2 })
  value: number;

  @Column('decimal', { precision: 10, scale: 2 })
  fee: number;

  @Column('decimal', { precision: 10, scale: 2 })
  totalCharged: number;

  @Column()
  senderName: string;

  // Este é um dado sensível
  @Expose() // Garante que será incluído na serialização
  @Transform(formatSensitive) // Aplica a formatação na saída
  @Column()
  senderDocument: string; // CPF

  // Este é um dado sensível
  @Expose()
  @Transform(formatSensitive)
  @Column()
  senderAccountNumber: string;

  @Column()
  receiverName: string;

  @Column({ nullable: true })
  durationMs: number; // Para salvar o tempo da transação

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  // REQUISITO: Soft Delete
  @DeleteDateColumn()
  @Exclude() // Exclui este campo das respostas por padrão
  deletedAt?: Date;
}