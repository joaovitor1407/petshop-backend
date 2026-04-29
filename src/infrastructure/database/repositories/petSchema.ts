import { z } from 'zod';

export const createPetSchema = z.object({
  // O .min(1, ...) já serve como "obrigatório" e define a mensagem
  nome: z
    .string()
    .min(1, 'Nome é obrigatório')
    .min(2, 'Nome deve ter no mínimo 2 caracteres'),

  raca: z.string().min(1, 'Raça é obrigatória'),

  cor: z.string().optional(),

  // No .uuid() você também pode passar a mensagem direto
  donoId: z.string().uuid('ID do Dono deve ser um UUID válido'),
});

export type CreateInput = z.infer<typeof createPetSchema>;
