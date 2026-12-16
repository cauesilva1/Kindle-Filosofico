import type { Work } from '../types'

const SOURCE =
  'Adaptação em português a partir de originais e traduções em domínio público (não usa edições comerciais modernas).'

export const plataoApologia: Work = {
  id: 'platao-apologia',
  authorId: 'platao',
  title: 'Apologia de Sócrates',
  trail: 2,
  order: 6,
  sourceNote: SOURCE,
  passages: [
    {
      id: 'platao-apologia-p01',
      workId: 'platao-apologia',
      title: 'Abertura da defesa — o oráculo e a missão',
      estimatedMinutes: 32,
      questionBefore:
        'Já foste julgado pela opinião pública por algo que consideravas justo? Como reagieste?',
      questionAfter:
        'Há alguma “voz” interior (ou princípio) que você sente dever obedecer mesmo sob pressão?',
      paragraphs: [
        'Como vos impressionastes, ó homens de Atenas, com as palavras dos meus acusadores, não sei; eu, porém, quase me esqueci de mim mesmo, tão persuasivamente falavam. Contudo, quase nada do que disseram é verdade. De tantas mentiras, uma sobretudo me espantou: quando disseram que deveis precaver-vos para não serdes enganados por mim, porque sou hábil no falar. Pois o mais desavergonhado foi não se envergonharem de serem logo refutados por mim, quando eu me mostrar de modo algum hábil orador — a menos que chamem hábil orador a quem diz a verdade.',

        'Eu, portanto, ó homens de Atenas, peço-vos e rogo-vos: se me ouvirdes defender-me com as mesmas palavras com que costumo falar na ágora, junto às bancas, onde muitos de vós me ouvistes, e em outros lugares, não vos espanteis nem faças tumulto por isso. Pois é assim: agora, aos setenta anos, pela primeira vez compareço perante um tribunal; a linguagem daqui é-me estranha.',

        'Consideremos, pois, desde o princípio, qual é a acusação de que nasceu a má fama, pela qual Méleto também me processou. Que diziam os caluniadores? É preciso ler a acusação deles, como se fosse de acusadores juramentados: “Sócrates comete injustiça e intromete-se, investigando as coisas sob a terra e as celestes, e fazendo a razão mais fraca parecer a mais forte, e ensinando aos outros estas mesmas coisas.”',

        'É isto, ó homens de Atenas. E vós mesmos vistes estas coisas na comédia de Aristófanes: um certo Sócrates ali levado de um lado para outro, dizendo que anda pelo ar e dizendo muitas outras tolices de que nada entendo. Não digo isto para desprezar tal ciência, se alguém é sábio nestas coisas — oxalá eu não seja acusado por Méleto de tão grandes causas! — mas, ó homens de Atenas, destas coisas não participo.',

        'Talvez algum de vós objete: “Mas, Sócrates, qual é a tua ocupação? Donde nasceram estas calúnias? Pois certamente, se nada fizesses de mais extraordinário do que os outros, não terias esta fama e estes discursos.” Quem assim fala parece-me ter razão. Ouvi, pois, o que me aconteceu — ainda que a alguns de vós pareça brincadeira.',

        'Chamo por testemunha o deus de Delfos. Conheceis Querefonte. Foi meu companheiro desde a juventude, e companheiro também da vossa democracia, e comvosco partiu para o exílio e convosco regressou. E sabeis como era Querefonte, quão impetuoso em tudo o que empreendia. Certa vez, indo a Delfos, ousou perguntar ao oráculo — e, peço-vos, não faças tumulto, ó homens — se havia alguém mais sábio do que eu. A Pitonisa respondeu que não havia ninguém mais sábio.',

        'Quando ouvi isto, reflitirei assim: “Que diz o deus, e que enigma propõe? Pois eu, de mim, sei que não sou sábio, nem muito nem pouco. Que quer então dizer, ao afirmar que sou o mais sábio? Pois certamente não mente; não lhe é lícito.” E por muito tempo fiquei em dúvida sobre o que queria dizer. Depois, a custo, voltei-me a uma investigação deste gênero.',
      ],
    },
    {
      id: 'platao-apologia-p02',
      workId: 'platao-apologia',
      title: 'Meio da defesa — a ignorância sábia',
      estimatedMinutes: 32,
      questionBefore:
        'Em que área da vida você já se descobriu menos sábio do que imaginava?',
      questionAfter:
        'Onde você poderia praticar mais exame — de si, das opiniões recebidas, das “autoridades”?',
      paragraphs: [
        'Fui a um daqueles que pareciam sábios, a fim de, se possível, refutar o oráculo e mostrar-lhe: “Este é mais sábio do que eu, e tu dizias que eu o era.” Examinando este homem — não preciso dizer o nome; era um dos políticos —, e conversando com ele, pareceu-me que este homem parecia sábio a muitos outros e sobretudo a si mesmo, mas não o era. Em seguida tentei mostrar-lhe que pensava ser sábio, mas não era. Daí tornei-me odioso a ele e a muitos dos presentes.',

        'Ao retirar-me, reflitirei comigo mesmo: “Sou mais sábio do que este homem. Pois é provável que nenhum de nós saiba nada de belo e bom; mas este pensa saber algo, não sabendo, ao passo que eu, como não sei, também não penso saber. Parece, pois, que sou um pouco mais sábio do que ele nisto: o que não sei, também não penso saber.”',

        'Dali fui a outro, um daqueles que pareciam ainda mais sábios, e as mesmas coisas me aconteceram; e também aí tornei-me odioso a ele e a muitos outros. Depois disto, já ia a um e a outro, percebendo com dor e temor que me tornava odioso; contudo, parecia-me necessário ter a missão do deus na mais alta conta.',

        'É preciso que vos diga as minhas andanças, como de certos trabalhos que suportei para que o oráculo se tornasse irrefutável para mim. Depois dos políticos, fui aos poetas — aos de tragédia, aos de ditirambo e aos outros —, a fim de ali me apanhar em flagrante de ser mais ignorante do que eles. Tomando os seus poemas que me pareciam mais elaborados, perguntava-lhes o que queriam dizer, para também aprender algo com eles.',

        'Envergonho-me de vos dizer a verdade, ó homens; contudo, deve ser dita. Por assim dizer, quase todos os presentes falariam melhor do que eles sobre aquilo que eles próprios tinham composto. Em pouco tempo reconheci também acerca dos poetas que não compõem por sabedoria, mas por alguma natureza e entusiasmo, como os adivinhos e os profetas: também estes dizem muitas coisas belas, mas nada sabem do que dizem.',

        'Por fim, fui aos artífices. Pois tinha consciência de nada saber, por assim dizer, e sabia que encontraria neles o conhecimento de muitas e belas coisas. E nisto não me enganei: sabiam o que eu não sabia, e nisso eram mais sábios do que eu. Mas, ó homens de Atenas, os bons artífices também me pareceram ter o mesmo defeito dos poetas: por exercerem bem a sua arte, cada um julgava-se sabedor também das outras coisas, as mais importantes — e este erro ofuscava aquela sabedoria.',

        'Assim, em nome do oráculo, perguntava a mim mesmo se preferiria ser como sou — sem a sabedoria deles nem a ignorância — ou ter ambas as coisas como eles. Respondi a mim e ao oráculo que me aproveitava ser como sou.',
      ],
    },
    {
      id: 'platao-apologia-p03',
      workId: 'platao-apologia',
      title: 'Encerramento — a morte e o bem da alma',
      estimatedMinutes: 30,
      questionBefore:
        'O que você temeria mais: a morte, ou viver traindo aquilo que considera justo?',
      questionAfter:
        'Se tivesse de “prestar contas” da própria alma, o que cuidaria primeiro a partir de hoje?',
      paragraphs: [
        'Talvez alguém diga: “Não te envergonhas, Sócrates, de te teres dedicado a tal ocupação, da qual agora corres o risco de morrer?” Eu, a este, responderia com justa razão: “Não falas bem, homem, se pensas que um homem que tem algum valor deve calcular o risco de viver ou morrer, e não antes isto apenas: se age justa ou injustamente, e se as suas obras são de homem bom ou mau.”',

        'Pois, segundo o teu raciocínio, seriam desprezíveis todos os semideuses que em Troia morreram, e especialmente o filho de Tétis, que tanto desprezou o perigo diante do que era vergonhoso, que, quando a mãe lhe disse, desejoso de matar Heitor: “Filho, se vingares a morte do companheiro Pátroclo e matares Heitor, tu mesmo morrerás” — ele, ouvindo isto, fez pouco da morte e do perigo, temendo muito mais viver como covarde e não vingar os amigos.',

        'Assim também eu, ó homens de Atenas: onde alguém se postou, julgando ser o melhor, ou onde foi postado por um chefe, aí deve, parece-me, permanecer e correr o risco, sem levar em conta a morte nem nenhuma outra coisa antes da desonra. Eu, pois, teria feito coisas terríveis, ó homens de Atenas, se, quando os chefes que vós elegestes me ordenaram em Potideia, em Anfípolis e em Délio, então permaneci onde eles me postaram e corri o risco de morrer como qualquer outro, e agora, quando o deus me ordena, como eu pensei e interpretei, que devo viver filosofando e examinando a mim mesmo e aos outros, eu, por medo da morte ou de qualquer outra coisa, abandonasse a ordem.',

        'Temer a morte, ó homens, não é outra coisa senão parecer ser sábio sem o ser: é parecer saber o que não se sabe. Pois ninguém sabe se a morte não é o maior de todos os bens para o homem; e temem-na como se soubessem bem que é o maior dos males. E isto não é a mais censurável ignorância: pensar saber o que não se sabe?',

        'Nisto, ó homens, talvez eu difira da maioria dos homens; e se dissesse que sou mais sábio em alguma coisa, seria nisto: que, não sabendo suficientemente sobre as coisas no Hades, também não penso saber. Mas fazer injustiça e desobedecer ao melhor, quer seja deus quer homem, isto sei que é mau e vergonhoso. Portanto, diante dos males que sei serem males, nunca temerei nem fugirei daquilo que não sei se porventura não é um bem.',

        'E agora, ó homens que me condenastes, desejo predizer-vos o que se seguirá. Pois já estou no ponto em que os homens sobretudo profetizam: quando estão para morrer. Digo-vos, ó homens que me matastes, que logo após a minha morte vos sobrevirá uma pena muito mais dura, por Zeus, do que aquela com que me matastes. Pois agora fizestes isto pensando que vos libertaríeis de prestar contas da vida; mas acontecerá bem o contrário, como eu vos digo. Serão mais os que vos examinarão, os quais agora eu continha, e vós não o percebíeis.',

        'Mas já é hora de partirmos: eu para morrer, vós para viver. Qual de nós vai para o melhor, é oculto a todos, exceto ao deus.',
      ],
    },
  ],
}
