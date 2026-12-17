/** Mapa das escolas — ordem Filosofatos (16/12/2026). Texto próprio e curto. */

export type SchoolStatus = 'reading' | 'has-text' | 'map-only'

export type School = {
  id: string
  name: string
  guideQuestion: string
  names: string
  reactedAgainst: string
  status: SchoolStatus
  /** Lado não europeu / outro eixo do mapa */
  side?: 'other'
}

export const SCHOOLS: School[] = [
  {
    id: 'pre-socraticos',
    name: 'Pré-socráticos',
    guideQuestion: 'Do que o mundo é feito — e o que muda de verdade?',
    names: 'Tales, Heráclito, Parmênides, Demócrito',
    reactedAgainst: 'Explicações só míticas do cosmos',
    status: 'map-only',
  },
  {
    id: 'sofistas',
    name: 'Sofistas',
    guideQuestion: 'A verdade é convencimento — ou há algo além do discurso?',
    names: 'Protágoras, Górgias',
    reactedAgainst: 'Certezas naturais pré-socráticas na cidade',
    status: 'map-only',
  },
  {
    id: 'platonismo',
    name: 'Platonismo',
    guideQuestion: 'Há formas estáveis por trás das aparências?',
    names: 'Sócrates (via Platão), Platão',
    reactedAgainst: 'Sofistas e relativismo do convencimento',
    status: 'has-text',
  },
  {
    id: 'aristotelismo',
    name: 'Aristotelismo',
    guideQuestion: 'Como viver bem no mundo concreto, com hábito e virtude?',
    names: 'Aristóteles',
    reactedAgainst: 'Separação platônica entre formas e mundo',
    status: 'has-text',
  },
  {
    id: 'cinismo',
    name: 'Cinismo',
    guideQuestion: 'Dá para viver com pouco e sem vergonha das convenções?',
    names: 'Diógenes, Antístenes',
    reactedAgainst: 'Status e luxo da cidade ateniense',
    status: 'map-only',
  },
  {
    id: 'epicurismo',
    name: 'Epicurismo',
    guideQuestion: 'Como serenar o medo — sobretudo o da morte?',
    names: 'Epicuro, Lucrécio',
    reactedAgainst: 'Medo supersticioso e política como fim',
    status: 'has-text',
  },
  {
    id: 'estoicismo',
    name: 'Estoicismo',
    guideQuestion: 'O que depende de mim — e como viver o resto?',
    names: 'Zenão, Epicteto, Sêneca, Marco Aurélio',
    reactedAgainst: 'Medo do acaso e prazer como medida (após cinismo/epicurismo)',
    status: 'reading',
  },
  {
    id: 'ceticismo',
    name: 'Ceticismo',
    guideQuestion: 'Posso suspender o juízo e ainda assim agir?',
    names: 'Pirro, Sexto Empírico',
    reactedAgainst: 'Dogmas das escolas helenísticas',
    status: 'map-only',
  },
  {
    id: 'escolastica',
    name: 'Escolástica',
    guideQuestion: 'Fé e razão podem caminhar juntas?',
    names: 'Tomás de Aquino, Anselmo',
    reactedAgainst: 'Fé sem argumento e razão sem tradição',
    status: 'map-only',
  },
  {
    id: 'humanismo',
    name: 'Humanismo renascentista',
    guideQuestion: 'O que o humano pode fazer de si neste mundo?',
    names: 'Petrarca, Pico della Mirandola',
    reactedAgainst: 'Autoridade só escolástica e desprezo do corpo',
    status: 'map-only',
  },
  {
    id: 'contratualismo',
    name: 'Contratualismo',
    guideQuestion: 'Por que obedecer ao poder — e até onde?',
    names: 'Hobbes, Locke, Rousseau',
    reactedAgainst: 'Direito divino e ordem feudal sem pacto',
    status: 'map-only',
  },
  {
    id: 'racionalismo',
    name: 'Racionalismo',
    guideQuestion: 'A razão sozinha pode fundar o conhecimento?',
    names: 'Descartes, Espinosa, Leibniz',
    reactedAgainst: 'Autoridade e senso comum não examinados',
    status: 'map-only',
  },
  {
    id: 'empirismo',
    name: 'Empirismo',
    guideQuestion: 'Tudo começa na experiência — ou há ideia inata?',
    names: 'Locke, Berkeley, Hume',
    reactedAgainst: 'Racionalismo das ideias claras sem checar os sentidos',
    status: 'map-only',
  },
  {
    id: 'kantismo',
    name: 'Kantismo',
    guideQuestion: 'O que posso conhecer — e o que devo fazer?',
    names: 'Kant',
    reactedAgainst: 'Dogmatismo racionalista e ceticismo empirista',
    status: 'map-only',
  },
  {
    id: 'idealismo-alemao',
    name: 'Idealismo alemão',
    guideQuestion: 'O espírito ou a história explicam a realidade?',
    names: 'Fichte, Schelling, Hegel',
    reactedAgainst: 'Limites kantianos sem sistema do absoluto',
    status: 'map-only',
  },
  {
    id: 'pessimismo',
    name: 'Pessimismo',
    guideQuestion: 'A vontade e o sofrimento são o fundo das coisas?',
    names: 'Schopenhauer',
    reactedAgainst: 'Otimismo racional do idealismo',
    status: 'map-only',
  },
  {
    id: 'utilitarismo',
    name: 'Utilitarismo',
    guideQuestion: 'O bem é o maior prazer (ou preferência) para o maior número?',
    names: 'Bentham, Mill',
    reactedAgainst: 'Dever abstrato sem cálculo das consequências',
    status: 'map-only',
  },
  {
    id: 'positivismo',
    name: 'Positivismo',
    guideQuestion: 'Só o verificável conta como saber?',
    names: 'Comte, e herdeiros do século XIX',
    reactedAgainst: 'Metafísica sem método empírico',
    status: 'map-only',
  },
  {
    id: 'marxismo',
    name: 'Marxismo',
    guideQuestion: 'A história é luta de classes — e a filosofia deve transformá-la?',
    names: 'Marx, Engels',
    reactedAgainst: 'Idealismo que só interpreta o mundo',
    status: 'map-only',
  },
  {
    id: 'pragmatismo',
    name: 'Pragmatismo',
    guideQuestion: 'A verdade é o que funciona na prática investigativa?',
    names: 'Peirce, James, Dewey',
    reactedAgainst: 'Verdade como cópia fixa do real',
    status: 'map-only',
  },
  {
    id: 'niilismo',
    name: 'Niilismo',
    guideQuestion: 'E se os valores herdados ruírem — o que sobra?',
    names: 'Nietzsche (diagnóstico)',
    reactedAgainst: 'Moral herdada sem exame',
    status: 'map-only',
  },
  {
    id: 'existencialismo-absurdismo',
    name: 'Existencialismo e absurdismo',
    guideQuestion: 'Como viver com liberdade e absurdo sem garantias?',
    names: 'Kierkegaard, Sartre, Camus, Beauvoir',
    reactedAgainst: 'Essências prontas e sentido garantido de antemão',
    status: 'map-only',
  },
  {
    id: 'fenomenologia',
    name: 'Fenomenologia',
    guideQuestion: 'Como descrever a experiência tal como aparece?',
    names: 'Husserl, Merleau-Ponty',
    reactedAgainst: 'Ciência que esquece o vivido',
    status: 'map-only',
  },
  {
    id: 'analitica',
    name: 'Filosofia analítica',
    guideQuestion: 'A clareza da linguagem resolve (ou dissolve) problemas?',
    names: 'Russell, Wittgenstein, Quine',
    reactedAgainst: 'Sistemas obscuros sem análise lógica',
    status: 'map-only',
  },
  {
    id: 'teoria-critica',
    name: 'Teoria crítica',
    guideQuestion: 'A razão moderna libera — ou também domina?',
    names: 'Horkheimer, Adorno, Habermas',
    reactedAgainst: 'Iluminismo sem autocrítica social',
    status: 'map-only',
  },
  {
    id: 'estruturalismo-pos',
    name: 'Estruturalismo e pós-modernismo',
    guideQuestion: 'Somos efeitos de estruturas e discursos?',
    names: 'Lévi-Strauss, Foucault, Derrida',
    reactedAgainst: 'Sujeito soberano e narrativas totais',
    status: 'map-only',
  },
  {
    id: 'china',
    name: 'Filosofia chinesa',
    guideQuestion: 'Como ordenar a vida e o governo com o Dao ou o Rito?',
    names: 'Confúcio, Lao-Tsé, Zhuangzi',
    reactedAgainst: '— (eixo próprio, não reação europeia)',
    status: 'map-only',
    side: 'other',
  },
  {
    id: 'india',
    name: 'Filosofia indiana',
    guideQuestion: 'O que é o self — e como cessar o sofrimento?',
    names: 'Upanishads, Buda, Nāgārjuna',
    reactedAgainst: '— (eixo próprio)',
    status: 'map-only',
    side: 'other',
  },
  {
    id: 'islamica',
    name: 'Filosofia islâmica',
    guideQuestion: 'Como conciliar revelação, razão e política?',
    names: 'Avicena, Averróis, Al-Fārābī',
    reactedAgainst: '— (diálogo próprio com Aristóteles e a lei)',
    status: 'map-only',
    side: 'other',
  },
  {
    id: 'fanon',
    name: 'Fanon e descolonização',
    guideQuestion: 'O que a violência colonial faz à psique e à liberdade?',
    names: 'Frantz Fanon',
    reactedAgainst: 'Humanismo europeu que ignora a colônia',
    status: 'map-only',
    side: 'other',
  },
  {
    id: 'krenak',
    name: 'Krenak e pensamento indígena',
    guideQuestion: 'Que vida vale a pena — se a Terra não for mercadoria?',
    names: 'Ailton Krenak',
    reactedAgainst: 'Civilização que consome o planeta',
    status: 'map-only',
    side: 'other',
  },
]

export function getSchool(id: string): School | undefined {
  return SCHOOLS.find((s) => s.id === id)
}

export function statusLabel(status: SchoolStatus): string {
  if (status === 'reading') return 'Lendo agora'
  if (status === 'has-text') return 'Já tem trecho'
  return 'Só no mapa'
}
