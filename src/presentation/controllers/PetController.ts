import { Request, Response } from 'express';
import { PetRepository } from '../../infrastructure/database/repositories/PetRepository';

export async function createPetController(req: Request, res: Response) {
  try {
    const { nome, raca, cor, donoId } = req.body;

    if (!nome || !raca || !cor || !donoId) {
      return res.status(400).json({ erro: 'Dados do Pet incompletos' });
    }

    const novoPet = await PetRepository.createPet({ nome, raca, cor, donoId });

    return res.status(201).json(novoPet);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ erro: 'Erro interno ao criar Pet' });
  }
}
export async function listByDono(req: Request, res: Response) {
  try {
    const { donoId } = req.params;

    const pets = await PetRepository.findByDono(donoId);

    return res.status(200).json(pets);
  } catch (error) {
    return res.status(500).json({ erro: 'Erro ao buscar pets' });
  }
}
