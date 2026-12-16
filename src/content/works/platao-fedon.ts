import type { Work } from '../types'

const SOURCE =
  'Texto em inglês, tradução em domínio público (EUA). Sem paráfrase. Tradutor: Benjamin Jowett. Project Gutenberg eBook 1658 (Phaedo). Detalhes em FONTES.txt.'

export const plataoFedon: Work = {
  id: 'platao-fedon',
  authorId: 'platao',
  title: 'Fédon',
  trail: 2,
  order: 8,
  sourceNote: SOURCE,
  passages: [
    {
      id: 'platao-fedon-p01',
      workId: 'platao-fedon',
      title: 'A alma e a imortalidade — argumentos',
      estimatedMinutes: 32,
      questionBefore:
        'Você tende a identificar-se mais com o corpo e os sentidos, ou com algo que chama de “alma” ou mente?',
      questionAfter:
        'Qual dos argumentos (ciclo, reminiscência, afinidade) mais te provocou — mesmo que não concorde?',
      paragraphs: [
        'Here he changed his position, and put his legs off the couch on to the ground, and during the rest of the conversation he remained sitting.',

        'Why do you say, enquired Cebes, that a man ought not to take his own life, but that the philosopher will be ready to follow the dying?',

        'Socrates replied: And have you, Cebes and Simmias, who are the disciples of Philolaus, never heard him speak of this?',

        'Yes, but his language was obscure, Socrates.',

        'My words, too, are only an echo; but there is no reason why I should not repeat what I have heard: and indeed, as I am going to another place, it is very meet for me to be thinking and talking of the nature of the pilgrimage which I am about to make. What can I do better in the interval between this and the setting of the sun?',

        'Then tell me, Socrates, why is suicide held to be unlawful? as I have certainly heard Philolaus, about whom you were just now asking, affirm when he was staying with us at Thebes: and there are others who say the same, although I have never understood what was meant by any of them.',

        'Do not lose heart, replied Socrates, and the day may come when you will understand. I suppose that you wonder why, when other things which are evil may be good at certain times and to certain persons, death is to be the only exception, and why, when a man is better dead, he is not permitted to be his own benefactor, but must wait for the hand of another.',

        'Very true, said Cebes, laughing gently and speaking in his native Boeotian.',

        'I admit the appearance of inconsistency in what I am saying; but there may not be any real inconsistency after all. There is a doctrine whispered in secret that man is a prisoner who has no right to open the door and run away; this is a great mystery which I do not quite understand. Yet I too believe that the gods are our guardians, and that we are a possession of theirs. Do you not agree?',

        'And if one of your own possessions, an ox or an ass, for example, took the liberty of putting himself out of the way when you had given no intimation of your wish that he should die, would you not be angry with him, and would you not punish him if you could?',

        'Then, if we look at the matter thus, there may be reason in saying that a man should wait, and not take his own life until God summons him, as he is now summoning me.',

        'Yes, Socrates, said Cebes, there seems to be truth in what you say. And yet how can you reconcile this seemingly true belief that God is our guardian and we his possessions, with the willingness to die which we were just now attributing to the philosopher? That the wisest of men should be willing to leave a service in which they are ruled by the gods who are the best of rulers, is not reasonable; for surely no wise man thinks that when set at liberty he can take better care of himself than the gods take of him. A fool may perhaps think so--he may argue that he had better run away from his master, not considering that his duty is to remain to the end, and not to run away from the good, and that there would be no sense in his running away. The wise man will want to be ever with him who is better than himself. Now this, Socrates, is the reverse of what was just now said; for upon this view the wise man should sorrow and the fool rejoice at passing out of life.',

        'The earnestness of Cebes seemed to please Socrates. Here, said he, turning to us, is a man who is always inquiring, and is not so easily convinced by the first thing which he hears.',

        'And certainly, added Simmias, the objection which he is now making does appear to me to have some force. For what can be the meaning of a truly wise man wanting to fly away and lightly leave a master who is better than himself? And I rather imagine that Cebes is referring to you; he thinks that you are too ready to leave us, and too ready to leave the gods whom you acknowledge to be our good masters.',

        'Yes, replied Socrates; there is reason in what you say. And so you think that I ought to answer your indictment as if I were in a court?',

        'We should like you to do so, said Simmias.',
      ],
    },
    {
      id: 'platao-fedon-p02',
      workId: 'platao-fedon',
      title: 'Os últimos momentos de Sócrates',
      estimatedMinutes: 30,
      questionBefore:
        'Como imagina enfrentar a própria morte — com medo, com negociação, com alguma forma de paz?',
      questionAfter:
        'O que desta cena final — a calma, o cuidado com os amigos, o mito — mais te ficou?',
      paragraphs: [
        'How can she have, if the previous argument holds?',

        'Then, if all souls are equally by their nature souls, all souls of all living creatures will be equally good?',

        'And can all this be true, think you? he said; for these are the consequences which seem to follow from the assumption that the soul is a harmony?',

        'Once more, he said, what ruler is there of the elements of human nature other than the soul, and especially the wise soul? Do you know of any?',

        'And is the soul in agreement with the affections of the body? or is she at variance with them? For example, when the body is hot and thirsty, does not the soul incline us against drinking? and when the body is hungry, against eating? And this is only one instance out of ten thousand of the opposition of the soul to the things of the body.',

        'But we have already acknowledged that the soul, being a harmony, can never utter a note at variance with the tensions and relaxations and vibrations and other affections of the strings out of which she is composed; she can only follow, she cannot lead them?',

        'And yet do we not now discover the soul to be doing the exact opposite--leading the elements of which she is believed to be composed; almost always opposing and coercing them in all sorts of ways throughout life, sometimes more violently with the pains of medicine and gymnastic; then again more gently; now threatening, now admonishing the desires, passions, fears, as if talking to a thing which is not herself, as Homer in the Odyssee represents Odysseus doing in the words--',

        '\'He beat his breast, and thus reproached his heart: Endure, my heart; far worse hast thou endured!\'',

        'Do you think that Homer wrote this under the idea that the soul is a harmony capable of being led by the affections of the body, and not rather of a nature which should lead and master them--herself a far diviner thing than any harmony?',

        'Then, my friend, we can never be right in saying that the soul is a harmony, for we should contradict the divine Homer, and contradict ourselves.',

        'Thus much, said Socrates, of Harmonia, your Theban goddess, who has graciously yielded to us; but what shall I say, Cebes, to her husband Cadmus, and how shall I make peace with him?',

        'I think that you will discover a way of propitiating him, said Cebes; I am sure that you have put the argument with Harmonia in a manner that I could never have expected. For when Simmias was mentioning his difficulty, I quite imagined that no answer could be given to him, and therefore I was surprised at finding that his argument could not sustain the first onset of yours, and not impossibly the other, whom you call Cadmus, may share a similar fate.',

        'Nay, my good friend, said Socrates, let us not boast, lest some evil eye should put to flight the word which I am about to speak. That, however, may be left in the hands of those above, while I draw near in Homeric fashion, and try the mettle of your words. Here lies the point:--You want to have it proven to you that the soul is imperishable and immortal, and the philosopher who is confident in death appears to you to have but a vain and foolish confidence, if he believes that he will fare better in the world below than one who has led another sort of life, unless he can prove this; and you say that the demonstration of the strength and divinity of the soul, and of her existence prior to our becoming men, does not necessarily imply her immortality. Admitting the soul to be longlived, and to have known and done much in a former state, still she is not on that account immortal; and her entrance into the human form may be a sort of disease which is the beginning of dissolution, and may at last, after the toils of life are over, end in that which is called death. And whether the soul enters into the body once only or many times, does not, as you say, make any difference in the fears of individuals. For any man, who is not devoid of sense, must fear, if he has no knowledge and can give no account of the soul\'s immortality. This, or something like this, I suspect to be your notion, Cebes; and I designedly recur to it in order that nothing may escape us, and that you may, if you wish, add or subtract anything.',

        'But, said Cebes, as far as I see at present, I have nothing to add or subtract: I mean what you say that I mean.',

        'Socrates paused awhile, and seemed to be absorbed in reflection. At length he said: You are raising a tremendous question, Cebes, involving the whole nature of generation and corruption, about which, if you like, I will give you my own experience; and if anything which I say is likely to avail towards the solution of your difficulty you may make use of it.',

        'I should very much like, said Cebes, to hear what you have to say.',
      ],
    },
  ],
}
