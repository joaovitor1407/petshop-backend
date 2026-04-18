import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import Dono from './Dono';
import { Agendamento } from './Agendamento';

enum ServicoType {
  BANHO = 'BANHO',
  TOSA = 'TOSA',
  CONSULTA = 'CONSULTA',
}

@Entity('servicos')
export class Servico {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'enum', enum: ServicoType })
  tipo!: ServicoType; // Ex: Banho, Tosa

  @Column()
  preco!: number;

  @Column({ name: 'dono_id' })
  dono_id?: string;

  @ManyToOne(() => Dono, (dono) => dono.servicos)
  @JoinColumn({ name: 'dono_id' })
  dono?: Dono;
  agendamentos: any;

  @OneToMany(() => Agendamento, (agendamento) => agendamento.servico)
  agendamento!: Agendamento[];
}
