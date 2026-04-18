import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';

import Pet from './Pet';
import { Servico } from './Servico';

@Entity('dono')
export class Dono {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  nome!: string;
  @Column()
  contato!: string;

  @OneToMany(() => Pet, (pets) => pets.dono)
  pets?: Pet[];

  @OneToMany(() => Servico, (servicos) => servicos.dono)
  servicos!: Servico[];
}
export default Dono;
