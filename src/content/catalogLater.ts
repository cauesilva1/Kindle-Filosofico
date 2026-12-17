/**
 * Catálogo para depois. NÃO é usado por nenhuma tela ainda.
 * Só IDs e títulos curtos, sem texto longo.
 */

export type LaterSeed = {
  id: string
  title: string
  tier: 1 | 2 // 1 = ideias importantes 1, 2 = ideias importantes 2
}

export type LaterExperiment = {
  id: string
  title: string
  askedBy?: string // quem formulou, se for claro
}

export const CATALOG_LATER = {
  /** Ideias importantes: sementes para virarem trecho ou conceito. */
  seeds: [
    // Nível 1
    { id: 'cogito', title: 'Penso, logo existo', tier: 1 },
    { id: 'contrato-social', title: 'Contrato social', tier: 1 },
    { id: 'imperativo-categorico', title: 'Imperativo categórico', tier: 1 },
    { id: 'utilidade', title: 'Princípio da utilidade', tier: 1 },
    { id: 'existencia-essencia', title: 'A existência precede a essência', tier: 1 },
    { id: 'vontade-de-poder', title: 'Vontade de poder', tier: 1 },
    { id: 'limites-da-razao', title: 'Limites da razão (crítica kantiana)', tier: 1 },
    // Nível 2
    { id: 'alienacao', title: 'Alienação do trabalho', tier: 2 },
    { id: 'banalidade-do-mal', title: 'Banalidade do mal', tier: 2 },
    { id: 'panoptico', title: 'Panóptico e vigilância', tier: 2 },
    { id: 'jogos-de-linguagem', title: 'Jogos de linguagem', tier: 2 },
    { id: 'segundo-sexo', title: 'Não se nasce mulher: torna-se', tier: 2 },
    { id: 'absurdo', title: 'O absurdo e a revolta', tier: 2 },
    { id: 'industria-cultural', title: 'Indústria cultural', tier: 2 },
  ] satisfies LaterSeed[],

  /** Ideias insanas: experimentos mentais para provocar discussão. */
  thoughtExperiments: [
    { id: 'anel-de-giges', title: 'O anel de Giges', askedBy: 'Platão' },
    { id: 'genio-maligno', title: 'O gênio maligno', askedBy: 'Descartes' },
    { id: 'cerebro-em-cuba', title: 'Cérebro em uma cuba', askedBy: 'Putnam' },
    { id: 'navio-de-teseu', title: 'O navio de Teseu' },
    { id: 'dilema-do-bonde', title: 'O dilema do bonde', askedBy: 'Foot' },
    { id: 'violinista', title: 'O violinista', askedBy: 'Thomson' },
    { id: 'quarto-chines', title: 'O quarto chinês', askedBy: 'Searle' },
    { id: 'zumbi-filosofico', title: 'O zumbi filosófico' },
    { id: 'veu-da-ignorancia', title: 'O véu da ignorância', askedBy: 'Rawls' },
    { id: 'maquina-de-experiencias', title: 'A máquina de experiências', askedBy: 'Nozick' },
    { id: 'eterno-retorno', title: 'O eterno retorno', askedBy: 'Nietzsche' },
    { id: 'quarto-da-mary', title: 'O quarto de Mary', askedBy: 'Jackson' },
  ] satisfies LaterExperiment[],
}
