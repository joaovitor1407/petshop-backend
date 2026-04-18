import {
  Agendamento,
  StatusAgenda,
} from '../../../domain/entities/Agendamento';
import Pet from '../../../domain/entities/Pet';
import { Servico } from '../../../domain/entities/Servico';
import { AppDataSource } from '../../config/database';

type createAgendamentoInput = {
  data: string;
  hora: string;
  pet: Pet;
  servico: Servico;
  valor_cobrado: number;
};

const createAgendamento = async (input: createAgendamentoInput) => {
  const AgendamentoRepository = AppDataSource.getRepository(Agendamento);
  const agendamento = AgendamentoRepository.create({
    ...input,
    observacao: 'qualquer coisa',
    status: StatusAgenda.PENDENTE,
  });

  return AgendamentoRepository.save(agendamento);
};
export default createAgendamento;
