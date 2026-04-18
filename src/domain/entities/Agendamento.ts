import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import Pet from './Pet';
import { Servico } from './Servico';

export enum StatusAgenda {
  PENDENTE = 'Pendente',
  CONCLUIDO = 'Concluído',
  CANCELADO = 'Cancelado',
}

@Entity('agendamentos')
export class Agendamento {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'date' })
  data!: string;

  @Column({ type: 'time' })
  hora!: string;

  @Column()
  observacao?: string;

  @Column({ type: 'enum', enum: StatusAgenda, default: StatusAgenda.PENDENTE })
  status!: StatusAgenda;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  valor_cobrado!: number;

  @Column({ name: 'pet_id' })
  petId!: string;

  @ManyToOne(() => Pet, (pet) => pet.agendamentos)
  @JoinColumn({ name: 'pet_id' })
  pet!: Pet;

  @Column({ name: 'servico_id' })
  servicoId!: string;

  @ManyToOne(() => Servico, (servico) => servico.agendamentos)
  @JoinColumn({ name: 'servico_id' })
  servico!: Servico;
}
