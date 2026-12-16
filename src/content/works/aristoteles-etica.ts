import type { Work } from '../types'

const SOURCE =
  'Texto em inglês, tradução em domínio público (EUA). Sem paráfrase. Tradutor: D. P. Chase. Project Gutenberg eBook 8438 (Nicomachean Ethics). Detalhes em FONTES.txt.'

export const aristotelesEtica: Work = {
  id: 'aristoteles-etica',
  authorId: 'aristoteles',
  title: 'Ética a Nicômaco',
  trail: 2,
  order: 10,
  sourceNote: SOURCE,
  passages: [
    {
      id: 'aristoteles-etica-p01',
      workId: 'aristoteles-etica',
      title: 'Livro I — A felicidade',
      estimatedMinutes: 30,
      questionBefore:
        'O que você chama, no fundo, de “vida boa” — prazer, sucesso, virtude, paz?',
      questionAfter:
        'Sua definição habitual de felicidade sobrevive ao teste de Aristóteles (atividade da alma segundo a excelência)?',
      paragraphs: [
        'Every art, and every science reduced to a teachable form, and in like manner every action and moral choice, aims, it is thought, at some good: for which reason a common and by no means a bad description of the Chief Good is, “that which all things aim at.”',

        'Now there plainly is a difference in the Ends proposed: for in some cases they are acts of working, and in others certain works or tangible results beyond and beside the acts of working: and where there are certain Ends beyond and beside the actions, the works are in their nature better than the acts of working. Again, since actions and arts and sciences are many, the Ends likewise come to be many: of the healing art, for instance, health; of the ship-building art, a vessel; of the military art, victory; and of domestic management, wealth; are respectively the Ends.',

        'And whatever of such actions, arts, or sciences range under some one faculty (as under that of horsemanship the art of making bridles, and all that are connected with the manufacture of horse-furniture in general; this itself again, and every action connected with war, under the military art; and in the same way others under others), in all such, the Ends of the master-arts are more choice-worthy than those ranging under them, because it is with a view to the former that the latter are pursued.',

        '(And in this comparison it makes no difference whether the acts of working are themselves the Ends of the actions, or something further beside them, as is the case in the arts and sciences we have been just speaking of.)',

        'Since then of all things which may be done there is some one End which we desire for its own sake, and with a view to which we desire everything else; and since we do not choose in all instances with a further End in view (for then men would go on without limit, and so the desire would be unsatisfied and fruitless), this plainly must be the Chief Good, _i.e._ the best thing of all.',

        'Surely then, even with reference to actual life and conduct, the knowledge of it must have great weight; and like archers, with a mark in view, we shall be more likely to hit upon what is right: and if so, we ought to try to describe, in outline at least, what it is and of which of the sciences and faculties it is the End.',

        'Now one would naturally suppose it to be the End of that which is most commanding and most inclusive: and to this description, πολιτικὴ[1] plainly answers: for this it is that determines which of the sciences should be in the communities, and which kind individuals are to learn, and what degree of proficiency is to be required. Again; we see also ranging under this the most highly esteemed faculties, such as the art military, and that of domestic management, and Rhetoric. Well then, since this uses all the other practical sciences, and moreover lays down rules as to what men are to do, and from what to abstain, the End of this must include the Ends of the rest, and so must be The Good of Man. And grant that this is the same to the individual and to the community, yet surely that of the latter is plainly greater and more perfect to discover and preserve: for to do this even for a single individual were a matter for contentment; but to do it for a whole nation, and for communities generally, were more noble and godlike.',

        'Such then are the objects proposed by our treatise, which is of the nature of πολιτικὴ: and I conceive I shall have spoken on them satisfactorily, if they be made as distinctly clear as the nature of the subject-matter will admit: for exactness must not be looked for in all discussions alike, any more than in all works of handicraft. Now the notions of nobleness and justice, with the examination of which πολιτικὴ is concerned, admit of variation and error to such a degree, that they are supposed by some to exist conventionally only, and not in the nature of things: but then, again, the things which are allowed to be goods admit of a similar error, because harm comes to many from them: for before now some have perished through wealth, and others through valour.',

        'We must be content then, in speaking of such things and from such data, to set forth the truth roughly and in outline; in other words, since we are speaking of general matter and from general data, to draw also conclusions merely general. And in the same spirit should each person receive what we say: for the man of education will seek exactness so far in each subject as the nature of the thing admits, it being plainly much the same absurdity to put up with a mathematician who tries to persuade instead of proving, and to demand strict demonstrative reasoning of a Rhetorician.',

        'Now each man judges well what he knows, and of these things he is a good judge: on each particular matter then he is a good judge who has been instructed in _it_, and in a general way the man of general mental cultivation.[2]',

        'Hence the young man is not a fit student of Moral Philosophy, for he has no experience in the actions of life, while all that is said presupposes and is concerned with these: and in the next place, since he is apt to follow the impulses of his passions, he will hear as though he heard not, and to no profit, the end in view being practice and not mere knowledge.',

        'And I draw no distinction between young in years, and youthful in temper and disposition: the defect to which I allude being no direct result of the time, but of living at the beck and call of passion, and following each object as it rises.[3] For to them that are such the knowledge comes to be unprofitable, as to those of imperfect self-control: but, to those who form their desires and act in accordance with reason, to have knowledge on these points must be very profitable.',
      ],
    },
    {
      id: 'aristoteles-etica-p02',
      workId: 'aristoteles-etica',
      title: 'Livro II — Virtude e hábito',
      estimatedMinutes: 28,
      questionBefore:
        'Que virtude (ou vício) você sente que já se tornou quase automático pelo hábito?',
      questionAfter:
        'Qual pequeno exercício repetido poderia inclinar o seu caráter na direção que você deseja?',
      paragraphs: [
        'Well: human Excellence is of two kinds, Intellectual and Moral:[1] now the Intellectual springs originally, and is increased subsequently, from teaching (for the most part that is[2]), and needs therefore experience and time; whereas the Moral comes from custom, and so the Greek term denoting it is but a slight deflection from the term denoting custom in that language.',

        'From this fact it is plain that not one of the Moral Virtues comes to be in us merely by nature: because of such things as exist by nature, none can be changed by custom: a stone, for instance, by nature gravitating downwards, could never by custom be brought to ascend, not even if one were to try and accustom it by throwing it up ten thousand times; nor could file again be brought to descend, nor in fact could anything whose nature is in one way be brought by custom to be in another. The Virtues then come to be in us neither by nature, nor in despite of nature,[3] but we are furnished by nature with a capacity for receiving themu and are perfected in them through custom.',

        'Again, in whatever cases we get things by nature, we get the faculties first and perform the acts of working afterwards; an illustration of which is afforded by the case of our bodily senses, for it was not from having often seen or heard that we got these senses, but just the reverse: we had them and so exercised them, but did not have them because we had exercised them. But the Virtues we get by first performing single acts of working, which, again, is the case of other things, as the arts for instance; for what we have to make when we have learned how, these we learn how to make by making: men come to be builders, for instance, by building; harp-players, by playing on the harp: exactly so, by doing just actions we come to be just; by doing the actions of self-mastery we come to be perfected in self-mastery; and by doing brave actions brave.',

        'And to the truth of this testimony is borne by what takes place in communities: because the law-givers make the individual members good men by habituation, and this is the intention certainly of every law-giver, and all who do not effect it well fail of their intent; and herein consists the difference between a good Constitution and a bad.',

        'Again, every Virtue is either produced or destroyed from and by the very same circumstances: art too in like manner; I mean it is by playing the harp that both the good and the bad harp-players are formed: and similarly builders and all the rest; by building well men will become good builders; by doing it badly bad ones: in fact, if this had not been so, there would have been no need of instructors, but all men would have been at once good or bad in their several arts without them.',

        'So too then is it with the Virtues: for by acting in the various relations in which we are thrown with our fellow men, we come to be, some just, some unjust: and by acting in dangerous positions and being habituated to feel fear or confidence, we come to be, some brave, others cowards.',

        'Similarly is it also with respect to the occasions of lust and anger: for some men come to be perfected in self-mastery and mild, others destitute of all self-control and passionate; the one class by behaving in one way under them, the other by behaving in another. Or, in one word, the habits are produced from the acts of working like to them: and so what we have to do is to give a certain character to these particular acts, because the habits formed correspond to the differences of these.',

        'So then, whether we are accustomed this way or that straight from childhood, makes not a small but an important difference, or rather I would say it makes all the difference.',

        'Since then the object of the present treatise is not mere speculation, as it is of some others (for we are enquiring not merely that we may know what virtue is but that we may become virtuous, else it would have been useless), we must consider as to the particular actions how we are to do them, because, as we have just said, the quality of the habits that shall be formed depends on these.',

        'Now, that we are to act in accordance with Right Reason is a general maxim, and may for the present be taken for granted: we will speak of it hereafter, and say both what Right Reason is, and what are its relations to the other virtues.[4]',

        'But let this point be first thoroughly understood between us, that all which can be said on moral action must be said in outline, as it were, and not exactly: for as we remarked at the commencement, such reasoning only must be required as the nature of the subject-matter admits of, and matters of moral action and expediency have no fixedness any more than matters of health. And if the subject in its general maxims is such, still less in its application to particular cases is exactness attainable:[5] because these fall not under any art or system of rules, but it must be left in each instance to the individual agents to look to the exigencies of the particular case, as it is in the art of healing, or that of navigating a ship. Still, though the present subject is confessedly such, we must try and do what we can for it.',

        'First then this must be noted, that it is the nature of such things to be spoiled by defect and excess; as we see in the case of health and strength (since for the illustration of things which cannot be seen we must use those that can), for excessive training impairs the strength as well as deficient: meat and drink, in like manner, in too great or too small quantities, impair the health: while in due proportion they cause, increase, and preserve it.',
      ],
    },
    {
      id: 'aristoteles-etica-p03',
      workId: 'aristoteles-etica',
      title: 'Livro X — Contemplação',
      estimatedMinutes: 28,
      questionBefore:
        'Quando você está mais plenamente “você” — na ação prática, no prazer, ou em algum tipo de atenção contemplativa?',
      questionAfter:
        'Que espaço mínimo você poderia abrir na semana para uma atividade que se basta a si mesma?',
      paragraphs: [
        'Next, it would seem, follows a discussion respecting Pleasure, for it is thought to be most closely bound up with our kind: and so men train the young, guiding them on their course by the rudders of Pleasure and Pain. And to like and dislike what one ought is judged to be most important for the formation of good moral character: because these feelings extend all one’s life through, giving a bias towards and exerting an influence on the side of Virtue and Happiness, since men choose what is pleasant and avoid what is painful.',

        'Subjects such as these then, it would seem, we ought by no means to pass by, and specially since they involve much difference of opinion. There are those who call Pleasure the Chief Good; there are others who on the contrary maintain that it is exceedingly bad;[1] some perhaps from a real conviction that such is the case, others from a notion that it is better, in reference to our life and conduct, to show up Pleasure as bad, even if it is not so really; arguing that, as the mass of men have a bias towards it and are the slaves of their pleasures, it is right to draw them to the contrary, for that so they may possibly arrive at the mean.[2]',

        'I confess I suspect the soundness of this policy; in matters respecting men’s feelings and actions theories are less convincing than facts: whenever, therefore, they are found conflicting with actual experience, they not only are despised but involve the truth in their fall: he, for instance, who deprecates Pleasure, if once seen to aim at it, gets the credit of backsliding to it as being universally such as he said it was, the mass of men being incapable of nice distinctions.',

        'Real accounts, therefore, of such matters seem to be most expedient, not with a view to knowledge merely but to life and conduct: for they are believed as being in harm with facts, and so they prevail with the wise to live in accordance with them.',

        'But of such considerations enough: let us now proceed to the current maxims respecting Pleasure.',

        'Now Eudoxus thought Pleasure to be the Chief Good because he saw all, rational and irrational alike, aiming at it: and he argued that, since in all what was the object of choice must be good and what most so the best, the fact of all being drawn to the same thing proved this thing to be the best for all: “For each,” he said, “finds what is good for itself just as it does its proper nourishment, and so that which is good for all, and the object of the aim of all, is their Chief Good.”',

        '(And his theories were received, not so much for their own sake, as because of his excellent moral character; for he was thought to be eminently possessed of perfect self-mastery, and therefore it was not thought that he said these things because he was a lover of Pleasure but that he really was so convinced.)',

        'And he thought his position was not less proved by the argument from the contrary: that is, since Pain was in itself an object of avoidance to all the contrary must be in like manner an object of choice.',

        'Again he urged that that is most choice-worthy which we choose, not by reason of, or with a view to, anything further; and that Pleasure is confessedly of this kind because no one ever goes on to ask to what purpose he is pleased, feeling that Pleasure is in itself choice-worthy.',

        'Again, that when added to any other good it makes it more choice-worthy; as, for instance, to actions of justice, or perfected self-mastery; and good can only be increased by itself.',

        'However, this argument at least seems to prove only that it belongs to the class of goods, and not that it does so more than anything else: for every good is more choicewortby in combination with some other than when taken quite alone. In fact, it is by just such an argument that Plato proves that Pleasure is not the Chief Good:[3] “For,” says he, “the life of Pleasure is more choice-worthy in combination with Practical Wisdom than apart from it; but, if the compound better then simple Pleasure cannot be the Chief Good; because the very Chief Good cannot by any addition become choice-worthy than it is already:” and it is obvious that nothing else can be the Chief Good, which by combination with any of the things in themselves good comes to be more choice-worthy.',

        'What is there then of such a nature? (meaning, of course, whereof we can partake; because that which we are in search of must be such).',
      ],
    },
  ],
}
