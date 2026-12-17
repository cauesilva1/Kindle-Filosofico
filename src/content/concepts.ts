/** Conceitos reutilizáveis — só trilhas 1 e 2 nesta rodada. */

export type Concept = {
  id: string
  phrase: string
  author: string
  question: string
  /** Onde ler no app (obra ou trecho) */
  where: string
  workId?: string
  passageId?: string
}

export const CONCEPTS: Concept[] = [
  {
    id: 'dicotomia-controle',
    phrase: 'Dicotomia do controle',
    author: 'Epicteto',
    question: 'O que depende de mim — e o que não depende?',
    where: 'Manual — trechos iniciais',
    workId: 'epicteto-enchiridion',
    passageId: 'epicteto-enchiridion-i-v',
  },
  {
    id: 'memento-mori',
    phrase: 'Memento mori',
    author: 'Marco Aurélio / Sêneca',
    question: 'Lembrar a morte muda o que faço hoje?',
    where: 'Meditações e Cartas',
    workId: 'marco-aurelio-meditacoes',
  },
  {
    id: 'amor-fati',
    phrase: 'Amor fati',
    author: 'Estoicos (eco em Nietzsche)',
    question: 'Posso querer o que acontece — sem fingir?',
    where: 'Meditações — aceitação do destino',
    workId: 'marco-aurelio-meditacoes',
  },
  {
    id: 'alegoria-caverna',
    phrase: 'Alegoria da caverna',
    author: 'Platão',
    question: 'O que confundo com realidade — e o que custa sair?',
    where: 'Contexto platonismo (leitura via diálogos da trilha)',
    workId: 'platao-apologia',
  },
  {
    id: 'vida-examinada',
    phrase: 'Vida examinada',
    author: 'Sócrates (Platão)',
    question: 'Vale a pena viver sem examinar a própria vida?',
    where: 'Apologia de Sócrates',
    workId: 'platao-apologia',
    passageId: 'platao-apologia-p01',
  },
  {
    id: 'etica-virtudes',
    phrase: 'Ética das virtudes',
    author: 'Aristóteles',
    question: 'O caráter se forma pelo hábito — ou pela regra?',
    where: 'Ética a Nicômaco',
    workId: 'aristoteles-etica',
  },
  {
    id: 'medo-da-morte',
    phrase: 'Medo da morte',
    author: 'Epicuro / Lucrécio',
    question: 'A morte é algo para nós — ou nada?',
    where: 'Carta a Meneceu e Da Natureza',
    workId: 'epicuro-meneceu',
  },
]

export function getConcept(id: string): Concept | undefined {
  return CONCEPTS.find((c) => c.id === id)
}
