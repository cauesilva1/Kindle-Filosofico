import type { Author, AuthorId } from './types'

export const AUTHORS: Author[] = [
  {
    id: 'pre-socraticos',
    name: 'Pré-socráticos',
    lived: 'séc. VI–V a.C.',
    question: 'Do que o mundo é feito — e o que muda de verdade?',
    before: 'Primeiras explicações argumentativas da natureza, ainda fora de Atenas.',
    after: 'A discordância sobre fluxo e ser prepara o terreno que Sócrates herda.',
    influencedBy: [],
    disagreedWith: [],
    yearApprox: -550,
  },
  {
    id: 'sofistas',
    name: 'Sofistas',
    lived: 'séc. V a.C.',
    question: 'Verdade ou vencer o debate — o que vale na cidade?',
    before: 'Atenas democrática: falar bem vira poder e ofício pago.',
    after: 'Sócrates e Platão respondem perguntando definições e justiça.',
    influencedBy: [],
    disagreedWith: ['pre-socraticos'],
    yearApprox: -450,
  },
  {
    id: 'epicteto',
    name: 'Epicteto',
    lived: 'c. 50–135 d.C.',
    question:
      'O que está sob nosso controle — e como viver com serenidade diante do que não está?',
    before:
      'Herdeiro do estoicismo de Zenão, Cleantes e Crisipo; próximo de Sêneca e do ambiente romano.',
    after:
      'Influenciou Marco Aurélio. Séculos depois, leitores cristãos e modernos revisitam o ideal de indiferença às coisas externas.',
    influencedBy: ['seneca'],
    disagreedWith: ['epicuro'],
    yearApprox: 100,
  },
  {
    id: 'marco-aurelio',
    name: 'Marco Aurélio',
    lived: '121–180 d.C.',
    question:
      'Como governar a si mesmo — e o Império — sem perder a humanidade?',
    before: 'Imperador romano e discípulo da tradição estoica; leitor de Epicteto.',
    after:
      'As Meditações tornaram-se modelo de diário filosófico: prática íntima, não tratado sistemático.',
    influencedBy: ['epicteto', 'seneca'],
    disagreedWith: [],
    yearApprox: 170,
  },
  {
    id: 'seneca',
    name: 'Sêneca',
    lived: 'c. 4 a.C.–65 d.C.',
    question:
      'Como usar o tempo, a amizade e a liberdade interior em meio ao poder e à fragilidade?',
    before: 'Estoico romano, político e escritor; diálogo com a tradição helenística.',
    after:
      'Cartas e tratados formaram uma escola prática de ética; lidos por cristãos, humanistas e leitores modernos.',
    influencedBy: [],
    disagreedWith: ['epicuro'],
    yearApprox: 50,
  },
  {
    id: 'cicero',
    name: 'Cícero',
    lived: '106–43 a.C.',
    question:
      'O que une a amizade verdadeira — e como envelhecer com dignidade?',
    before:
      'Orador e republicano romano; mediador da filosofia grega para o latim.',
    after:
      'Seus diálogos sobre amizade e velhice moldaram a ética romana e a pedagogia ocidental.',
    influencedBy: ['platao', 'aristoteles'],
    disagreedWith: [],
    yearApprox: -50,
  },
  {
    id: 'platao',
    name: 'Platão',
    lived: 'c. 427–347 a.C.',
    question:
      'O que é justiça, alma e amor — e como a filosofia transforma a vida?',
    before: 'Discípulo de Sócrates; fundador da Academia em Atenas.',
    after:
      'Moldou Aristóteles, o neoplatonismo, a teologia cristã e grande parte da metafísica ocidental.',
    influencedBy: [],
    disagreedWith: ['sofistas'],
    yearApprox: -380,
  },
  {
    id: 'aristoteles',
    name: 'Aristóteles',
    lived: '384–322 a.C.',
    question:
      'Em que consiste a felicidade humana — e como o hábito forma o caráter?',
    before: 'Aluno de Platão; tutor de Alexandre; fundador do Liceu.',
    after:
      'A Ética a Nicômaco tornou-se eixo da ética das virtudes na Antiguidade, na Idade Média e depois.',
    influencedBy: ['platao'],
    disagreedWith: ['platao'],
    yearApprox: -340,
  },
  {
    id: 'epicuro',
    name: 'Epicuro',
    lived: '341–270 a.C.',
    question:
      'Como viver sem medo dos deuses e da morte — e com prazer sereno?',
    before: 'Fundador do Jardim em Atenas; crítica ao supersticioso e ao excesso.',
    after:
      'Influenciou Lucrécio e uma longa tradição de ética do prazer moderado e da amizade.',
    influencedBy: [],
    disagreedWith: ['platao', 'aristoteles'],
    yearApprox: -300,
  },
  {
    id: 'lucrecio',
    name: 'Lucrécio',
    lived: 'c. 99–55 a.C.',
    question:
      'Como a natureza dos átomos liberta do medo da morte e dos deuses?',
    before: 'Poeta latino epicurista; transmite a física de Epicuro em verso.',
    after:
      'De Rerum Natura reapareceu no Renascimento e alimentou o naturalismo moderno.',
    influencedBy: ['epicuro'],
    disagreedWith: [],
    yearApprox: -60,
  },
]

const byId = Object.fromEntries(AUTHORS.map((a) => [a.id, a])) as Record<
  AuthorId,
  Author
>

export function getAuthor(id: AuthorId): Author {
  return byId[id]
}
