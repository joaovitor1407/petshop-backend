import { Router } from 'express';
import criarAgendamentoController from '../controllers/criarAgendamentoController';
import {
  createDonoController,
  getDonoController,
} from '../controllers/DonoController';
import { createPetController } from '../controllers/PetController';

const router = Router();

router.post('/criarAgendamento', criarAgendamentoController);

router.post('/dono', createDonoController);

router.get('/dono/:id', getDonoController);

router.post('/pet', createPetController);

export default router;
