/** Cartão «Onde estou» — trilhas 1 e 2. Texto próprio. */

export type WorkContext = {
  workId: string
  schoolId: string
  schoolName: string
  guideQuestion: string
  cameAfter: string
  disagreedWith: string
  nextWork: string
}

export const WORK_CONTEXTS: WorkContext[] = [
  {
    workId: 'epicteto-enchiridion',
    schoolId: 'estoicismo',
    schoolName: 'Estoicismo',
    guideQuestion: 'O que depende de mim — e como viver o resto?',
    cameAfter: 'Cinismo e epicurismo (serenidade sem luxo nem medo)',
    disagreedWith: 'Medo do acaso e viver à mercê do externo',
    nextWork: 'Meditações — Marco Aurélio',
  },
  {
    workId: 'marco-aurelio-meditacoes',
    schoolId: 'estoicismo',
    schoolName: 'Estoicismo',
    guideQuestion: 'Como governar a si mesmo sem perder a humanidade?',
    cameAfter: 'Manual de Epicteto (prática do que depende de ti)',
    disagreedWith: 'Vaidade do poder e queixas inúteis',
    nextWork: 'Cartas a Lucílio — Sêneca',
  },
  {
    workId: 'seneca-cartas',
    schoolId: 'estoicismo',
    schoolName: 'Estoicismo',
    guideQuestion: 'Como usar o tempo sem desperdiçar a vida?',
    cameAfter: 'Prática estoica romana (Epicteto / Marco)',
    disagreedWith: 'Dispersão e adiar a vida',
    nextWork: 'Sobre a Brevidade da Vida — Sêneca',
  },
  {
    workId: 'seneca-brevidade',
    schoolId: 'estoicismo',
    schoolName: 'Estoicismo',
    guideQuestion: 'A vida é curta — ou nós a tornamos curta?',
    cameAfter: 'Cartas sobre o tempo e o hábito',
    disagreedWith: 'Ocupação vazia disfarçada de importância',
    nextWork: 'Amizade e Velhice — Cícero',
  },
  {
    workId: 'cicero-amizade-velhice',
    schoolId: 'estoicismo',
    schoolName: 'Roma e tradição estoica/platônica',
    guideQuestion: 'O que une a amizade — e como envelhecer com dignidade?',
    cameAfter: 'Ética romana prática dos estoicos',
    disagreedWith: 'Amizade por interesse e desprezo à velhice',
    nextWork: 'Apologia — Platão (trilha 2)',
  },
  {
    workId: 'platao-apologia',
    schoolId: 'platonismo',
    schoolName: 'Platonismo',
    guideQuestion: 'Vale a pena viver sem examinar a vida?',
    cameAfter: 'Sofistas e opinião da cidade',
    disagreedWith: 'Retórica que vence sem cuidar da alma',
    nextWork: 'Críton — Platão',
  },
  {
    workId: 'platao-criton',
    schoolId: 'platonismo',
    schoolName: 'Platonismo',
    guideQuestion: 'Devo obedecer às leis mesmo quando me prejudicam?',
    cameAfter: 'Defesa de Sócrates na Apologia',
    disagreedWith: 'Fuga por opinião da maioria',
    nextWork: 'Fédon — Platão',
  },
  {
    workId: 'platao-fedon',
    schoolId: 'platonismo',
    schoolName: 'Platonismo',
    guideQuestion: 'A alma e o corpo — o que o filósofo prepara?',
    cameAfter: 'Críton e a escolha de ficar',
    disagreedWith: 'Medo da morte como fim de tudo',
    nextWork: 'O Banquete — Platão',
  },
  {
    workId: 'platao-banquete',
    schoolId: 'platonismo',
    schoolName: 'Platonismo',
    guideQuestion: 'O amor é desejo do belo — até onde sobe?',
    cameAfter: 'Diálogos sobre alma e cidade',
    disagreedWith: 'Amor só como prazer ou conquista',
    nextWork: 'Ética a Nicômaco — Aristóteles',
  },
  {
    workId: 'aristoteles-etica',
    schoolId: 'aristotelismo',
    schoolName: 'Aristotelismo',
    guideQuestion: 'Em que consiste a felicidade — e como o hábito forma o caráter?',
    cameAfter: 'Platão e a Academia',
    disagreedWith: 'Formas separadas sem ética do hábito no mundo',
    nextWork: 'Carta a Meneceu — Epicuro',
  },
  {
    workId: 'epicuro-meneceu',
    schoolId: 'epicurismo',
    schoolName: 'Epicurismo',
    guideQuestion: 'Como serenar o medo — sobretudo o da morte?',
    cameAfter: 'Escolas helenísticas após Aristóteles',
    disagreedWith: 'Medo dos deuses e da morte como castigo',
    nextWork: 'Da Natureza — Lucrécio',
  },
  {
    workId: 'lucrecio-natureza',
    schoolId: 'epicurismo',
    schoolName: 'Epicurismo',
    guideQuestion: 'Átomos e vazio — o medo da morte é racional?',
    cameAfter: 'Carta a Meneceu (prática epicurista)',
    disagreedWith: 'Superstição e terror do além',
    nextWork: 'Fim da trilha 2 — mapa das escolas',
  },
]

export function getWorkContext(workId: string): WorkContext | undefined {
  return WORK_CONTEXTS.find((c) => c.workId === workId)
}
