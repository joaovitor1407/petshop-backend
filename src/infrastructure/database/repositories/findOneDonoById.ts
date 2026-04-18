import { AppDataSource } from '../../config/database';
import Dono from '../../../domain/entities/Dono';

const findOneDonoById = async (id: string) => {
  const donoRepository = AppDataSource.getRepository(Dono);

  return donoRepository.findOneBy({ id });
};
export default findOneDonoById;
