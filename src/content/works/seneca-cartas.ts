import type { Work } from '../types'

const SOURCE =
  'Adaptação em português a partir de originais e traduções em domínio público (não usa edições comerciais modernas).'

export const senecaCartas: Work = {
  id: 'seneca-cartas',
  authorId: 'seneca',
  title: 'Cartas a Lucílio',
  trail: 1,
  order: 3,
  sourceNote: SOURCE,
  passages: [
    {
      id: 'seneca-cartas-p01',
      workId: 'seneca-cartas',
      title: 'Carta 1 — Sobre o aproveitamento do tempo',
      estimatedMinutes: 22,
      questionBefore:
        'Onde o seu tempo “escorre” sem que você perceba — distração, obrigação alheia, adiamento?',
      questionAfter:
        'Que pequena fatia do dia você pode reivindicar amanhã só para si?',
      paragraphs: [
        'Faze assim, meu Lucílio: reivindica a ti mesmo, e o tempo que até agora te era tirado, ou furtado, ou que escapava, recolhe-o e guarda-o. Convence-te de que é assim como escrevo: certos momentos nos são arrebatados, outros nos são subtraídos, outros ainda escorrem. Mas a perda mais torpe é a que ocorre por negligência. E se quiseres atender, grande parte da vida passa enquanto fazemos o mal, a maior parte enquanto nada fazemos, a vida inteira enquanto fazemos outra coisa.',

        'Quem me mostrar aquele que põe preço ao tempo, que conhece o valor do dia, que compreende que morre cada dia? Nisto erramos: olhamos a morte diante de nós; dela, boa parte já ficou para trás. Tudo o que da nossa vida ficou para trás é da morte.',

        'Faze, pois, Lucílio, o que me escreves que fazes: abraça todas as horas. Assim acontecerá que menos dependas do amanhã, se te apoderares do hoje. Enquanto se adia, a vida corre. Tudo, Lucílio, é alheio; só o tempo é nosso. A natureza nos pôs nesta posse passageira e escorregadia, da qual quem quer nos expulsa. E é tão grande a loucura dos homens que aceitam as coisas mínimas e as mais desprezíveis — certamente reparáveis — quando as recebem em conta; ninguém, porém, se julga devedor do tempo que recebeu, embora seja este o único bem que nem o grato pode restituir.',

        'Perguntarás, talvez, o que faço eu, que te dou estes preceitos. Confesso-te ingenuamente: o que acontece aos pródigos, mas cuidadosos no cálculo — a conta das despesas bate. Não posso dizer que nada perca, mas o que perco, e por que e como, posso dizer; posso prestar as causas da minha pobreza. Acontece-me como à maioria dos que, reduzidos à indigência sem culpa própria, restam alguns: todos os perdoam, ninguém os socorre.',

        'Que há, então? Não te julgo pobre; o que for, é suficiente. Preferirás, porém, ter o teu a pedir. E é tempo de começar. Como diziam os nossos antepassados: “Tarde demais é poupar quando se chega ao fundo.” Pois não só no fundo o que resta é pouco, mas o que resta é o pior. Vale.',
      ],
    },
    {
      id: 'seneca-cartas-p02',
      workId: 'seneca-cartas',
      title: 'Carta 2 — Sobre a dispersão na leitura',
      estimatedMinutes: 20,
      questionBefore:
        'Você anda “pastando” muitos livros e ideias — ou demorando-se em poucos com proveito?',
      questionAfter:
        'Qual texto (ou ideia) vale a pena reler com calma nesta semana, em vez de acumular novos?',
      paragraphs: [
        'Pelos teus escritos e pelo que ouço, tenho boa esperança de ti: não andas inquieto nem te mudas de lugar em lugar. Esta agitação é sinal de espírito doente. O primeiro indício, a meu ver, de uma mente bem ordenada é poder permanecer e demorar-se consigo mesma.',

        'Olha, porém, que a leitura de muitos autores e de todo gênero de livros não tenha algo de vago e instável. Convém demorar-se em certos engenhos e alimentar-se deles, se quiseres tirar algo que fique fielmente na mente. Quem está em toda parte não está em parte alguma. Aos que passam a vida a viajar acontece isto: têm muitas hospedagens, nenhuma amizade. O mesmo necessariamente acontece aos que não se aplicam familiarmente a nenhum engenho, mas percorrem tudo às pressas e de passagem.',

        'Não aproveita o alimento, nem se incorpora ao corpo, o que se rejeita logo que se toma. Nada tanto impede a saúde como a mudança frequente de remédios; não cicatriza a ferida em que se experimentam medicamentos. Não se fortalece a planta que se transplanta com frequência. Nada é tão útil que possa aproveitar na passagem. A multidão de livros disperse: por isso, como não pudeste ler quanto tiveste, basta teres quanto podes ler.',

        '“Mas quero folhear ora este volume, ora aquele”, dizes. É próprio de estômago enjoado provar muitos manjares; estes, quando são variados e diversos, contaminam, não alimentam. Lê, pois, sempre autores aprovados; e se por acaso te apetecer recorrer a outros, volta aos primeiros.',

        'Procura cada dia algum auxílio contra a pobreza, contra a morte, e igualmente contra as outras pestes; e quando tiveres percorrido muitos, escolhe um que naquele dia digiras. Isto mesmo faço eu: de muitos que li, algo retenho. O de hoje é este; tirei-o de Epicuro — pois costumo passar também ao acampamento alheio, não como desertor, mas como explorador: “Alegre pobreza é coisa honesta.” Aquela, porém, não é pobreza, se é alegre. Quem se contenta com a pobreza é rico. Não importa quão pouco tenhas, mas quão bastante seja o que tens. Vale.',
      ],
    },
    {
      id: 'seneca-cartas-p03',
      workId: 'seneca-cartas',
      title: 'Carta 12 — Sobre a velhice',
      estimatedMinutes: 25,
      questionBefore:
        'Como você olha para o próprio envelhecimento — com medo, negação, ou alguma curiosidade serena?',
      questionAfter:
        'Se este dia fosse o último da “vida”, o que ainda valeria a pena fazer com leveza?',
      paragraphs: [
        'Aonde quer que me vire, vejo indícios da minha velhice. Cheguei à minha casa de campo e queixava-me das despesas do edifício a cair. O caseiro respondeu-me que a culpa não era da sua negligência, mas que a casa era velha. Esta casa cresceu sob as minhas mãos: o que será de mim, se pedras da minha idade já se desfazem?',

        'Irritado com ele, agarrei a primeira ocasião de enfurecer-me. “Também estas árvores”, disse, “estão sem cuidado: não têm folhas; tão tortas estão os ramos, tão sórdidos e musgosos os troncos — isto não aconteceria se alguém revolvesse a terra e a irrigasse.” Ele jurou pela minha genialidade que fazia tudo, que em nada faltava ao cuidado — mas aquelas árvores estavam velhas. Entre elas, eu as tinha plantado, eu tinha visto o primeiro folhame.',

        'Voltamo-nos para a porta. “Quem é este?”, perguntei, “este velho em ruínas, voltado para a porta? Com razão o tiraram de casa: de onde veio este estrangeiro? Que desejas olhar para outro? Que levas?” O escravo disse: “Não me reconheces? Sou Felício, a quem costumavas trazer brinquedos; sou o filho do administrador Filósito, teu preferido.” “O homem está louco”, disse. “Também se fez menino e brincalhão meu? Pode ser, e com razão: pois os dentes lhe caem.”',

        'Devo à minha casa de campo isto: onde quer que me vire, a velhice se me mostra. Abracemo-la e amemo-la: plena de prazer é, se souberes usá-la. As maçãs são mais agradáveis quando estão no fim; a graça da infância não está no começo, mas no fim; dos que bebem, a última bebida é a que mais deleita, a que os mergulha, a que dá o remate à embriaguez. Todo prazer reserva para o fim o que há de mais agradável. A idade, a mais agradável, é a que se inclina, não a que precipita.',

        'E eu julgo também aquela na orla, por assim dizer, dos prazeres, a ter o seu prazer próprio. Ou pensas que é de outro modo comigo, que já me desfaço, se esta for a causa? Não menos prazer tenho eu agora do que na firme e, como se diz, florida juventude.',

        'Disputemos, Lucílio, alegremente, e digamos: “A vida é agradável; todo o que se lhe acrescenta é lucro.” Quando o sono nos vem no prazer da conversa, não devemos ser forçados, mas escorregar. Julgas que eu, com tantos anos, mando apagar a lâmpada? Não: ainda tenho prazer, e o sono também me deleita; e se o mandar embora, sei que o poderei chamar de novo.',

        'Gostaria que estas palavras fossem tuas: “Vivi o bastante.” Quem assim diz, sai para a necessidade alegre e corajoso. Podes, se quiseres, acrescentar: “Vivi o bastante.” Se Deus quiser acrescentar algo, recebe-o como lucro. Quem espera o amanhã sem inquietação, e quem o aproveita, é senhor do tempo. Vale.',
      ],
    },
    {
      id: 'seneca-cartas-p04',
      workId: 'seneca-cartas',
      title: 'Carta 47 — Sobre senhores e escravos',
      estimatedMinutes: 28,
      questionBefore:
        'Como você trata quem depende de você no trabalho ou em casa — com distância, com respeito, com pressa?',
      questionAfter:
        'Onde você poderia praticar mais humanidade com alguém “abaixo” na hierarquia cotidiana?',
      paragraphs: [
        'Gosto de saber, pelas tuas cartas, que vives familiarmente com os teus escravos: isto convém à tua prudência e à tua educação. “São escravos.” Não: são homens. “São escravos.” Não: são companheiros de escravidão, se considerares que a fortuna tem o mesmo poder sobre uns e outros.',

        'Por isso rio daqueles que pensam ser indigno jantar com o escravo. Por que só indigno? Só porque costume arrogantíssimo fez circundar o senhor, à mesa, de uma turba de escravos em pé. Come mais do que pode comportar, e com torpe avidez dilata a barriga já acostumada a não cumprir o ofício, e de todos os lados assistem os infelizes, que nem as palavras lhes é permitido cortar.',

        'O menor murmúrio é reprimido por uma vara; nem o acaso, nem o espirro, nem a tosse, nem um soluço se escapam ao açoite. Grande é a pena por qualquer interrupção do silêncio. Permanecem a noite inteira em jejum e mudos.',

        'Daí sucede que estes, a quem não é permitido falar na presença do senhor, falem dele. Mas aqueles a quem não só perante o senhor, mas com ele era permitido conversar, a cuja boca não se cosia, estavam prontos a oferecer o pescoço pelo senhor, a desviar para a própria cabeça o perigo que o ameaçava. Falavam à mesa, sob tortura calavam.',

        'Depois, o mesmo orgulho passa ao ditado: “Tanta ralé doméstica!” Mas quantos dos que assim dizem têm o costume de não considerar inimigos os escravos? Começamos a tratá-los não como homens, mas como animais de carga. Quando nos deitamos para jantar, um limpa os cuspes; outro recolhe, debaixo da mesa, os restos dos bêbados.',

        'Outro corta aves caras. Infeliz, que vive só para isto: espedaçar aves decentemente. Outro, com vestes de mulher, serve o vinho. Outro, na adolescência, disposto a sofrer e a fazer de tudo, arruma o cabelo do senhor e toca a barba já crespa; agora está no outro ofício: a voz é fina, e a ambiguidade não abandona a boca.',

        'Não quero envolver-me em matéria imensa e discutir o tratamento dos escravos, para com os quais somos soberbos, cruéis, insultuosos. Este, porém, é o resumo do meu preceito: vive com o inferior como gostarias que o superior vivesse contigo. Quantas vezes, sempre que te ocorrer a medida do teu poder sobre o escravo, ocorre-te que o teu senhor tem o mesmo poder sobre ti.',

        '“Mas não tenho senhor”, dizes. Estás ainda na idade em que podes tê-lo. Sabes a idade de Hécuba, de Creso, da mãe de Dario, de Platão, de Diógenes? Vive, pois, com o teu escravo calmamente, inclusive jovialmente; admite-o na conversa, no conselho, na mesa. A todo o tempo, enquanto for possível, faze amigos entre os escravos. E por que não, se agora são escravos, para que comecem a ser amigos? “Não são dignos.” Não sei: a fortuna não considera dignidade. Compra-os amigos; e não há compra mais honesta. Vale.',
      ],
    },
    {
      id: 'seneca-cartas-p05',
      workId: 'seneca-cartas',
      title: 'Carta 70 — Sobre o fim racional da vida',
      estimatedMinutes: 30,
      questionBefore:
        'Você costuma falar da morte como tabu — ou já pensou nela como limite que dá forma às escolhas?',
      questionAfter:
        'O que mudaria na sua agenda se você aceitasse, de verdade, que o tempo é finito?',
      paragraphs: [
        'Depois de longo intervalo, escrevo-te de novo, Lucílio — não sobre a duração dos dias, mas sobre a saída deles. Como numa nave, não importa tanto quão longe navegaste, mas se aportaste bem: assim na vida não é a extensão, mas o acabamento, que importa. Viver muito não é viver bem. Às vezes a vida, se for longa sem qualidade, torna-se um freio.',

        'O sábio vive quanto deve, não quanto pode. Olha onde há de viver, com quem, como, o que há de fazer. Sempre pensa na qualidade, não na quantidade da vida. Se lhe ocorrem muitos incômodos e coisas turbulentas que perturbem a tranquilidade, examina se deve permanecer. Nada julga mais vil do que ficar vivo só para viver.',

        'Não te digo que te lances à morte por cansaço ou por ódio da vida. Digo que a porta está aberta — e que reconhecer isto já é liberdade. Aquele que espera o momento certo de partir espera, às vezes, com a mesma razão com que espera a hora do jantar: não por gula, mas porque a hora chegou.',

        'Não se deve ouvir, sem exame, quem diz que nunca se deve fazer violência à própria vida e que esperar a morte é único mandamento. Quem só espera também está sob o poder da fortuna. Às vezes o melhor é a saída escolhida. Sócrates podia prolongar o jejum e esperar; preferiu o veneno. Catão, ferido, podia ser tratado; preferiu a própria mão.',

        'Olha os gladiadores: mesmo na arena, há quem, sem esperança de graça, encontre um modo de morrer. Nós, que pensamos a liberdade, teremos menos coragem do que eles? A natureza não nos encerrou: deu-nos uma só entrada na vida, mas muitas saídas.',

        'Não digo que se deva sempre buscar a morte; digo que se deve sempre estar pronto. A vida, como a ceia, não se avalia pelo número de pratos, mas pela graça dos convivas e pela harmonia do fim. Quem viveu bem pode partir; quem vive mal, mesmo que adie, não ganha vida — só prolonga a morte. Vale.',
      ],
    },
  ],
}
