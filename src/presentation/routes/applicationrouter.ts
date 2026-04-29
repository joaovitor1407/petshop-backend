import { Router } from 'express';
import criarAgendamentoController from '../controllers/criarAgendamentoController';
import {
  createDonoController,
  getDonoController,
} from '../controllers/DonoController';
import { createPetController } from '../controllers/PetController';
import { validate } from '../middleware/validateResource';
import { createPetSchema } from '../../infrastructure/database/repositories/petSchema';
import { createDonoSchema } from '../../infrastructure/database/repositories/donoSchema';
const router = Router();

router.post('/criarAgendamento', criarAgendamentoController);

router.get('/dono/:id', getDonoController);

router.post('/pet', validate(createPetSchema), createPetController);

router.post('/dono', validate(createDonoSchema), createDonoController);
export default router;
