import type { Work } from '../types'

const SOURCE =
  'Texto de contexto próprio deste app. Fragmentos citados são curtos e nomeados (doxografia / Diógenes Laércio / Platão). Obras completas dos pré-socráticos não sobreviveram. Ver FONTES.txt.'

export const preSocraticosContexto: Work = {
  id: 'pre-socraticos-contexto',
  authorId: 'pre-socraticos',
  title: 'Pré-socráticos — contexto',
  trail: 1,
  order: 1,
  sourceNote: SOURCE,
  passages: [
    {
      id: 'pre-socraticos-contexto-p01',
      workId: 'pre-socraticos-contexto',
      title: 'Contexto — do mito ao argumento',
      shortLabel: 'Contexto · Pré-socráticos',
      isContext: true,
      estimatedMinutes: 10,
      contextBefore:
        'Nó de contexto, não obra original. As obras completas destes pensadores não sobreviveram: restam fragmentos e relatos posteriores.',
      questionBefore:
        'Quando alguém explica o mundo só com história de deuses, o que te falta — se falta — para achar a explicação suficiente?',
      questionAfter:
        'Ficas mais perto de Heráclito (tudo flui) ou de Parmênides (o ser não muda)? O que essa escolha muda no teu dia?',
      paragraphs: [
        'Antes de Sócrates, a filosofia grega começa com uma pergunta simples e difícil: do que tudo é feito? Sair do mito não significa apagar os deuses da conversa; significa exigir argumento — uma razão que se possa discutir, não só narrar.',

        'Tales de Mileto aponta a água: o vivo depende dela, o mar cerca a terra, o úmido parece origem. Anaximandro fala do ápeiron — o ilimitado — porque nenhuma coisa particular parece grande o bastante para ser o fundo de todas as outras. Já não basta nomear um elemento familiar: a explicação precisa caber no que é maior do que o exemplo.',

        'Heráclito insiste no fluxo. Um fragmento famoso, transmitido pela tradição, diz que não se entra duas vezes no mesmo rio — porque as águas passam (relato associado a Heráclito; cf. Platão, Crátilo 402a, e doxografia posterior). O mundo seria tensão e mudança, não quadro parado.',

        'Parmênides responde do outro lado: o ser é, e o não-ser não é. Mudança e multiplicidade, se levadas a sério, parecem cair em contradição. Um trecho do poema, em tradução aproximada dos fragmentos, insiste que o que é “não foi nem será, pois é agora, todo junto, uno, contínuo” (Parmênides, fragmentos do Poema; via Simplicius / tradição DK).',

        'Demócrito e a linha atomista tentam outra saída: átomos e vazio. O que muda é o arranjo; o que permanece são corpos mínimos. Assim o fluxo e a estabilidade deixam de ser inimigos absolutos — pelo menos na física.',

        'Fecha aqui a briga que Sócrates herda: Heráclito contra Parmênides — tudo muda ou nada muda? A discordância não é detalhe de escola; é a primeira grande discussão em voz alta sobre o que conta como real. Sócrates, depois, desloca a pergunta da natureza para a vida humana — mas o hábito de discordar com argumento já estava aberto.',

        'Lembra: isto é contexto. Não tens o livro completo de Tales nem o de Heráclito na prateleira — só ecos. Por isso este nó não finge ser “a obra”; prepara o ouvido para a cadeia que começa a se apertar em Atenas.',
      ],
    },
  ],
}
