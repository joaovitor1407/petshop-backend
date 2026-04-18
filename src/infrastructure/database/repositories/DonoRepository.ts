import Dono from '../../../domain/entities/Dono';
import { AppDataSource } from '../../config/database';

type createDonoInput = {
  nome: string;
  contato: string;
};

export const DonoRepository = {
  async createDono(input: createDonoInput) {
    const RepositorioDono = AppDataSource.getRepository(Dono);
    const dono = RepositorioDono.create(input);
    return await RepositorioDono.save(dono);
  },

  async findById(id: string) {
    const RepositorioDono = AppDataSource.getRepository(Dono);
    return await RepositorioDono.findOneBy({ id });
  },

  async deleteDono(id: string) {
    const RepositorioDono = AppDataSource.getRepository(Dono);
    return await RepositorioDono.delete(id);
  },
};
