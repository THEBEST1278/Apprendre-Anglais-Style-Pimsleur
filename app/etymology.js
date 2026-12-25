// Where words come from: shown when a word in the lit text is tapped (dotted underline).
//   en:    what the whole word means
//   parts: the pieces it is made of: [English, pronunciation guide, meaning of the piece]
//   note:  optional; the story, or other words made the same way
window.ETYMOLOGY = {
  'goodbye': { en: 'au revoir', parts: [['God', null, 'Dieu'], ['be', null, 'soit'], ['with', null, 'avec'], ['ye', null, 'vous (ancien)']], note: 'De God be with ye, que Dieu soit avec vous, comme adieu vient de à Dieu. Avec le temps, c\'est devenu goodbye.' },
  'breakfast': { en: 'le petit déjeuner', parts: [['break', null, 'rompre'], ['fast', null, 'le jeûne']], note: 'Rompre le jeûne de la nuit : exactement comme dé-jeuner en français.' },
  'tomorrow': { en: 'demain', parts: [['to', null, 'à'], ['morrow', null, 'le matin (ancien)']], note: 'Le jour suivant a pris le nom de son matin.' },
  'today': { en: 'aujourd\'hui', parts: [['to', null, 'à, en'], ['day', null, 'le jour']], note: 'En ce jour.' },
  'monday': { en: 'lundi', parts: [['moon', null, 'la lune'], ['day', null, 'le jour']], note: 'Le jour de la lune, comme lundi.' },
  'sunday': { en: 'dimanche', parts: [['sun', null, 'le soleil'], ['day', null, 'le jour']], note: 'Le jour du soleil.' },
  'saturday': { en: 'samedi', parts: [['Saturn', null, 'Saturne'], ['day', null, 'le jour']], note: 'Le jour de Saturne.' },
  'weekend': { en: 'le week-end', parts: [['week', null, 'la semaine'], ['end', null, 'la fin']], note: 'Mot à mot : la fin de la semaine.' },
  'bathroom': { en: 'la salle de bains, les toilettes', parts: [['bath', null, 'le bain'], ['room', null, 'la pièce']] },
  'bedroom': { en: 'la chambre', parts: [['bed', null, 'le lit'], ['room', null, 'la pièce']] },
  'downtown': { en: 'le centre-ville', parts: [['down', null, 'en bas'], ['town', null, 'la ville']], note: 'À New York, le vieux centre était au sud, en bas de la carte : down town.' },
  'airport': { en: 'l\'aéroport', parts: [['air', null, 'l\'air'], ['port', null, 'le port']], note: 'Le port de l\'air, comme aéro-port.' },
  'headache': { en: 'le mal de tête', parts: [['head', null, 'la tête'], ['ache', null, 'la douleur']] },
  'stomachache': { en: 'le mal de ventre', parts: [['stomach', null, 'l\'estomac'], ['ache', null, 'la douleur']] },
  'information': { en: 'l\'information', parts: [['inform', null, 'informer'], ['-ation', null, '-ation']], note: 'Les mots en -tion sont presque toujours les mêmes qu\'en français : nation, education. Mais la fin se dit comme cheun, et la force est juste avant.' },
  'education': { en: 'l\'éducation', parts: [['educate', null, 'éduquer'], ['-ation', null, '-ation']] },
  'vacation': { en: 'les vacances', parts: [['vacate', null, 'laisser vide'], ['-ation', null, '-ation']], note: 'Du latin vacare, être vide, libre : comme vacances.' },
  'congratulations': { en: 'félicitations !', parts: [['con-', null, 'avec'], ['gratulate', null, 'se réjouir'], ['-ations', null, '-ations']], note: 'Du latin : se réjouir avec quelqu\'un.' },
  'beautiful': { en: 'beau', parts: [['beauty', null, 'la beauté'], ['-ful', null, 'plein de']], note: 'Beauty vient du français beauté. -ful, c\'est plein de : helpful, utile ; careful, prudent.' },
  'careful': { en: 'prudent', parts: [['care', null, 'le soin'], ['-ful', null, 'plein de']] },
  'teacher': { en: 'professeur', parts: [['teach', null, 'enseigner'], ['-er', null, 'celui qui fait']], note: '-er, c\'est la personne qui fait : worker, travailleur ; driver, conducteur ; singer, chanteur.' },
  'restaurant': { en: 'le restaurant', parts: [['restaurant', null, 'qui restaure (français)']], note: 'Un mot français : un endroit qui redonne des forces.' },
  'okay': { en: 'd\'accord', parts: [['O.K.', null, 'oll korrect, all correct']], note: 'Né à Boston en 1839 comme une blague : O.K., oll korrect, tout est correct, mal écrit exprès.' },
  'neighborhood': { en: 'le quartier', parts: [['neighbor', null, 'le voisin'], ['-hood', null, 'l\'état, l\'ensemble']], note: '-hood fait des noms : childhood, l\'enfance.' },
  'understand': { en: 'comprendre', parts: [['under', null, 'sous'], ['stand', null, 'être debout']], note: 'Mot à mot : être debout dessous. Personne ne sait vraiment pourquoi.' },
  'everything': { en: 'tout', parts: [['every', null, 'chaque'], ['thing', null, 'chose']], note: 'Chaque chose. De même : everyone, tout le monde ; everywhere, partout.' },
  'something': { en: 'quelque chose', parts: [['some', null, 'quelque'], ['thing', null, 'chose']] },
  'anything': { en: 'quelque chose, n\'importe quoi', parts: [['any', null, 'n\'importe quel'], ['thing', null, 'chose']] },
  'cannot': { en: 'ne pas pouvoir', parts: [['can', null, 'pouvoir'], ['not', null, 'ne pas']] },
};

// Word families: words that share a root. For Words › Families.
window.ROOTS = [
  { root: 'help', en: 'aide ; aider', note: '-ful, c\'est plein de ; -less, sans : helpful, qui aide ; helpless, sans défense.', words: [['help', null, 'aide ; aider'], ['helpful', null, 'utile, serviable'], ['helpless', null, 'sans défense'], ['helper', null, 'aide, assistant']] },
  { root: 'work', en: 'travail ; travailler', words: [['work', null, 'travail ; travailler'], ['worker', null, 'travailleur'], ['coworker', null, 'collègue'], ['homework', null, 'les devoirs']] },
  { root: 'friend', en: 'ami', words: [['friend', null, 'un ami'], ['friendly', null, 'aimable, sympathique'], ['friendship', null, 'l\'amitié'], ['boyfriend', null, 'le petit ami']] },
  { root: 'happy', en: 'heureux', note: 'un- veut dire non : unhappy, malheureux. -ness fait des noms : happiness, le bonheur.', words: [['happy', null, 'heureux'], ['unhappy', null, 'malheureux'], ['happiness', null, 'le bonheur'], ['happily', null, 'joyeusement']] },
  { root: 'care', en: 'soin', words: [['care', null, 'soin ; se soucier'], ['careful', null, 'prudent'], ['careless', null, 'négligent'], ['take care', null, 'prends soin de toi']] },
  { root: 'teach', en: 'enseigner', words: [['teach', null, 'enseigner'], ['teacher', null, 'professeur'], ['taught', null, 'a enseigné']] },
  { root: '-tion', en: '-tion', note: 'Des centaines de mots s\'écrivent presque comme en français. Mais ils se disent autrement, avec la force juste avant -tion.', words: [['information', null, 'l\'information'], ['education', null, 'l\'éducation'], ['vacation', null, 'les vacances'], ['question', null, 'la question']] },
  { root: 'day', en: 'le jour', words: [['today', null, 'aujourd\'hui'], ['birthday', null, 'l\'anniversaire'], ['Monday', null, 'le lundi'], ['daily', null, 'quotidien']] },
  { root: 'room', en: 'la pièce, la chambre', words: [['bedroom', null, 'la chambre'], ['bathroom', null, 'la salle de bains'], ['living room', null, 'le salon'], ['classroom', null, 'la salle de classe']] },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const e of Object.values(window.ETYMOLOGY)) for (const p of e.parts) if (!p[1]) p[1] = window.LANG.romanize(p[0]);
for (const r of window.ROOTS) for (const w of r.words) if (!w[1]) w[1] = window.LANG.romanize(w[0]);
