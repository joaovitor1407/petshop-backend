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
import { nullable } from 'zod';

@Entity('pets')
export class Pet {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  nome!: string;

  @Column()
  raca!: string;

  @Column({ name: 'dono_id' })
  dono_id?: string;

  @Column({ nullable: true })
  cor!: string;

  @ManyToOne(() => Dono, (dono) => dono.pets)
  @JoinColumn({ name: 'dono_id' })
  dono?: Dono;
  agendamentos: any;

  @OneToMany(() => Agendamento, (agendamento) => agendamento.pet)
  agendamento!: Agendamento[];
}
export default Pet;
