import type { Work } from '../types'

const SOURCE =
  'Texto em inglês, tradução em domínio público (EUA). Sem paráfrase. Tradutor: George Long (1862). Project Gutenberg eBook 15877. Detalhes em FONTES.txt.'

export const marcoAurelioMeditacoes: Work = {
  id: 'marco-aurelio-meditacoes',
  authorId: 'marco-aurelio',
  title: 'Meditações',
  trail: 1,
  order: 2,
  sourceNote: SOURCE,
  passages: [
    {
      id: 'marco-aurelio-meditacoes-p01',
      workId: 'marco-aurelio-meditacoes',
      title: 'Livro II — Ao despertar',
      estimatedMinutes: 28,
      questionBefore:
        'Ao acordar, o que costuma ocupar primeiro a sua mente — tarefas, irritação, ou algum propósito?',
      questionAfter:
        'Qual frase deste livro você poderia repetir na próxima manhã difícil?',
      paragraphs: [
        'Begin the morning by saying to thyself, I shall meet with the busybody, the ungrateful, arrogant, deceitful, envious, unsocial. All these things happen to them by reason of their ignorance of what is good and evil. But I who have seen the nature of the good that it is beautiful, and of the bad that it is ugly, and the nature of him who does wrong, that it is akin to me; not [only] of the same blood or seed, but that it participates in [the same] intelligence and [the same] portion of the divinity, I can neither be injured by any of them, for no one can fix on me what is ugly, nor can I be angry with my kinsman, nor hate him. For we are made for co-operation, like feet, like hands, like eyelids, like the rows of the upper and lower teeth.[A] To act against one another, then, is contrary to nature; and it is acting against one another to be vexed and to turn away.',

        '2. Whatever this is that I am, it is a little flesh and breath, and the ruling part. Throw away thy books; no longer distract thyself: it is not allowed; but as if thou wast now dying, despise the flesh; it is blood and bones and network, a contexture of nerves, veins, and arteries. See the breath also, what kind of a thing it is; air, and not always the same, but every moment sent out and again sucked in. The third, then, is the ruling part; consider thus: Thou art an old man; no longer let this be a slave, no longer be pulled by the strings like a puppet to unsocial movements, no longer be either dissatisfied with thy present lot, or shrink from the future.',

        '3. All that is from the gods is full of providence. That which is from fortune is not separated from nature or without an interweaving and involution with the things which are ordered by providence. From thence all things flow; and there is besides necessity, and that which is for the advantage of the whole universe, of which thou art a part. But that is good for every part of nature which the nature of the whole brings, and what serves to maintain this nature. Now the universe is preserved, as by the changes of the elements so by the changes of things compounded of the elements. Let these principles be enough for thee; let them always be fixed opinions. But cast away the thirst after books, that thou mayest not die murmuring, but cheerfully, truly, and from thy heart thankful to the gods.',

        '4. Remember how long thou hast been putting off these things, and how often thou hast received an opportunity from the gods, and yet dost not use it. Thou must now at last perceive of what universe thou art a part, and of what administrator of the universe thy existence is an efflux, and that a limit of time is fixed for thee, which if thou dost not use for clearing away the clouds from thy mind, it will go and thou wilt go, and it will never return.',

        '5. Every moment think steadily as a Roman and a man to do what thou hast in hand with perfect and simple dignity, and feeling of affection, and freedom, and justice, and to give thyself relief from all other thoughts. And thou wilt give thyself relief if thou doest every act of thy life as if it were the last, laying aside all carelessness and passionate aversion from the commands of reason, and all hypocrisy, and self-love, and discontent with the portion which has been given to thee. Thou seest how few the things are, the which if a man lays hold of, he is able to live a life which flows in quiet, and is like the existence of the gods; for the gods on their part will require nothing more from him who observes these things.',

        '6. Do wrong[A] to thyself, do wrong to thyself, my soul; but thou wilt no longer have the opportunity of honoring thyself. Every man\'s life is sufficient.+ But thine is nearly finished, though thy soul reverences not itself, but places thy felicity in the souls of others.',

        '[A] Perhaps it should be, "thou art doing violence to thyself." [Greek: hybrizeis] not [Greek: hybrize].',

        '7. Do the things external which fall upon thee distract thee? Give thyself time to learn something new and good, and cease to be whirled around. But then thou must also avoid being carried about the other way; for those too are triflers who have wearied themselves in life by their activity, and yet have no object to which to direct every movement, and, in a word, all their thoughts.',
      ],
    },
    {
      id: 'marco-aurelio-meditacoes-p02',
      workId: 'marco-aurelio-meditacoes',
      title: 'Livro IV — Excertos',
      estimatedMinutes: 30,
      questionBefore:
        'Onde você busca “retiro” — viagens, distrações — quando na verdade precisa de recolhimento interior?',
      questionAfter:
        'Que pensamento repetido você poderia trocar por uma fórmula mais justa e serena?',
      paragraphs: [
        'That which rules within, when it is according to nature, is so affected with respect to the events which happened, that it always easily adapts itself to that which is possible and is presented to it. For it requires no definite material, but it moves towards its purpose,[A] under certain conditions, however; and it makes a material for itself out of that which opposes it, as fire lays hold of what falls into it, by which a small light would have been extinguished; but when the fire is strong, it soon appropriates to itself the matter which is heaped on it, and consumes it, and rises higher by means of this very material.',

        '[A] [Greek: pros tha hegoumena] literally "towards that which leads." The exact translation is doubtful. See Gataker\'s note.',

        '2. Let no act be done without a purpose, nor otherwise than according to the perfect principles of art.',

        '3. Men seek retreats for themselves, houses in the country, sea-shores, and mountains; and thou too art wont to desire such things very much. But this is altogether a mark of the most common sort of men, for it is in thy power whenever thou shalt choose to retire into thyself. For nowhere either with more quiet or more freedom from trouble does a man retire than into his own soul, particularly when he has within him such thoughts that by looking into them he is immediately in perfect tranquillity; and I affirm that tranquillity is nothing else than the good ordering of the mind. Constantly then give to thyself this retreat, and renew thyself; and let thy principles be brief and fundamental, which, as soon as thou shalt recur to them, will be sufficient to cleanse the soul completely, and to send thee back free from all discontent with the things to which thou returnest. For with what art thou discontented? With the badness of men? Recall to thy mind this conclusion, that rational animals exist for one another, and that to endure is a part of justice, and that men do wrong involuntarily; and consider how many already, after mutual enmity, suspicion, hatred, and fighting, have been stretched dead, reduced to ashes; and be quiet at last.--But perhaps thou art dissatisfied with that which is assigned to thee out of the universe.--Recall to thy recollection this alternative; either there is providence or atoms [fortuitous concurrence of things]; or remember the arguments by which it has been proved that the world is a kind of political community [and be quiet at last].--But perhaps corporeal things will still fasten upon thee.--Consider then further that the mind mingles not with the breath, whether moving gently or violently, when it has once drawn itself apart and discovered its own power, and think also of all that thou hast heard and assented to about pain and pleasure [and be quiet at last].--But perhaps the desire of the thing called fame will torment thee.--See how soon everything is forgotten, and look at the chaos of infinite time on each side of [the present], and the emptiness of applause, and the changeableness and want of judgment in those who pretend to give praise, and the narrowness of the space within which it is circumscribed [and be quiet at last]. For the whole earth is a point, and how small a nook in it is this thy dwelling, and how few are there in it, and what kind of people are they who will praise thee.',

        'This then remains: Remember to retire into this little territory of thy own,[A] and above all do not distract or strain thyself, but be free, and look at things as a man, as a human being, as a citizen, as a mortal. But among the things readiest to thy hand to which thou shalt turn, let there be these, which are two. One is that things do not touch the soul, for they are external and remain immovable; but our perturbations come only from the opinion which is within. The other is that all these things, which thou seest, change immediately and will no longer be; and constantly bear in mind how many of these changes thou hast already witnessed. The universe is transformation: life is opinion.',

        '[A] Tecum habita, noris quam sit tibi curta supellex.--_Perseus_, iv. 52.',

        '4. If our intellectual part is common, the reason also, in respect of which we are rational beings, is common: if this is so, common also is the reason which commands us what to do, and what not to do; if this is so, there is a common law also; if this is so, we are fellow-citizens; if this is so, we are members of some political community; if this is so, the world is in a manner a state.[A] For of what other common political community will any one say that the whole human race are members? And from thence, from this common political community, comes also our very intellectual faculty and reasoning faculty and our capacity for law; or whence do they come? For as my earthly part is a portion given to me from certain earth, and that which is watery from another element, and that which is hot and fiery from some peculiar source (for nothing comes out of that which is nothing, as nothing also returns to non-existence), so also the intellectual part comes from some source.',

        '5. Death is such as generation is, a mystery of nature; composition out of the same elements, and a decomposition into the same; and altogether not a thing of which any man should be ashamed, for it is not contrary to [the nature of] a reasonable animal, and not contrary to the reason of our constitution.',

        '6. It is natural that these things should be done by such persons, it is a matter of necessity; and if a man will not have it so, he will not allow the fig-tree to have juice. But by all means bear this in mind, that within a very short time both thou and he will be dead; and soon not even your names will be left behind.',

        '7. Take away thy opinion, and then there is taken away the complaint, "I have been harmed." Take away the complaint, "I have been harmed," and the harm is taken away.',
      ],
    },
    {
      id: 'marco-aurelio-meditacoes-p03',
      workId: 'marco-aurelio-meditacoes',
      title: 'Livro V — Excertos',
      estimatedMinutes: 28,
      questionBefore:
        'Quando o corpo pede “mais um pouco de cama”, o que costuma vencer — o conforto ou o dever do dia?',
      questionAfter:
        'Em que tarefa de hoje você pode agir “como planta humana”, cumprindo a própria natureza?',
      paragraphs: [
        'In the morning when thou risest unwillingly, let this thought be present,--I am rising to the work of a human being. Why then am I dissatisfied if I am going to do the things for which I exist and for which I was brought into the world? Or have I been made for this, to lie in the bed-clothes and keep myself warm?--But this is more pleasant.--Dost thou exist then to take thy pleasure, and not at all for action or exertion? Dost thou not see the little plants, the little birds, the ants, the spiders, the bees working together to put in order their several parts of the universe? And art thou unwilling to do the work of a human being, and dost thou not make haste to do that which, is according to thy nature? But it is necessary to take rest also.--It is necessary. However, Nature has fixed bounds to this too: she has fixed bounds to eating and drinking, and yet thou goest beyond these bounds, beyond what is sufficient; yet in thy acts it is not so, but thou stoppest short of what thou canst do. So thou lovest not thyself, for if thou didst, thou wouldst love thy nature and her will. But those who love their several arts exhaust themselves in working at them unwashed and without food; but thou valuest thy own nature less than the turner values the turning art, or the dancer the dancing art, or the lover of money values his money, or the vain-glorious man his little glory. And such men, when they have a violent affection to a thing, choose neither to eat nor to sleep rather than to perfect the things which they care for. But are the acts which concern society more vile in thy eyes and less worthy of thy labor?',

        '2. How easy it is to repel and to wipe away every impression which is troublesome or unsuitable, and immediately to be in all tranquillity.',

        '3. Judge every word and deed which are according to nature to be fit for thee; and be not diverted by the blame which follows from any people, nor by their words, but if a thing is good to be done or said, do not consider it unworthy of thee. For those persons have their peculiar leading principle and follow their peculiar movement; which things do not thou regard, but go straight on, following thy own nature and the common nature; and the way of both is one.',

        '4. I go through the things which happen according to nature until I shall fall and rest, breathing out my breath into that element out of which I daily draw it in, and falling upon that earth out of which my father collected the seed, and my mother the blood, and my nurse the milk; out of which during so many years I have been supplied with food and drink; which bears me when I tread on it and abuse it for so many purposes.',

        '5. Thou sayest, Men cannot admire the sharpness of thy wits.--Be it so: but there are many other things of which thou canst not say, I am not formed from them by nature. Show those qualities then which are altogether in thy power, sincerity, gravity, endurance of labor, aversion to pleasure, contentment with thy portion and with few things, benevolence, frankness, no love of superfluity, freedom from trifling, magnanimity. Dost thou not see how many qualities thou art immediately able to exhibit, in which there is no excuse of natural incapacity and unfitness, and yet thou still remainest voluntarily below the mark? or art thou compelled through being defectively furnished by nature to murmur, and to be stingy, and to flatter, and to find fault with thy poor body, and to try to please men, and to make great display, and to be so restless in thy mind? No, by the gods; but thou mightest have been delivered from these things long ago. Only if in truth thou canst be charged with being rather slow and dull of comprehension, thou must exert thyself about this also, not neglecting it nor yet taking pleasure in thy dullness.',

        '6. One man, when he has done a service to another, is ready to set it down to his account as a favor conferred. Another is not ready to do this, but still in his own mind he thinks of the man as his debtor, and he knows what he has done. A third in a manner does not even know what he has done, but he is like a vine which has produced grapes, and seeks for nothing more after it has once produced its proper fruit. As a horse when he has run, a dog when he has tackled the game, a bee when it has made the honey, so a man when he has done a good act does not call out for others to come and see, but he goes on to another act, as a vine goes on to produce again the grapes in season.--Must a man then be one of these, who in a manner act thus without observing it?--Yes.--But this very thing is necessary, the observation of what a man is doing: for, it may be said, it is characteristic of the social animal to perceive that he is working in a social manner, and indeed to wish that his social partner also should perceive it.--It is true that thou sayest, but thou dost not rightly understand what is now said: and for this reason thou wilt become one of those of whom I spoke before, for even they are misled by a certain show of reason. But if thou wilt choose to understand the meaning of what is said, do not fear that for this reason thou wilt omit any social act.',

        '7. A prayer of the Athenians: Rain, rain, O dear Zeus, down on the ploughed fields of the Athenians and on the plains.--In truth we ought not to pray at all, or we ought to pray in this simple and noble fashion.',

        '8. Just as we must understand when it is said, That Aesculapius prescribed to this man horse-exercise, or bathing in cold water, or going without shoes, so we must understand it when it is said, That the nature of the universe prescribed to this man disease, or mutilation, or loss, or anything else of the kind. For in the first case Prescribed means something like this: he prescribed this for this man as a thing adapted to procure health; and in the second case it means, That which happens[A] to [or suits] every man is fixed in a manner for him suitably to his destiny. For this is what we mean when we say that things are suitable to us, as the workmen say of squared stones in walls or the pyramids, that they are suitable, when they fit them to one another in some kind of connection. For there is altogether one fitness [harmony]. And as the universe is made up out of all bodies to be such a body as it is, so out of all existing causes necessity [destiny] is made up to be such a cause as it is. And even those who are completely ignorant understand what I mean; for they say, It [necessity, destiny] brought this to such a person.--This then was brought and this was prescribed to him. Let us then receive these things, as well as those which Aesculapius prescribes. Many as a matter of course even among his prescriptions are disagreeable, but we accept them in the hope of health. Let the perfecting and accomplishment of the things which the common nature judges to be good, be judged by thee to be of the same kind as thy health. And so accept everything which happens, even if it seem disagreeable, because it leads to this, to the health of the universe and to the prosperity and felicity of Zeus [the universe]. For he would not have brought on any man what he has brought, if it were not useful for the whole. Neither does the nature of anything, whatever it may be, cause anything which is not suitable to that which is directed by it. For two reasons then it is right to be content with that which happens to thee; the one, because it was done for thee and prescribed for thee, and in a manner had reference to thee, originally from the most ancient causes spun with thy destiny; and the other, because even that which comes severally to every man is to the power which administers the universe a cause of felicity and perfection, nay even of its very continuance. For the integrity of the whole is mutilated, if thou cuttest off anything whatever from the conjunction and the continuity either of the parts or of the causes. And thou dost cut off, as far as it is in thy power, when thou art dissatisfied, and in a manner triest to put anything out of the way.',

        '[A] In this section there is a play on the meaning of [Greek: sumbainein].',

        '[Illustration: THE CAPITOL AND TEMPLE OF JUPITER]',
      ],
    },
    {
      id: 'marco-aurelio-meditacoes-p04',
      workId: 'marco-aurelio-meditacoes',
      title: 'Livro VII — Excertos',
      estimatedMinutes: 30,
      questionBefore:
        'Que “máscara” ou papel social você confunde com a sua pessoa mais íntima?',
      questionAfter:
        'Como você reagiria hoje se tratasse cada encontro como se fosse o último — com justiça e sem drama?',
      paragraphs: [
        'What is badness? It is that which thou hast often seen. And on the occasion of everything which happens keep this in mind, that it is that which thou hast often seen. Everywhere up and down thou wilt find the same things, with which the old histories are filled, those of the middle ages and those of our own day; with which cities and houses are filled now. There is nothing new: all things are both familiar and short-lived.',

        '2. How can our principles become dead, unless the impressions [thoughts] which correspond to them are extinguished? But it is in thy power continuously to fan these thoughts into a flame. I can have that opinion about anything which I ought to have. If I can, why am I disturbed? The things which are external to my mind have no relation at all to my mind.--Let this be the state of thy affects, and thou standest erect. To recover thy life is in thy power. Look at things again as thou didst use to look at them; for in this consists the recovery of thy life.',

        '3. The idle business of show, plays on the stage, flocks of sheep, herds, exercises with spears, a bone cast to little dogs, a bit of bread into fishponds, laborings of ants and burden-carrying, runnings about of frightened little mice, puppets pulled by strings--[all alike]. It is thy duty then in the midst of such things to show good humor and not a proud air; to understand however that every man is worth just so much as the things are worth about which he busies himself.',

        '4. In discourse thou must attend to what is said, and in every movement thou must observe what is doing. And in the one thou shouldst see immediately to what end it refers, but in the other watch carefully what is the thing signified.',

        '5. Is my understanding sufficient for this or not? If it is sufficient, I use it for the work as an instrument given by the universal nature. But if it is not sufficient, then either I retire from the work and give way to him who is able to do it better, unless there be some reason why I ought not to do so; or I do it as well as I can, taking to help me the man who with the aid of my ruling principle can do what is now fit and useful for the general good. For what-soever either by myself or with another I can do, ought to be directed to this only, to that which is useful and well suited to society.',

        '6. How many after being celebrated by fame have been given up to oblivion; and how many who have celebrated the fame of others have long been dead.',

        '7. Be not ashamed to be helped; for it is thy business to do thy duty like a soldier in the assault on a town. How then, if being lame thou canst not mount up on the battlements alone, but with the help of another it is possible?',

        '8. Let not future things disturb thee, for thou wilt come to them, if it shall be necessary, having with thee the same reason which now thou usest for present things.',

        '9. All things are implicated with one another, and the bond is holy; and there is hardly anything unconnected with any other thing. For things have been co-ordinated, and they combine to form the same universe [order]. For there is one universe made up of all things, and one god who pervades all things, and one substance,[A] and one law, [one] common reason in all intelligent animals, and one truth; if indeed there is also one perfection for all animals which are of the same stock and participate in the reason.',

        '10. Everything material soon disappears in the substance of the whole; and everything formal [causal] is very soon taken back into the universal reason; and the memory of everything is very soon overwhelmed in time.',
      ],
    },
  ],
}
