import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/* Guias de aprofundamento: artigos longos, um .mdx por guia.
   O nome do arquivo é o slug, e a URL sai como /guias/<slug>/. */
const guias = defineCollection({
  loader: glob({ pattern: '*.mdx', base: './src/content/guias' }),
  schema: z.object({
    titulo: z.string(),
    // Nome curto, usado no rodapé do site e no índice de guias.
    tituloCurto: z.string().optional(),
    subtitulo: z.string(),
    // Vai para a meta description e para o cartão de compartilhamento.
    descricao: z.string(),
    publicadoEm: z.coerce.date(),
    atualizadoEm: z.coerce.date().optional(),
    // Rascunho não entra no build de produção, nem no rodapé.
    rascunho: z.boolean().default(false),
  }),
});

export const collections = { guias };
