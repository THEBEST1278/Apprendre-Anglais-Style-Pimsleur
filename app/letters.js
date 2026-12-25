// The sounds of English, for the Sounds tab: those French lacks, those it writes another way, and silent letters.
// 
// Each item is one sound.
//   th      – how it is written (shown large)
//   name    – a key word that has it, said by the English voice
//   rom     – the word in the pronunciation guide (from app/lang.js)
//   kind    – 'vowel', 'cons' or 'spell'
//   sound   – the sound in the guide, short: shown large on the card
//   say     – what the narrator explains
//   example – a sentence with the sound {th, en}
//   spell   – the letters that write it, to light them in the example
// A native speaker should check every example (docs/REVIEW.md).

(() => {
  const S = (key, kind, th, name, sound, say, example, spell) => ({ id: 'L:' + key, th, name, kind, sound, say, example, spell: spell || [th.toLowerCase()] });
  const ex = (th, en) => ({ th, en });

  window.LETTERS = {
    groups: [
      {
        key: 'long-short', title: 'Sons 1 · Voyelles longues et courtes',
        items: [
          S('ee', 'vowel', 'ee', 'see', 'ii', 'Le i long : étire les lèvres comme pour sourire et tiens-le. Il s\'écrit ee, ea, ou e tout seul', ex('Nice to meet you.', 'Enchanté.'), ['ee', 'ea']),
          S('i', 'vowel', 'i', 'sit', 'i', 'Le i court n\'existe pas en français : détends la bouche, entre i et é. Si tu l\'étires, sit devient seat, un siège', ex('This is it.', 'C\'est ça.'), ['i']),
          S('oo', 'vowel', 'oo', 'food', 'oû', 'Le ou long : lèvres rondes, comme dans roue, et tiens-le', ex('Food for you, too.', 'À manger pour toi aussi.'), ['oo', 'ou']),
          S('u-good', 'vowel', 'oo', 'good', 'ou', 'Le ou court : détendu, sans trop arrondir les lèvres. Good, book, would', ex('Good book.', 'Bon livre.'), ['oo', 'ou']),
          S('a-cat', 'vowel', 'a', 'cat', 'a', 'Le a de cat : ouvre la bouche pour un a, mais dis è. C\'est entre les deux', ex('That black cat.', 'Ce chat noir.'), ['a']),
          S('u-cup', 'vowel', 'u', 'cup', 'eu', 'Le u de cup n\'est jamais un u français. C\'est un son court et détendu, entre a et eu. Ainsi bus, much, love', ex('A cup of love.', 'Une tasse d\'amour.'), ['u', 'o']),
          S('o-hot', 'vowel', 'o', 'hot', 'â', 'Le o de hot : aux États-Unis, c\'est un a ouvert, comme dans pâte', ex('A hot dog.', 'Un hot dog.'), ['o']),
          S('e-bed', 'vowel', 'e', 'bed', 'è', 'Le e de bed : comme le è de père, court', ex('Get some rest.', 'Repose-toi un peu.'), ['e']),
        ],
      },
      {
        key: 'glides', title: 'Sons 2 · Voyelles qui glissent',
        items: [
          S('ay', 'vowel', 'ay', 'day', 'éi', 'Le a long glisse de é vers i : day, name, great. Jamais un é tout seul', ex('Have a great day.', 'Passe une bonne journée.'), ['ay', 'a', 'ea']),
          S('o-go', 'vowel', 'o', 'go', 'ow', 'Le o long glisse vers ou : les lèvres se ferment à la fin. Go, no, home', ex('No, go home.', 'Non, rentre à la maison.'), ['o']),
          S('i-my', 'vowel', 'i', 'my', 'aï', 'Le i long se dit comme dans ail : my, I, time, nice', ex('I like my time.', 'J\'aime mon temps à moi.'), ['i', 'y']),
          S('ow', 'vowel', 'ow', 'now', 'aou', 'ow et ou se disent souvent a-ou, d\'un seul coup : now, how, house', ex('How about now?', 'Et maintenant ?'), ['ow', 'ou']),
          S('oy', 'vowel', 'oy', 'boy', 'oï', 'oy et oi se disent o-i, comme dans boycott, jamais comme moi', ex('A boy with a toy.', 'Un garçon avec un jouet.'), ['oy', 'oi']),
          S('er', 'vowel', 'er', 'her', 'eur', 'er, ir, ur se disent pareil : une sorte de eu avec la langue tirée en arrière. Her, first, turn', ex('Her first word.', 'Son premier mot.'), ['er', 'ir', 'ur', 'or']),
          S('schwa', 'vowel', 'a', 'about', 'eu', 'La voyelle sans force : hors de la syllabe forte, presque toute voyelle devient un e muet, comme dans le. About, banana, the', ex('A banana for the baby.', 'Une banane pour le bébé.'), ['a']),
        ],
      },
      {
        key: 'consonants', title: 'Sons 3 · Consonnes nouvelles',
        items: [
          S('th', 'cons', 'th', 'think', 'th', 'Le th sans voix : le bout de la langue entre les dents, et souffle. Ni s, ni f, ni t', ex('Thank you, I think so.', 'Merci, je crois que oui.'), ['th']),
          S('dh', 'cons', 'th', 'this', 'dh', 'Le th avec la voix : la langue au même endroit, mais ça bourdonne. This, the, mother. Ni z, ni d', ex('This is my mother.', 'Voici ma mère.'), ['th']),
          S('v', 'cons', 'v', 'very', 'v', 'Le v est comme en français. À la fin d\'un mot, il s\'entend bien : five, love, live', ex('Very good.', 'Très bien.'), ['v']),
          S('z', 'cons', 'z', 'zoo', 'z', 'Le z bourdonne, comme dans zéro. Beaucoup de s se disent aussi z : is, was, easy, please', ex('It\'s easy.', 'C\'est facile.'), ['z', 's']),
          S('sh', 'cons', 'sh', 'she', 'ch', 'sh se dit comme le ch de chat : she, shop, fish', ex('She\'s in the shop.', 'Elle est dans le magasin.'), ['sh']),
          S('ch', 'cons', 'ch', 'chair', 'tch', 'ch se dit tch, comme dans tchèque : chair, check. Sans le t, chair devient share, partager', ex('Check, please.', 'L\'addition, s\'il vous plaît.'), ['ch']),
          S('j', 'cons', 'j', 'job', 'dj', 'j se dit dj, comme dans jean : job, just, George. Fais bien entendre le d au début', ex('Just a job.', 'Juste un travail.'), ['j', 'g']),
          S('h', 'cons', 'h', 'hello', 'h', 'Le h se prononce : c\'est un souffle, comme pour embuer une vitre. Sans lui, hair, les cheveux, devient air, l\'air', ex('Hello! How are you?', 'Bonjour ! Comment ça va ?'), ['h']),
          S('y', 'cons', 'y', 'yes', 'y', 'Le y se dit comme dans yaourt : yes, you, year', ex('Yes, you can.', 'Oui, tu peux.'), ['y']),
          S('w', 'cons', 'w', 'we', 'w', 'Le w se dit comme le ou de oui : les lèvres rondes. We, water, what', ex('We want water.', 'Nous voulons de l\'eau.'), ['w', 'wh']),
          S('r', 'cons', 'r', 'red', 'r', 'Le r anglais ne racle pas la gorge : la langue recule et se courbe, sans rien toucher', ex('Red or green?', 'Rouge ou vert ?'), ['r']),
        ],
      },
      {
        key: 'endings', title: 'Sons 4 · Débuts et fins',
        items: [
          S('s-start', 'spell', 'st', 'street', 's', 'Devant p, t, k, le s se dit simplement s : street, school, Spanish, comme en français. Le ch de school se dit k', ex('Spanish school.', 'Une école espagnole.'), ['st', 'sc', 'sp', 'sm', 'sn']),
          S('ed-t', 'spell', '-ed', 'worked', 't', 'Le -ed du passé se dit t après p, k, s, sh, ch, f : worked, helped, washed. Sans voyelle', ex('I worked and walked.', 'J\'ai travaillé et marché.'), ['ed']),
          S('ed-d', 'spell', '-ed', 'played', 'd', 'Après les autres sons, le -ed se dit d, sans voyelle : played, called, lived', ex('I called and played.', 'J\'ai appelé et joué.'), ['ed']),
          S('ed-id', 'spell', '-ed', 'wanted', 'id', 'Seulement après t ou d, le -ed est une syllabe, id : wanted, needed', ex('I wanted and needed it.', 'Je le voulais et j\'en avais besoin.'), ['ed']),
          S('s-z', 'spell', '-s', 'dogs', 'z', 'Le s du pluriel s\'entend toujours, contrairement au français. Il bourdonne, z, après un son avec voix : dogs, kids, days. Après p, t, k, f, c\'est s : cats', ex('Dogs and cats.', 'Des chiens et des chats.'), ['s']),
          S('es', 'spell', '-es', 'buses', 'iz', 'Après s, z, sh, ch, j, le -es est une syllabe : buses, watches, pages', ex('Two buses.', 'Deux bus.'), ['es']),
          S('ng', 'cons', 'ng', 'sing', 'ng', 'Le ng est un seul son, comme à la fin de parking. Le g ne s\'entend pas seul : sing', ex('Sing a song.', 'Chante une chanson.'), ['ng']),
          S('final', 'spell', 'd', 'bad', 'd', 'L\'anglais prononce les consonnes finales : cat, bad, back. Et la dernière garde sa voix : bad n\'est pas bat', ex('The bread is good.', 'Le pain est bon.'), ['d']),
        ],
      },
      {
        key: 'silent', title: 'Sons 5 · Lettres muettes',
        items: [
          S('silent-e', 'spell', 'e', 'make', 'éi', 'Le e final ne se dit pas, mais il change la voyelle d\'avant : mad, fou, et made, fait ; hat, chapeau, et hate, détester', ex('I made a cake.', 'J\'ai fait un gâteau.'), ['e']),
          S('gh', 'spell', 'gh', 'night', 'aï', 'Le gh ne se dit presque jamais : night, light, eight, daughter', ex('Good night.', 'Bonne nuit.'), ['gh']),
          S('kn', 'spell', 'kn', 'know', 'n', 'kn au début se dit juste n : know, knife, knee', ex('I know.', 'Je sais.'), ['kn']),
          S('wr', 'spell', 'wr', 'write', 'r', 'wr au début se dit juste r : write, wrong', ex('Write it down.', 'Écris-le.'), ['wr']),
          S('mb', 'spell', 'mb', 'climb', 'm', 'mb à la fin se dit juste m : climb, thumb, comb', ex('Climb the tree.', 'Grimpe à l\'arbre.'), ['mb']),
          S('alk', 'spell', 'l', 'walk', 'o', 'Dans walk, talk, et could, should, would, le l ne se dit pas', ex('Let\'s talk and walk.', 'Parlons et marchons.'), ['l']),
          S('h-silent', 'spell', 'h', 'hour', 'aou', 'Quelques mots seulement ont un h muet, comme en français : hour, honest. Tous les autres le prononcent', ex('In one hour.', 'Dans une heure.'), ['h']),
        ],
      },
    ],
  };

  // The guide for key words and examples comes from app/lang.js.
  for (const g of window.LETTERS.groups) for (const it of g.items) {
    it.rom = it.rom || window.LANG.romanize(it.name);
    if (it.example && !it.example.rom) it.example.rom = window.LANG.romanize(it.example.th);
  }
})();
