/* Os blocos que todo guia pode usar sem importar. O diagrama feito sob medida
   para um guia só fica em src/components/guia/<slug>/ e é importado no MDX. */
import Conceito from './Conceito.astro';
import VidaReal from './VidaReal.astro';
import Cuidado from './Cuidado.astro';
import ParaGuardar from './ParaGuardar.astro';
import Comparativo from './Comparativo.astro';
import Lado from './Lado.astro';
import Caixas from './Caixas.astro';
import Caixa from './Caixa.astro';
import Fluxo from './Fluxo.astro';
import Etapa from './Etapa.astro';
import Figura from './Figura.astro';

export const componentes = {
  Conceito,
  VidaReal,
  Cuidado,
  ParaGuardar,
  Comparativo,
  Lado,
  Caixas,
  Caixa,
  Fluxo,
  Etapa,
  Figura,
};
