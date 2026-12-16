import type { Work } from '../types'

const SOURCE =
  'Adaptação em português a partir de originais e traduções em domínio público (não usa edições comerciais modernas).'

export const epictetoManual: Work = {
  id: 'epicteto-enchiridion',
  authorId: 'epicteto',
  title: 'Manual (Enchirídion)',
  trail: 1,
  order: 1,
  sourceNote: SOURCE,
  passages: [
    {
      id: 'epicteto-enchiridion-i-v',
      workId: 'epicteto-enchiridion',
      title: 'Capítulos I–V',
      estimatedMinutes: 30,
      questionBefore:
        'Antes de ler: o que você costuma tratar como “seu” — e o que, na prática, escapa ao seu controle?',
      questionAfter:
        'Depois desta leitura: em que situação recente você confundiu impressão com fato?',
      paragraphs: [
        'I. Das coisas que existem, umas estão em nosso poder; outras não. Em nosso poder estão a opinião, o impulso, o desejo, a aversão — em uma palavra, tudo o que é nosso fazer. Não estão em nosso poder o corpo, a propriedade, a reputação, os cargos — em uma palavra, tudo o que não é nosso fazer.',

        'As coisas que estão em nosso poder são por natureza livres, sem impedimento, sem obstáculo; as que não estão em nosso poder são fracas, escravas, sujeitas a impedimento, alheias.',

        'Lembra-te, pois: se tomares por livre o que por natureza é escravo, e por próprio o que é alheio, serás estorvado, afligido, perturbado, e censurarás deuses e homens. Mas se tomares por teu apenas o que é teu, e o alheio como alheio, ninguém jamais te constrangerá, ninguém te impedirá; não censurarás ninguém, não acusarás ninguém, não farás nada contra a vontade, ninguém te fará mal, não terás inimigo — pois nada de nocivo te atingirá.',

        'Assim, se aspiras a coisas tão grandes, lembra-te de que não basta um esforço moderado: é preciso abandonar por completo algumas coisas e, por enquanto, adiar outras. Se quiseres ao mesmo tempo esses bens e também cargos e riquezas, talvez nem estes últimos obtenhas, por buscares também os primeiros; e certamente falharás naqueles bens que, só eles, trazem liberdade e felicidade.',

        'Portanto, diante de toda impressão penosa, exercita-te a dizer de imediato: “És apenas uma impressão, e de modo algum a coisa que aparentas ser.” Em seguida examina-a e põe-na à prova pelas regras que tens — primeiro e sobretudo por esta: diz respeito às coisas que estão em nosso poder, ou às que não estão? E se for das que não estão em nosso poder, tem à mão a resposta: “Nada é para mim.”',

        'II. Lembra-te de que o desejo promete a obtenção daquilo que se deseja, e a aversão promete não cair naquilo de que se foge; e que quem falha no desejo é infeliz, e quem cai naquilo de que foge é desventurado. Se, pois, só evitares entre as coisas que estão em teu poder as que são contra a natureza, não cairás em nenhuma das que evitas. Mas se evitares a doença, a morte ou a pobreza, serás desventurado.',

        'Retira, pois, a aversão de tudo o que não está em nosso poder e transfere-a para as coisas que, estando em nosso poder, são contra a natureza. Quanto ao desejo, por enquanto suspende-o por completo. Pois se desejares algo que não está em nosso poder, necessariamente serás infeliz; e das coisas que estão em nosso poder, e que seria belo desejar, nenhuma ainda está ao teu alcance. Usa apenas o impulso e a recusa — com leveza, com reserva, sem esforço.',

        'III. Em relação a cada coisa que te deleita, ou de que te serves, ou que amas, lembra-te de dizer que espécie de coisa é, começando pelas mais pequenas. Se amas um vaso de barro, diz: “Amo um vaso de barro.” Pois se ele se quebrar, não te perturbarás. Se beijas teu filho ou tua mulher, diz que beijas um ser humano — pois se morrer, não te perturbarás.',

        'IV. Quando estás prestes a empreender alguma ação, representa a ti mesmo o que ela é. Se fores banhar-te, representa o que acontece nos banhos: uns respingam, outros empurram, outros insultam, outros roubam. Assim procederás com mais segurança à ação, dizendo de imediato: “Quero banhar-me — e quero manter minha escolha em conformidade com a natureza.” E faz o mesmo em cada ação. Pois assim, se ocorrer algum obstáculo ao banho, terás à mão: “Mas eu não queria só isto; queria também manter minha escolha em conformidade com a natureza. Não a manterei se me irritar com o que acontece.”',

        'V. Os homens não são perturbados pelas coisas, mas pelas opiniões que têm sobre as coisas. Por exemplo, a morte não é terrível — senão também a Sócrates teria parecido terrível —; o terrível é a opinião de que a morte é terrível. Quando, pois, formos impedidos, ou perturbados, ou afligidos, nunca atribuamos a culpa a outro, mas a nós mesmos — isto é, às nossas opiniões. É próprio de quem não foi educado culpar os outros pelo que ele próprio faz mal; de quem começou a ser educado, culpar a si mesmo; de quem foi educado, não culpar nem a outro nem a si mesmo.',
      ],
    },
    {
      id: 'epicteto-enchiridion-p02',
      workId: 'epicteto-enchiridion',
      title: 'Capítulos VI–XV',
      estimatedMinutes: 32,
      questionBefore:
        'O que, hoje, você trata como “seu bem” — cargo, elogio, corpo — e quanto disso realmente depende de você?',
      questionAfter:
        'Qual desejo externo você poderia suspender por uma semana, só para observar o efeito?',
      paragraphs: [
        'VI. Não te orgulhes de nenhuma excelência que não seja tua. Se um cavalo se orgulhasse dizendo “sou belo”, seria tolerável; mas quando te orgulhas e dizes “tenho um belo cavalo”, saibas que te orgulhas da excelência de um cavalo. Que é, então, teu? O uso das impressões. Assim, quando no uso das impressões te conduzires segundo a natureza, então poderás orgulhar-te — pois então te orgulharás de um bem que é teu.',

        'VII. Como numa viagem, se o navio aportou, podes sair buscar água e, pelo caminho, apanhar um marisco ou um bolbo; mas é preciso ter a mente no navio e voltar-te com frequência, para que o piloto não chame e fiques para trás. Assim também na vida: se, em vez de um marisco e um bolbo, te for dada mulher e filho, nada impede que os tenhas; mas se o piloto chamar, corre ao navio, deixando tudo, sem olhar para trás. E se fores velho, não te afastes longe do navio, para não ficarem a te procurar quando fores chamado.',

        'VIII. Não peças que os acontecimentos sucedam como queres; deseja antes que sucedam como sucedem — e terás serenidade.',

        'IX. A doença é um impedimento do corpo, mas não da escolha — a menos que esta o permita. A claudicação é um impedimento da perna, não da escolha. Diz isto a propósito de cada obstáculo: descobrirás que é impedimento de outra coisa, não de ti.',

        'X. Em cada ocorrência, lembra-te de voltar-te a ti mesmo e perguntar que poder tens para usá-la. Se vires um belo jovem ou uma bela jovem, encontrarás o poder da continência; se o trabalho for penoso, encontrarás a resistência; se houver ultraje, encontrarás a paciência. Assim acostumado, as impressões não te arrastarão.',

        'XI. Nunca digas de coisa alguma “perdi”; diz “devolvi”. Morreu teu filho? Foi devolvido. Morreu tua mulher? Foi devolvida. “Foi-me roubada a terra.” Também esta foi devolvida. “Mas quem a tirou é mau.” Que te importa por meio de quem o Doador a reclamou? Enquanto te for dada, cuida dela como de coisa alheia — como os viajantes cuidam da estalagem.',

        'XII. Se queres progredir, deixa de lado raciocínios como estes: “Se negligenciar meus negócios, não terei com que viver”; “Se não castigar o escravo, ele será mau.” É melhor morrer de fome, sem aflição e sem medo, do que viver na abundância com perturbações. É melhor que o escravo seja mau do que tu sejas infeliz. Começa, pois, pelas coisas pequenas. Derramou-se o azeite? Roubaram o vinho? Diz: “É o preço da serenidade; é o preço da impassibilidade.” Nada se obtém de graça. Quando chamares o escravo, lembra-te de que ele pode não atender — e, se atender, pode não fazer o que queres. Mas ele não tem tanto poder que te faça inquieto.',

        'XIII. Se queres progredir, resigna-te a parecer tolo e néscio em relação às coisas externas; não queiras parecer sabedor em nada. E se te parecerem alguém, desconfia de ti mesmo. Pois saibas que não é fácil guardar a escolha em conformidade com a natureza e, ao mesmo tempo, as coisas externas: cuidando de uma, necessariamente negligenciarás a outra.',

        'XIV. Se quiseres que teus filhos, tua mulher e teus amigos vivam para sempre, és néscio: queres que as coisas que não estão em teu poder estejam em teu poder, e que o alheio seja teu. Assim também, se quiseres que o escravo não erre, és tolo: queres que o vício não seja vício, mas outra coisa. Mas se quiseres não falhar no que desejas, isso podes. Exercita, pois, o que podes. O senhor de cada um é aquele que tem poder sobre as coisas que esse alguém quer ou não quer, para dá-las ou tirá-las. Quem quiser ser livre, que não queira nem evite nada do que depende de outros; senão, necessariamente será escravo.',

        'XV. Lembra-te de te conduzir na vida como num banquete. Trouxeram-te algo? Estende a mão e toma com moderação. Passou adiante? Não o retenhas. Ainda não veio? Não estendas o desejo à frente; espera que chegue até ti. Assim com os filhos, assim com a mulher, assim com os cargos, assim com as riquezas — e serás digno de sentar-te à mesa dos deuses. Mas se não tomares o que te é posto, e o desprezares, então não só partilharás o banquete dos deuses, mas também o império deles. Pois assim agiram Diógenes, Heráclito e homens semelhantes — e por isso foram e são com razão chamados divinos.',
      ],
    },
    {
      id: 'epicteto-enchiridion-p03',
      workId: 'epicteto-enchiridion',
      title: 'Capítulos XVI–XXIX',
      estimatedMinutes: 35,
      questionBefore:
        'Quando alguém sofre perto de você, você costuma absorver a dor — ou distinguir o que é deles e o que é seu julgamento?',
      questionAfter:
        'Em que “papel” da vida (pai, colega, cidadão) você poderia agir com mais consciência desta semana?',
      paragraphs: [
        'XVI. Quando vires alguém a chorar de dor, porque o filho partiu ou porque perdeu o que tinha, cuida de não seres arrebatado pela impressão de que os males exteriores o atingem; mas distingue de imediato em ti mesmo e diz: “Não é o acontecimento que o aflige — pois a outro não aflige —; é a opinião.” Contudo, quanto às palavras, não hesites em acomodar-te a ele e, se for o caso, gemer com ele; mas cuida de não gemeres também por dentro.',

        'XVII. Lembra-te de que és ator de um drama, do qual o autor escolheu o papel. Se for curto, curto; se longo, longo. Se quiser que representes um mendigo, representa-o também com habilidade; o mesmo se for um coxo, um magistrado, um particular. Pois isto é teu: representar bem o papel que te foi dado; escolhê-lo cabe a outro.',

        'XVIII. Quando um corvo grasnar de mau agouro, não te deixes arrebatar pela impressão; distingue de imediato e diz em ti mesmo: “Nada disso é presságio para mim; é-o para meu corpo, para meus bens, para minha reputação, para meus filhos ou minha mulher. Para mim, todos os presságios são favoráveis, se eu quiser — pois, qualquer que seja o resultado, está em mim tirar dele proveito.”',

        'XIX. Podes ser invencível se não entrares em nenhuma disputa em que a vitória não dependa de ti. Cuida de não pareceres, quando vires alguém honrado ou poderoso ou de outra forma afortunado, ser levado pela impressão a invejá-lo. Pois se a essência do bem está no que depende de nós, não há lugar para inveja nem ciúme. Tu mesmo não querrás ser estratego, nem pretôr, nem cônsul, mas livre. E há um único caminho para isso: desprezar o que não depende de nós.',

        'XX. Lembra-te de que não é quem te insulta ou te fere que te ultraja, mas a opinião de que essas pessoas te ultrajam. Quando, pois, alguém te irritar, saibas que foi teu julgamento que te irritou. Tenta, portanto, antes de tudo, não seres arrebatado pela impressão; pois se ganhares tempo e atraso, mais facilmente te dominarás.',

        'XXI. Que a morte, o exílio e tudo o que parece terrível estejam diante dos teus olhos cada dia — sobretudo a morte; e nunca terás pensamento baixo, nem desejarás nada em excesso.',

        'XXII. Se desejas filosofia, prepara-te desde já para seres ridicularizado, para que muitos escarneçam de ti e digam: “De súbito nos veio um filósofo!” e “Donde nos veio este ar de superioridade?” Tu, porém, não tenhas ar de superioridade; apega-te ao que te parece o melhor, como alguém a quem Deus colocou nesse posto. E lembra-te: se permaneceres nesses mesmos princípios, os que antes te ridicularizavam depois te admirarão; mas se fores vencido por eles, receberás duplo ridículo.',

        'XXIII. Se alguma vez te acontecer de te voltares para as coisas externas, querendo agradar a alguém, saibas que perdeste a tua constituição. Contenta-te, pois, em ser filósofo em tudo; e se quiseres também parecer, basta a ti mesmo — e será suficiente.',

        'XXIV. Que estes raciocínios não te aflijam: “Viverei sem honra e não serei ninguém em parte alguma.” Pois se a falta de honra é um mal, não podes estar no mal por causa de outro, mais do que na vergonha. É acaso obra tua obteres um cargo ou seres convidado a um banquete? De modo algum. Como, então, isso ainda é falta de honra? E como serás “ninguém em parte alguma”, se deves ser alguém apenas nas coisas que estão em teu poder — nas quais te é possível ser da maior importância?',

        'Mas os teus amigos ficarão sem auxílio? Que queres dizer com “sem auxílio”? Não receberão de ti dinheiro; e tu não os farás cidadãos romanos. Quem te disse que estas coisas estão entre as que dependem de nós, e não são alheias? E quem pode dar a outro o que ele próprio não tem? “Adquire, pois”, dizem, “para que nós também tenhamos.” Se posso adquirir guardando o homem de bem, a fidelidade e a grandeza de alma, mostra-me o caminho e adquirirei. Mas se exigis que eu perca os bens que são meus, para que vós obtenhais coisas que não são bens, vede vós mesmos quão injustos e insensatos sois.',

        'XXV. Alguém foi preferido a ti num banquete, ou na saudação, ou no conselho? Se estas coisas são bens, deve alegrar-te que ele as tenha obtido; se são males, não te aflijas por não as teres obtido. Lembra-te de que, se não fizeres as mesmas coisas para obter o que não depende de nós, não podes merecer o mesmo. Pois como pode quem não frequenta a porta de alguém, quem não o acompanha, quem não o elogia, ter o mesmo que quem faz essas coisas? És injusto e insaciável se, sem pagar o preço pelo qual se vendem essas coisas, quiseres recebê-las de graça.',

        'XXVI. A vontade da natureza pode-se aprender a partir daquilo em que não diferimos uns dos outros. Por exemplo: quando o escravo do vizinho quebra um copo, estamos logo prontos a dizer: “São coisas que acontecem.” Saibas, pois, que, quando o teu também se quebrar, deves ser o mesmo que eras quando o do outro se quebrou. Aplica isto também às coisas maiores. Morreu o filho ou a mulher de outro? Não há quem não diga: “É humano.” Mas quando o próprio filho morre, logo: “Ai de mim! Infeliz de mim!” Deveria, porém, lembrar-se do que sentimos quando ouvimos o mesmo de outros.',

        'XXVII. Assim como um alvo não se põe para se errar, assim a natureza do mal não existe no universo.',

        'XXVIII. Se alguém entregasse o teu corpo a quem quer que encontrasse, indignar-te-ias; e tu próprio entregas a tua mente a quem quer que seja, para que, se te insultar, ela se perturbe e se confunda — e não te envergonhas disso?',

        'XXIX. Em cada ação, considera o que a precede e o que a segue, e então empreende-a. Se não o fizeres, no começo agirás com entusiasmo, porque não pensaste no que se segue; mas depois, quando aparecerem algumas dificuldades, abandonarás vergonhosamente. Queres vencer em Olímpia? Também eu, pelos deuses — pois é belo. Mas considera o que precede e o que segue, e então empreende a ação. É preciso submeter-se à disciplina, alimentar-se sob regime, abster-se de guloseimas, exercitar-se na hora marcada, no calor, no frio, não beber água fria nem vinho à vontade; em suma, entregar-se ao treinador como a um médico. Depois, no combate, às vezes ferir a mão, torcer o tornozelo, engolir muita poeira, às vezes ser açoitado e, depois de tudo isso, ser vencido.',

        'Quando tiveres considerado isto, se ainda quiseres, vai aos jogos. Se não, comportar-te-ás como as crianças, que ora brincam de lutadores, ora de gladiadores, ora tocam trombeta, ora representam tragédia. Assim também tu: agora atleta, agora gladiador, depois filósofo, depois orador — mas com a alma inteira, nada. Como o macaco, imitas tudo o que vês, e uma coisa após outra te agrada. Pois não abordaste nada com reflexão nem após exame, mas ao acaso e com desejo frio.',
      ],
    },
    {
      id: 'epicteto-enchiridion-p04',
      workId: 'epicteto-enchiridion',
      title: 'Capítulos XXX–LIII',
      estimatedMinutes: 35,
      questionBefore:
        'Que deveres (de filho, amigo, cidadão) você reconhece — e quais costuma negligenciar quando o humor piora?',
      questionAfter:
        'Qual máxima deste Manual você levaria escrita “à mão”, para o próximo dia difícil?',
      paragraphs: [
        'XXX. Os deveres medem-se em geral pelas relações. É pai: nisto está ordenado cuidar, ceder em tudo, tolerar se insultar, se bater. “Mas é mau pai.” Acaso foste ligado por natureza a um bom pai? Não, mas a um pai. “Meu irmão me trata mal.” Mantém, pois, a tua relação para com ele; não consideres o que ele faz, mas o que tu tens de fazer para teres a tua escolha em conformidade com a natureza. Pois outro não te fará dano, se tu não quiseres; serás danificado quando julgares que és danificado. Assim encontrarás o dever do vizinho, do cidadão, do estratego, se te acostumares a considerar as relações.',

        'XXXI. Quanto à piedade para com os deuses, saibas que o principal é ter sobre eles opiniões corretas — que existem e administram o universo bem e justamente — e ter-te disposto a obedecer-lhes, a ceder a tudo o que acontece e a segui-lo de bom grado, como cumprido pela melhor inteligência. Assim nunca censurarás os deuses nem te queixarás de ser negligenciado por eles. Não é possível que isso aconteça de outro modo senão retirando o bem e o mal das coisas que não dependem de nós e colocando-o apenas nas que dependem. Pois se tomares qualquer das coisas alheias por bem ou mal, é necessário que, quando falhes no que queres e caias no que não queres, censures os responsáveis.',

        'XXXII. Quando fores aos oráculos, lembra-te de que não sabes o que acontecerá e vais para saber de alguém que o anuncia; mas se és filósofo, já foste para saber o que é. Pois se é algo que não depende de nós, é necessário que não seja nem bem nem mal. Não leves, pois, aos deuses desejo ou aversão — senão aproximar-te-ás com tremor. Mas como a quem aconselha, assim também aos deuses: e o resto, uma vez dado o conselho, lembra-te de quem são os conselheiros e a quem desprezarás se não obedeceres.',

        'XXXIII. Propõe a ti mesmo desde já um caráter e um modelo, a que te aterás sozinho e em companhia. E silencia a maior parte do tempo; ou fala o necessário, e em poucas palavras. Raras vezes, quando a ocasião o pedir, fala — mas não de coisas vulgares: não de gladiadores, nem de corridas de cavalos, nem de atletas, nem de comidas ou bebidas, assuntos de todos os dias; e sobretudo não de pessoas, nem culpando, nem louvando, nem comparando.',

        'Se puderes, leva com as tuas conversas as dos companheiros para o que convém. Se estiveres entre estranhos, cala. Não rias muito, nem de muitas coisas, nem sem freio. Recusa o juramento, se puderes, de todo; se não, na medida do possível. Evita banquetes com estranhos e com os vulgares. Se alguma vez a ocasião o pedir, tem atenção para não caíres na vulgaridade. Pois saibas que, se o companheiro estiver sujo, necessariamente se sujarão também os que com ele se misturam, mesmo que estejam limpos.',

        'Quanto ao corpo, toma apenas o necessário: alimento, bebida, vestuário, casa, serviço. Afasta tudo o que é para ostentação ou luxo. Quanto à pureza antes do casamento, na medida do possível, guarda-a; e quem a guarda, que não seja importuno nem censure os que não a guardam, nem se vanglorie de guardar. Se te disserem que alguém fala mal de ti, não te defendas do que foi dito, mas responde: “Certamente ignorava os outros meus defeitos; senão não teria falado só destes.”',

        'XXXIV. Se alguma impressão de prazer se apresentar, guarda-te como com as outras; espera um pouco; deixa-te um intervalo. Depois recorda as duas épocas: aquela em que gozarás o prazer e aquela, depois do gozo, em que te arrependerás e te censurarás; e opõe a isto quão te alegrarás e te louvarás se te abstiveres. Se te parecer oportuno fazê-lo, atende à sedução e à vitória e ao regozijo que se segue.',

        'XXXV. Quando fizeres algo que decidiste dever ser feito, nunca evites ser visto a fazê-lo, mesmo que o vulgo vá formar sobre isso alguma opinião estranha. Pois se não o fazes corretamente, evita o ato mesmo; se o fazes corretamente, por que temes os que te censurarão injustamente?',

        'XXXVI. Assim como as proposições “É dia” e “É noite” têm grande valor para uma disjunção completa, mas para uma conjunção nenhum, assim também, no banquete, tomar a maior porção pode ter valor para o corpo, mas nenhum para a manutenção da sociabilidade como deve ser. Quando, pois, comes com outro, lembra-te não só do valor das iguarias para o corpo, mas também do respeito ao anfitrião.',

        'XXXVIII. Assim como, no caminhar, atentas para não pisares num prego ou torceres o pé, assim atenta para não prejudicares a tua parte dirigente. Se observarmos isto em cada ação, procederemos com mais segurança.',

        'XLI. É sinal de incapacidade demorar-se muito nas coisas relativas ao corpo — no exercício longo, no comer, no beber, nas outras funções corporais. Estas devem ser feitas de passagem; toda a atenção deve ir para a mente.',

        'XLIII. Cada coisa tem duas asas, por uma das quais se pode carregar, pela outra não. Se o teu irmão te trata mal, não o agarres por aí — que ele te trata mal, pois essa é a asa pela qual não se carrega — mas antes pela outra: que é teu irmão, que fostes criados juntos; e então o agarrarás por onde se carrega.',

        'XLVI. De modo algum te digas filósofo, nem fales muito, perante os vulgares, dos princípios; mas age segundo os princípios. Por exemplo, num banquete não digas como se deve comer, mas come como se deve. Lembra-te de que Sócrates assim se abstinha de toda ostentação que, quando vinham ter com ele pedindo que os apresentasse a filósofos, ele os levava e os apresentava — tão pouco se ofendia de ser negligenciado.',

        'XLVIII. Posição e caráter do vulgar: nunca espera benefício ou dano de si mesmo, mas dos externos. Posição e caráter do filósofo: espera todo benefício e dano de si mesmo. Sinais de quem progride: a ninguém censura, a ninguém louva, a ninguém acusa, a ninguém acusa de si; de si mesmo, como de um inimigo e de um espião, nada diz. Quando é impedido ou estorvado, acusa a si mesmo. Se alguém o louva, ri por dentro do louvador; se o censura, não se defende.',

        'L. Quaisquer que sejam os princípios propostos, como se fossem leis, permanece neles; e se te preocupares com o que alguém dirá de ti, saibas que aquele que disse “a partir de amanhã começarei” já adiou. Este é o caráter do vulgar: nunca espera benefício ou dano de si, mas de fora. Este o do filósofo: todo benefício e dano de si.',

        'LII. O primeiro e mais necessário lugar na filosofia é o uso dos princípios — por exemplo: não mentir. O segundo é a demonstração — por exemplo: por que não se deve mentir. O terceiro é o que confirma e articula estes — por exemplo: por que isto é demonstração. O terceiro lugar é necessário por causa do segundo, e o segundo por causa do primeiro; mas o mais necessário, e aquele em que se deve descansar, é o primeiro. Nós, porém, fazemos o contrário: demoramo-nos no terceiro lugar e nele gastamos todo o empenho; do primeiro negligenciamos por completo. Por isso mentimos, mas temos pronta a demonstração de que não se deve mentir.',

        'LIII. Em toda ocasião, tem à mão estas máximas: “Conduze-me, Zeus, e tu, Destino, aonde quer que eu tenha sido por vós destinado. Seguir-vos-ei prontamente; e se, não querendo, me tornar mau, nem por isso vos seguirei menos.” “Quem cede com elegância ao necessário, contamos sábio e conhecedor das coisas divinas.” “E, ó Críton, se assim agrada aos deuses, assim seja.” “Ânito e Méleto podem matar-me, mas não podem fazer-me mal.”',
      ],
    },
  ],
}
