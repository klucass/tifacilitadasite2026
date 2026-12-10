import { getCollection, type CollectionEntry } from 'astro:content';

export type Guia = CollectionEntry<'guias'>;

/** Guias publicados, do mais recente para o mais antigo. O rascunho aparece só
 *  no servidor de desenvolvimento. */
export async function guiasPublicados(): Promise<Guia[]> {
  const todos = await getCollection('guias', ({ data }) => import.meta.env.DEV || !data.rascunho);
  return todos.sort((a, b) => b.data.publicadoEm.valueOf() - a.data.publicadoEm.valueOf());
}

/** Tempo de leitura em minutos, a 200 palavras por minuto. O código, as tags e
 *  os imports do MDX não contam. */
export function minutosDeLeitura(mdx: string): number {
  const texto = mdx
    .replace(/^---[\s\S]*?---/, '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/^import .*$/gm, ' ')
    .replace(/<[^>]+>/g, ' ');
  const palavras = texto.split(/\s+/).filter((p) => /[\p{L}\p{N}]/u.test(p)).length;
  return Math.max(1, Math.round(palavras / 200));
}

const formatoLongo = new Intl.DateTimeFormat('pt-BR', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

export const dataPorExtenso = (data: Date) => formatoLongo.format(data);
