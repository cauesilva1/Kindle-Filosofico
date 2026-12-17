import type { Work } from '../types'

const SOURCE =
  'Texto de contexto próprio deste app. Citações curtas nomeadas (Platão, Teeteto / Górgias; doxografia). Obras completas dos sofistas quase não sobreviveram; o retrato clássico passa sobretudo pelo adversário Platão. Ver FONTES.txt.'

export const sofistasContexto: Work = {
  id: 'sofistas-contexto',
  authorId: 'sofistas',
  title: 'Sofistas — contexto',
  trail: 1,
  order: 2,
  sourceNote: SOURCE,
  passages: [
    {
      id: 'sofistas-contexto-p01',
      workId: 'sofistas-contexto',
      title: 'Contexto — verdade ou vencer o debate?',
      shortLabel: 'Contexto · Sofistas',
      isContext: true,
      estimatedMinutes: 10,
      contextBefore:
        'Nó de contexto, não obra original. Quase não restam tratados completos dos sofistas; muito do que sabemos chega por Platão e por relatos posteriores.',
      questionBefore:
        'Numa discussão pública, o que pesa mais para ti: acertar o verdadeiro ou convencer a sala?',
      questionAfter:
        'Se o retrato dos sofistas veio sobretudo do adversário, que cautela levas para a Apologia — e para qualquer “vilão” contado pelo vencedor?',
      paragraphs: [
        'Atenas democrática torna a palavra poder: assembleia, tribunais, disputa de prestígio. Quen fala bem pode guiar a cidade — e ensinar a falar bem vira ofício. Os sofistas cobram por isso. Não são só “professores de truque”; são o sintoma de uma cidade onde o discurso decide destinos.',

        'Protágoras formula a medida humana. Platão guarda a frase célebre: «O homem é a medida de todas as coisas» (Platão, Teeteto 152a, atribuindo a Protágoras). Se a medida é humana, a verdade parece depender de perspectiva — e a arte de persuadir ganha peso moral e político.',

        'Górgias leva a retórica ao extremo da força: o discurso como poder que move a alma. No diálogo que leva seu nome, Platão põe em cena a pergunta dura — a retórica serve à justiça ou à vitória? (Platão, Górgias). Mesmo filtrada pelo adversário, a tensão fica clara: verdade ou vencer o debate?',

        'Sócrates entra nessa cidade perguntando definições. Não aceita o sucesso do discurso como prova do bem. A Apologia é o julgamento dessa postura — e o choque com a cidade que o condenou. Sem os sofistas no mapa mental, a briga de Sócrates parece isolada; com eles, a cadeia de discordância fica audível.',

        'Um aviso necessário: quem contou a história clássica dos sofistas, em grande parte, foi Platão — o adversário. O retrato de “vilões da persuasão” vem dele. Fragmentos e testemunhos existem, mas obras completas quase não sobreviveram. Por isso este nó é contexto: prepara a leitura, sem fingir que tens o livro do sofista na mão.',
      ],
    },
  ],
}
