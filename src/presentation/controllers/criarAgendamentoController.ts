// 1. IMPORTAÇÕES: Trazendo as ferramentas e as funções de banco de dados
import { Request, Response } from 'express';
import findOneServiceById from '../../infrastructure/database/repositories/findOneServiceById';
import createAgendamento from '../../infrastructure/database/repositories/createAgendamento';

// 2. A FUNÇÃO: "async" porque lidar com banco de dados demora, então o código precisa esperar.
async function criarAgendamentoController(req: Request, res: Response) {
  // 3. EXTRAÇÃO: Pegando o que o usuário enviou no corpo (body) da requisição.
  const { servicoId } = req.body;

  // 4. VALIDAÇÃO: Antes de salvar, ele checa se o serviço realmente existe.
  const servico = await findOneServiceById(servicoId);

  if (!servico) {
    // Se não existir, ele para aqui e avisa o erro (404).
    return res.status(404).json({ erro: 'Serviço não existe' });
  }

  // 5. AÇÃO: Se passou na validação, ele finalmente manda criar o agendamento.
  const novoAgendamento = await createAgendamento(req.body);

  // 6. SUCESSO: Retorna o que foi criado com status 201 (Criado com sucesso).
  return res.status(201).json(novoAgendamento);
}

export default criarAgendamentoController;
