/** Marcos do Mapa: autores + filósofas. Contexto curto; sem texto embutido sem PD. */

export type MapMarker = {
  id: string
  name: string
  kind: 'author' | 'philosopher'
  blurb: string
  schoolId?: string
  /** Obra no app, se houver */
  workId?: string
  yearLabel: string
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
  },
  {
    id: 'platao',
    name: 'Platão',
    kind: 'author',
    blurb: 'Formas, alma e cidade — diálogos que moldaram o Ocidente.',
    schoolId: 'platonismo',
    workId: 'platao-apologia',
    yearLabel: 'c. 427–347 a.C.',
  },
  {
    id: 'aristoteles',
    name: 'Aristóteles',
    kind: 'author',
    blurb: 'Virtude, hábito e felicidade no mundo concreto.',
    schoolId: 'aristotelismo',
    workId: 'aristoteles-etica',
    yearLabel: '384–322 a.C.',
  },
  {
    id: 'marco-aurelio',
    name: 'Marco Aurélio',
    kind: 'author',
    blurb: 'Estoicismo no poder: diário de quem governa a si mesmo.',
    schoolId: 'estoicismo',
    workId: 'marco-aurelio-meditacoes',
    yearLabel: '121–180 d.C.',
  },
  {
    id: 'descartes',
    name: 'Descartes',
    kind: 'author',
    blurb: 'Dúvida metódica e razão como ponto de partida.',
    schoolId: 'racionalismo',
    yearLabel: '1596–1650',
  },
  {
    id: 'espinosa',
    name: 'Espinosa',
    kind: 'author',
    blurb: 'Deus ou Natureza — ética da liberdade pela compreensão.',
    schoolId: 'racionalismo',
    yearLabel: '1632–1677',
  },
  {
    id: 'nietzsche',
    name: 'Nietzsche',
    kind: 'author',
    blurb: 'Valores herdados sob suspeita — vontade e criação.',
    schoolId: 'niilismo',
    yearLabel: '1844–1900',
  },
  {
    id: 'sartre',
    name: 'Sartre',
    kind: 'author',
    blurb: 'Existência precede a essência — responsabilidade sem desculpa.',
    schoolId: 'existencialismo-absurdismo',
    yearLabel: '1905–1980',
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
  },
  {
    id: 'hildegarda',
    name: 'Hildegarda de Bingen',
    kind: 'philosopher',
    blurb: 'Visão, natureza e teologia na Idade Média.',
    schoolId: 'escolastica',
    yearLabel: '1098–1179',
  },
  {
    id: 'christine-pizan',
    name: 'Christine de Pizan',
    kind: 'philosopher',
    blurb: 'Defesa das mulheres e da cidade justa no início da modernidade.',
    schoolId: 'humanismo',
    yearLabel: '1364–c. 1430',
  },
  {
    id: 'mary-astell',
    name: 'Mary Astell',
    kind: 'philosopher',
    blurb: 'Educação e razão das mulheres no século XVII.',
    schoolId: 'racionalismo',
    yearLabel: '1666–1731',
  },
  {
    id: 'chatelet',
    name: 'Émilie du Châtelet',
    kind: 'philosopher',
    blurb: 'Física, tradução de Newton e defesa da razão iluminista.',
    schoolId: 'racionalismo',
    yearLabel: '1706–1749',
  },
  {
    id: 'wollstonecraft',
    name: 'Mary Wollstonecraft',
    kind: 'philosopher',
    blurb: 'Direitos das mulheres e educação como liberdade.',
    schoolId: 'contratualismo',
    yearLabel: '1759–1797',
  },
  {
    id: 'harriet-taylor',
    name: 'Harriet Taylor Mill',
    kind: 'philosopher',
    blurb: 'Liberdade, casamento e utilitarismo em diálogo com Mill.',
    schoolId: 'utilitarismo',
    yearLabel: '1807–1858',
  },
  {
    id: 'rosa-luxemburgo',
    name: 'Rosa Luxemburgo',
    kind: 'philosopher',
    blurb: 'Liberdade política e crítica do socialismo sem democracia.',
    schoolId: 'marxismo',
    yearLabel: '1871–1919',
  },
  {
    id: 'simone-weil',
    name: 'Simone Weil',
    kind: 'philosopher',
    blurb: 'Atenção, justiça e o peso do sofrimento.',
    schoolId: 'existencialismo-absurdismo',
    yearLabel: '1909–1943',
  },
  {
    id: 'arendt',
    name: 'Hannah Arendt',
    kind: 'philosopher',
    blurb: 'Ação política, totalitarismo e a banalidade do mal.',
    schoolId: 'existencialismo-absurdismo',
    yearLabel: '1906–1975',
  },
  {
    id: 'beauvoir',
    name: 'Simone de Beauvoir',
    kind: 'philosopher',
    blurb: 'Não se nasce mulher: liberdade e situação.',
    schoolId: 'existencialismo-absurdismo',
    yearLabel: '1908–1986',
  },
]

export const ALL_MARKERS: MapMarker[] = [
  ...AUTHOR_MARKERS,
  ...PHILOSOPHER_MARKERS,
]
