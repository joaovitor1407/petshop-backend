import Pet from '../../../domain/entities/Pet';
import { AppDataSource } from '../../config/database';

type createPetinput = {
  nome: string;
  raca: string;
  cor: string;
  donoId: string;
};

export const PetRepository = {
  async createPet(input: createPetinput) {
    const repositorioPet = AppDataSource.getRepository(Pet);
    const pet = repositorioPet.create({
      ...input,
      dono: { id: input.donoId },
    });
    return await repositorioPet.save(pet);
  },

  async findById(id: string) {
    const repositorioPet = AppDataSource.getRepository(Pet);
    return await repositorioPet.findOneBy({ id });
  },

  async findByDono(donoId: string) {
    const repositorioPet = AppDataSource.getRepository(Pet);
    return await repositorioPet.find({ where: { dono: { id: donoId } } });
  },

  async deletePet(id: string) {
    const repositorioPet = AppDataSource.getRepository(Pet);
    return await repositorioPet.delete(id);
  },
};
