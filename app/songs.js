// Songs for the Song tab. Only words that are free to use: a chant written for this app, two children's songs
// from the 19th century, a hymn from 1779, and verses of Psalm 23 in the King James Bible (1611). (A modern song
// needs its author's permission.)
//   sections: lines with th (English), en (the meaning in French), gloss: pairs [meaning, English] in the order of
//             the meaning, so it lights up word by word. rom comes from app/lang.js.
//   words: the key vocabulary, taught at the start of the lesson (and added to Words)
// node tools/check_course.js checks them too. A native speaker should check every line.
window.SONGS = [
  {
    id: 'stress',
    title: 'RE-cord, re-CORD',
    titleEn: 'Le chant de l\'accent',
    artist: 'Un chant pour l\'accent · écrit pour cette appli',
    source: '',
    video: '',
    about: 'Des mots qui s\'écrivent pareil mais changent d\'accent, et les nombres qu\'on ne distingue que par lui. Exagère : la syllabe forte longue et haute, les autres toutes petites. Tape dans tes mains sur la syllabe forte.',
    sections: [
      { name: 'Chant', lines: [
        { th: 'A record, to record', en: 'un disque, enregistrer', gloss: [['un disque', 'A record'], ['enregistrer', 'to record']] },
        { th: 'I record a record', en: 'j\'enregistre un disque', gloss: [['j\'enregistre', 'I record'], ['un disque', 'a record']] },
        { th: 'A present, to present', en: 'un cadeau, présenter', gloss: [['un cadeau', 'A present'], ['présenter', 'to present']] },
        { th: 'I present a present', en: 'je présente un cadeau', gloss: [['je présente', 'I present'], ['un cadeau', 'a present']] },
        { th: 'Thirteen, thirty', en: 'treize, trente', gloss: [['treize', 'Thirteen'], ['trente', 'thirty']] },
        { th: 'Fifteen, fifty', en: 'quinze, cinquante', gloss: [['quinze', 'Fifteen'], ['cinquante', 'fifty']] },
      ] },
    ],
    words: [
      { id: 'song-a-record', en: 'un disque, un record', th: 'A record' },
      { id: 'song-to-record', en: 'enregistrer', th: 'To record' },
      { id: 'song-a-present', en: 'un cadeau', th: 'A present' },
      { id: 'song-to-present', en: 'présenter', th: 'To present' },
    ],
    more: [
    ],
  },
  {
    id: 'twinkle',
    title: 'Twinkle, Twinkle, Little Star',
    titleEn: 'Brille, brille, petite étoile',
    artist: 'Jane Taylor, 1806 · chanson pour enfants',
    source: 'https://en.wikipedia.org/wiki/Twinkle,_Twinkle,_Little_Star',
    sourceLabel: 'Sur la chanson',
    video: '',
    about: 'La berceuse que connaissent tous les enfants anglophones, sur l\'air français de Ah ! vous dirai-je, maman. Écoute le i long de sky et high : il se dit comme dans ail.',
    sections: [
      { name: 'Couplet', lines: [
        { th: 'Twinkle, twinkle, little star,', en: 'brille, brille, petite étoile,', gloss: [['brille, brille', 'Twinkle, twinkle'], ['petite étoile', 'little star']] },
        { th: 'How I wonder what you are!', en: 'comme je me demande ce que tu es !', gloss: [['comme', 'How'], ['je me demande', 'I wonder'], ['ce que', 'what'], ['tu es', 'you are']] },
        { th: 'Up above the world so high,', en: 'là-haut, au-dessus du monde, si haut,', gloss: [['là-haut', 'Up'], ['au-dessus', 'above'], ['du monde', 'the world'], ['si haut', 'so high']] },
        { th: 'Like a diamond in the sky.', en: 'comme un diamant dans le ciel.', gloss: [['comme', 'Like'], ['un diamant', 'a diamond'], ['dans le ciel', 'in the sky']] },
      ] },
    ],
    words: [
      { id: 'song-star', en: 'une étoile', th: 'A star' },
      { id: 'song-little', en: 'petit, petite', th: 'Little' },
      { id: 'song-sky', en: 'le ciel', th: 'The sky' },
      { id: 'song-world', en: 'le monde', th: 'The world' },
    ],
    more: [
      { id: 'song-high', en: 'haut, en hauteur', th: 'High' },
      { id: 'song-wonder', en: 'je me demande', th: 'I wonder' },
    ],
  },
  {
    id: 'row',
    title: 'Row, Row, Row Your Boat',
    titleEn: 'Rame, rame, rame ta barque',
    artist: 'Chanson pour enfants, 1852',
    source: 'https://en.wikipedia.org/wiki/Row,_Row,_Row_Your_Boat',
    sourceLabel: 'Sur la chanson',
    video: '',
    about: 'Une chanson de quatre phrases qu\'on chante en canon : chaque voix commence quand la précédente arrive à la deuxième phrase. Entraîne-toi au r anglais, la langue en arrière, et au i long de dream.',
    sections: [
      { name: 'Canon', lines: [
        { th: 'Row, row, row your boat', en: 'rame, rame, rame ta barque', gloss: [['rame, rame, rame', 'Row, row, row'], ['ta barque', 'your boat']] },
        { th: 'Gently down the stream.', en: 'doucement au fil du courant.', gloss: [['doucement', 'Gently'], ['au fil du courant', 'down the stream']] },
        { th: 'Merrily, merrily, merrily, merrily,', en: 'joyeusement, joyeusement, joyeusement, joyeusement,', gloss: [['joyeusement, joyeusement, joyeusement, joyeusement', 'Merrily, merrily, merrily, merrily']] },
        { th: 'Life is but a dream.', en: 'la vie n\'est qu\'un rêve.', gloss: [['la vie', 'Life'], ['n\'est qu\'', 'is but'], ['un rêve', 'a dream']] },
      ] },
    ],
    words: [
      { id: 'song-boat', en: 'une barque, un bateau', th: 'A boat' },
      { id: 'song-life', en: 'la vie', th: 'Life' },
      { id: 'song-dream', en: 'un rêve', th: 'A dream' },
    ],
    more: [
      { id: 'song-gently', en: 'doucement', th: 'Gently' },
      { id: 'song-stream', en: 'un ruisseau, le courant', th: 'A stream' },
    ],
  },
  {
    id: 'grace',
    title: 'Amazing Grace',
    titleEn: 'Grâce infinie',
    artist: 'John Newton, 1779 · cantique',
    source: 'https://en.wikipedia.org/wiki/Amazing_Grace',
    sourceLabel: 'Sur le cantique',
    video: '',
    about: 'Le cantique le plus chanté en anglais, écrit par un ancien capitaine de navire négrier qui s\'est repenti. Voici la première strophe.',
    sections: [
      { name: 'Couplet 1', lines: [
        { th: 'Amazing grace, how sweet the sound', en: 'grâce étonnante, qu\'il est doux, le son', gloss: [['grâce', 'grace'], ['étonnante', 'Amazing'], ['qu\'il est doux', 'how sweet'], ['le son', 'the sound']] },
        { th: 'That saved a wretch like me!', en: 'qui a sauvé un misérable comme moi !', gloss: [['qui a sauvé', 'That saved'], ['un misérable', 'a wretch'], ['comme moi', 'like me']] },
        { th: 'I once was lost, but now am found,', en: 'autrefois j\'étais perdu, mais maintenant je suis retrouvé,', gloss: [['autrefois j\'étais perdu', 'I once was lost'], ['mais maintenant', 'but now'], ['je suis retrouvé', 'am found']] },
        { th: 'Was blind, but now I see.', en: 'j\'étais aveugle, mais maintenant je vois.', gloss: [['j\'étais aveugle', 'Was blind'], ['mais maintenant', 'but now'], ['je vois', 'I see']] },
      ] },
    ],
    words: [
      { id: 'song-grace', en: 'la grâce', th: 'Grace' },
      { id: 'song-sweet', en: 'doux, sucré', th: 'Sweet' },
      { id: 'song-sound', en: 'un son', th: 'A sound' },
      { id: 'song-saved', en: 'a sauvé', th: 'Saved' },
    ],
    more: [
      { id: 'song-blind', en: 'aveugle', th: 'Blind' },
      { id: 'song-found', en: 'trouvé', th: 'Found' },
    ],
  },
  {
    id: 'psalm',
    title: 'The Lord is my shepherd',
    titleEn: 'L\'Éternel est mon berger (Psaume 23.1-3)',
    artist: 'Psaume 23.1-3 · Bible King James, 1611',
    source: '',
    video: '',
    about: 'Les premiers versets du Psaume 23 dans la Bible King James, la Bible anglaise des quatre derniers siècles. Son anglais est ancien et solennel (le sens donné ici est celui de Louis Segond, 1910) : shall not want, c\'est je ne manquerai de rien ; maketh et leadeth sont les vieilles formes de makes et leads.',
    sections: [
      { name: 'Verset 1', lines: [
        { th: 'The Lord is my shepherd;', en: 'L\'Éternel est mon berger :', gloss: [['L\'Éternel', 'The Lord'], ['est', 'is'], ['mon berger', 'my shepherd']] },
        { th: 'I shall not want.', en: 'je ne manquerai de rien.', gloss: [['je ne manquerai de rien', 'I shall not want']] },
      ] },
      { name: 'Versets 2 et 3', lines: [
        { th: 'He maketh me to lie down in green pastures:', en: 'Il me fait reposer dans de verts pâturages,', gloss: [['Il me fait reposer', 'He maketh me to lie down'], ['dans de verts pâturages', 'in green pastures']] },
        { th: 'He leadeth me beside the still waters.', en: 'Il me dirige près des eaux paisibles.', gloss: [['Il me dirige', 'He leadeth me'], ['près', 'beside'], ['des eaux paisibles', 'the still waters']] },
        { th: 'He restoreth my soul.', en: 'Il restaure mon âme.', gloss: [['Il restaure', 'He restoreth'], ['mon âme', 'my soul']] },
      ] },
    ],
    words: [
      { id: 'song-lord', en: 'le Seigneur, l\'Éternel', th: 'The Lord' },
      { id: 'song-shepherd', en: 'un berger', th: 'A shepherd' },
      { id: 'song-green', en: 'vert', th: 'Green' },
      { id: 'song-soul', en: 'l\'âme', th: 'The soul' },
    ],
    more: [
      { id: 'song-waters', en: 'les eaux', th: 'The waters' },
      { id: 'song-lie-down', en: 'se coucher', th: 'To lie down' },
    ],
  },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const song of window.SONGS) {
  for (const sec of song.sections || []) for (const line of sec.lines) if (!line.rom) line.rom = window.LANG.romanize(line.th);
  for (const w of [...song.words, ...(song.more || [])]) if (!w.rom) w.rom = window.LANG.romanize(w.th);
}

// Each song's words become a unit in Words (the key ones first), with spaced review like everything else.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Chanson · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
