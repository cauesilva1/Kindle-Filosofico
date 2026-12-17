/** Marcos do Mapa: autores + filósofas. Ordem de exibição por ano. */

export type MapMarker = {
  id: string
  name: string
  kind: 'author' | 'philosopher'
  blurb: string
  schoolId?: string
  workId?: string
  yearLabel: string
  /** Ano aproximado para ordenar (negativo = a.C.) */
  yearApprox: number
  /** Destaque visual (não muda a ordem) */
  major?: boolean
  era:
    | 'grecia'
    | 'roma'
    | 'media'
    | 'renascimento'
    | 'xvii-xviii'
    | 'xix'
    | 'xx'
    | 'hoje'
    | 'outro'
}

export const AUTHOR_MARKERS: MapMarker[] = [
  {
    id: 'socrates',
    name: 'Sócrates',
    kind: 'author',
    blurb: 'Examinar a vida pela pergunta — sem escrever tratado.',
    schoolId: 'platonismo',
    workId: 'platao-apologia',
    yearLabel: 'séc. V a.C.',
    yearApprox: -420,
    major: true,
    era: 'grecia',
  },
  {
    id: 'platao',
    name: 'Platão',
    kind: 'author',
    blurb: 'Formas, alma e cidade — diálogos que moldaram o Ocidente.',
    schoolId: 'platonismo',
    workId: 'platao-apologia',
    yearLabel: 'c. 427–347 a.C.',
    yearApprox: -380,
    major: true,
    era: 'grecia',
  },
  {
    id: 'aristoteles',
    name: 'Aristóteles',
    kind: 'author',
    blurb: 'Virtude, hábito e felicidade no mundo concreto.',
    schoolId: 'aristotelismo',
    workId: 'aristoteles-etica',
    yearLabel: '384–322 a.C.',
    yearApprox: -340,
    major: true,
    era: 'grecia',
  },
  {
    id: 'epicuro',
    name: 'Epicuro',
    kind: 'author',
    blurb: 'Serenar o medo — sobretudo o da morte — com prazer medido.',
    schoolId: 'epicurismo',
    workId: 'epicuro-meneceu',
    yearLabel: '341–270 a.C.',
    yearApprox: -300,
    major: true,
    era: 'grecia',
  },
  {
    id: 'cicero',
    name: 'Cícero',
    kind: 'author',
    blurb: 'Amizade e velhice — ética romana em diálogo com a Grécia.',
    schoolId: 'estoicismo',
    workId: 'cicero-amizade-velhice',
    yearLabel: '106–43 a.C.',
    yearApprox: -60,
    era: 'roma',
  },
  {
    id: 'lucrecio',
    name: 'Lucrécio',
    kind: 'author',
    blurb: 'Átomos e vazio — o poema epicurista contra o terror do além.',
    schoolId: 'epicurismo',
    workId: 'lucrecio-natureza',
    yearLabel: 'c. 99–55 a.C.',
    yearApprox: -60,
    era: 'roma',
  },
  {
    id: 'seneca',
    name: 'Sêneca',
    kind: 'author',
    blurb: 'Tempo, poder e liberdade interior nas cartas e tratados.',
    schoolId: 'estoicismo',
    workId: 'seneca-cartas',
    yearLabel: 'c. 4 a.C.–65 d.C.',
    yearApprox: 50,
    major: true,
    era: 'roma',
  },
  {
    id: 'epicteto',
    name: 'Epicteto',
    kind: 'author',
    blurb: 'O que depende de ti — Manual prático do estoicismo.',
    schoolId: 'estoicismo',
    workId: 'epicteto-enchiridion',
    yearLabel: 'c. 50–135 d.C.',
    yearApprox: 100,
    major: true,
    era: 'roma',
  },
  {
    id: 'marco-aurelio',
    name: 'Marco Aurélio',
    kind: 'author',
    blurb: 'Estoicismo no poder: diário de quem governa a si mesmo.',
    schoolId: 'estoicismo',
    workId: 'marco-aurelio-meditacoes',
    yearLabel: '121–180 d.C.',
    yearApprox: 170,
    major: true,
    era: 'roma',
  },
  {
    id: 'descartes',
    name: 'Descartes',
    kind: 'author',
    blurb: 'Dúvida metódica e razão como ponto de partida.',
    schoolId: 'racionalismo',
    yearLabel: '1596–1650',
    yearApprox: 1637,
    major: true,
    era: 'xvii-xviii',
  },
  {
    id: 'espinosa',
    name: 'Espinosa',
    kind: 'author',
    blurb: 'Deus ou Natureza — ética da liberdade pela compreensão.',
    schoolId: 'racionalismo',
    yearLabel: '1632–1677',
    yearApprox: 1670,
    major: true,
    era: 'xvii-xviii',
  },
  {
    id: 'nietzsche',
    name: 'Nietzsche',
    kind: 'author',
    blurb: 'Valores herdados sob suspeita — vontade e criação.',
    schoolId: 'niilismo',
    yearLabel: '1844–1900',
    yearApprox: 1880,
    major: true,
    era: 'xix',
  },
  {
    id: 'sartre',
    name: 'Sartre',
    kind: 'author',
    blurb: 'Existência precede a essência — responsabilidade sem desculpa.',
    schoolId: 'existencialismo-absurdismo',
    yearLabel: '1905–1980',
    yearApprox: 1943,
    major: true,
    era: 'xx',
  },
]

export const PHILOSOPHER_MARKERS: MapMarker[] = [
  {
    id: 'hipatia',
    name: 'Hipátia',
    kind: 'philosopher',
    blurb: 'Alexandria: matemática e filosofia no limiar da Antiguidade tardia.',
    schoolId: 'platonismo',
    yearLabel: 'c. 350–415',
    yearApprox: 400,
    era: 'roma',
  },
  {
    id: 'hildegarda',
    name: 'Hildegarda de Bingen',
    kind: 'philosopher',
    blurb: 'Visão, natureza e teologia na Idade Média.',
    schoolId: 'escolastica',
    yearLabel: '1098–1179',
    yearApprox: 1150,
    era: 'media',
  },
  {
    id: 'christine-pizan',
    name: 'Christine de Pizan',
    kind: 'philosopher',
    blurb: 'Defesa das mulheres e da cidade justa no início da modernidade.',
    schoolId: 'humanismo',
    yearLabel: '1364–c. 1430',
    yearApprox: 1405,
    era: 'renascimento',
  },
  {
    id: 'mary-astell',
    name: 'Mary Astell',
    kind: 'philosopher',
    blurb: 'Educação e razão das mulheres no século XVII.',
    schoolId: 'racionalismo',
    yearLabel: '1666–1731',
    yearApprox: 1700,
    era: 'xvii-xviii',
  },
  {
    id: 'chatelet',
    name: 'Émilie du Châtelet',
    kind: 'philosopher',
    blurb: 'Física, tradução de Newton e defesa da razão iluminista.',
    schoolId: 'racionalismo',
    yearLabel: '1706–1749',
    yearApprox: 1740,
    era: 'xvii-xviii',
  },
  {
    id: 'wollstonecraft',
    name: 'Mary Wollstonecraft',
    kind: 'philosopher',
    blurb: 'Direitos das mulheres e educação como liberdade.',
    schoolId: 'contratualismo',
    yearLabel: '1759–1797',
    yearApprox: 1792,
    era: 'xvii-xviii',
  },
  {
    id: 'harriet-taylor',
    name: 'Harriet Taylor Mill',
    kind: 'philosopher',
    blurb: 'Liberdade, casamento e utilitarismo em diálogo com Mill.',
    schoolId: 'utilitarismo',
    yearLabel: '1807–1858',
    yearApprox: 1851,
    era: 'xix',
  },
  {
    id: 'rosa-luxemburgo',
    name: 'Rosa Luxemburgo',
    kind: 'philosopher',
    blurb: 'Liberdade política e crítica do socialismo sem democracia.',
    schoolId: 'marxismo',
    yearLabel: '1871–1919',
    yearApprox: 1910,
    era: 'xx',
  },
  {
    id: 'simone-weil',
    name: 'Simone Weil',
    kind: 'philosopher',
    blurb: 'Atenção, justiça e o peso do sofrimento.',
    schoolId: 'existencialismo-absurdismo',
    yearLabel: '1909–1943',
    yearApprox: 1940,
    era: 'xx',
  },
  {
    id: 'arendt',
    name: 'Hannah Arendt',
    kind: 'philosopher',
    blurb: 'Ação política, totalitarismo e a banalidade do mal.',
    schoolId: 'existencialismo-absurdismo',
    yearLabel: '1906–1975',
    yearApprox: 1951,
    major: true,
    era: 'xx',
  },
  {
    id: 'beauvoir',
    name: 'Simone de Beauvoir',
    kind: 'philosopher',
    blurb: 'Não se nasce mulher: liberdade e situação.',
    schoolId: 'existencialismo-absurdismo',
    yearLabel: '1908–1986',
    yearApprox: 1949,
    major: true,
    era: 'xx',
  },
]

export const ALL_MARKERS: MapMarker[] = [
  ...AUTHOR_MARKERS,
  ...PHILOSOPHER_MARKERS,
]

export const ERA_LABELS: Record<MapMarker['era'], string> = {
  grecia: 'Grécia antiga',
  roma: 'Roma',
  media: 'Idade Média',
  renascimento: 'Renascimento',
  'xvii-xviii': 'Séculos 17–18',
  xix: 'Século 19',
  xx: 'Século 20',
  hoje: 'Hoje',
  outro: 'Outro lado do mapa',
}

export function sortByYear(markers: MapMarker[]): MapMarker[] {
  return [...markers].sort((a, b) => a.yearApprox - b.yearApprox)
}
