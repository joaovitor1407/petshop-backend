import { Request, Response } from 'express';
import findOneDonoById from '../../infrastructure/database/repositories/findOneDonoById';
import { DonoRepository } from '../../infrastructure/database/repositories/DonoRepository';

export async function createDonoController(req: Request, res: Response) {
  try {
    const { nome, contato } = req.body;

    if (!nome || !contato) {
      return res.status(400).json({ erro: 'Nome e contato são obrigatórios' });
    }

    const novoDono = await DonoRepository.createDono({ nome, contato });

    return res.status(201).json(novoDono);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ erro: 'Erro interno ao criar dono' });
  }
}

export async function getDonoController(req: Request, res: Response) {
  try {
    const { donoId } = req.params;

    const dono = await findOneDonoById(donoId);

    if (!dono) {
      res.status(404).json({ erro: 'Dono não encontrado' });
    }

    return res.status(200).json(dono);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ erro: 'Erro ao buscar dono' });
  }
}

export async function deleteDonoController(req: Request, res: Response) {
  try {
    const { id } = req.params;
    await DonoRepository.deleteDono(id);
    return res.status(200).json({ mensagem: 'Dono removido com sucesso' });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ erro: 'Erro ao deletar dono' });
  }
}
