import { z } from 'zod';

export const createDonoSchema = z.object({
  nome: z
    .string()
    .min(1, 'O nome é obrigatório')
    .min(3, 'O nome deve conter pélomenos 3 caracteres'),

  contato: z.string().email('Formato de e-mail inválido'),
});

export type createDonoInput = z.infer<typeof createDonoSchema>;
