import { AppDataSource } from '../../config/database';
import { Servico } from '../../../domain/entities/Servico';

const findOneServiceById = async (id: string) => {
  const serviceRepository = AppDataSource.getRepository(Servico);

  return serviceRepository.findOneBy({ id });
};

export default findOneServiceById;
